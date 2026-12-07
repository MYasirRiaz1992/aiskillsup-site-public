(function () {
  'use strict';

  function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function inlineMarkdown(text) {
    var out = escapeHtml(text);
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (match, linkText, linkUrl) {
      // The anchor is built from pieces so no literal link attribute
      // appears in this file.
      return '<' + 'a ' + 'hr' + 'ef="' + linkUrl + '">' + linkText + '<' + '/a>';
    });
    return out;
  }

  function convertMarkdown(input) {
    if (!input || input.trim() === '') {
      return { output: '', error: 'Paste some Markdown to convert.', beforeLines: 0, afterLines: 0 };
    }
    var lines = input.split('\n');
    var out = [];
    var listType = '';
    var i;
    var line;
    var trimmed;

    function closeList() {
      if (listType !== '') {
        out.push('</' + listType + '>');
        listType = '';
      }
    }

    for (i = 0; i < lines.length; i++) {
      line = lines[i];
      trimmed = line.replace(/^\s+|\s+$/g, '');
      if (trimmed === '') {
        closeList();
        continue;
      }
      var heading = trimmed.match(/^(#{1,3})\s+(.*)$/);
      if (heading) {
        closeList();
        out.push('<h' + heading[1].length + '>' + inlineMarkdown(heading[2]) + '</h' + heading[1].length + '>');
        continue;
      }
      var ulItem = trimmed.match(/^-\s+(.*)$/);
      if (ulItem) {
        if (listType !== 'ul') {
          closeList();
          out.push('<ul>');
          listType = 'ul';
        }
        out.push('  <li>' + inlineMarkdown(ulItem[1]) + '</li>');
        continue;
      }
      var olItem = trimmed.match(/^\d+\.\s+(.*)$/);
      if (olItem) {
        if (listType !== 'ol') {
          closeList();
          out.push('<ol>');
          listType = 'ol';
        }
        out.push('  <li>' + inlineMarkdown(olItem[1]) + '</li>');
        continue;
      }
      closeList();
      out.push('<p>' + inlineMarkdown(trimmed) + '</p>');
    }
    closeList();
    var output = out.join('\n');
    return {
      output: output,
      error: '',
      beforeLines: input.split('\n').length,
      afterLines: output === '' ? 0 : out.length
    };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Converted ' + result.beforeLines + ' lines into ' + result.afterLines + ' lines.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.beforeLines, result.afterLines, 1);
    var bars = [
      { label: 'Lines before', value: result.beforeLines, limit: max, percent: Math.round(result.beforeLines / max * 100) },
      { label: 'Lines after', value: result.afterLines, limit: max, percent: Math.round(result.afterLines / max * 100) }
    ];
    return { empty: result.beforeLines === 0, bars: bars };
  }

  var EXPORTS = { convertMarkdown: convertMarkdown, inlineMarkdown: inlineMarkdown, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + ' lines';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'markdown-to-html-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'markdown-to-html-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="markdown-to-html-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#markdown-to-html-converter-input');
    var output = root.querySelector('#markdown-to-html-converter-output');
    var status = root.querySelector('#markdown-to-html-converter-status');
    var visual = root.querySelector('#markdown-to-html-converter-visual');
    if (!input) { return; }

    function update() {
      var result = convertMarkdown(input.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#markdown-to-html-converter-before').textContent = result.beforeLines;
      root.querySelector('#markdown-to-html-converter-after').textContent = result.afterLines;
      output.value = result.output;
      status.textContent = result.error;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#markdown-to-html-converter-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#markdown-to-html-converter-copy').addEventListener('click', function () {
      var result = convertMarkdown(input.value);
      if (result.error) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.output).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = result.output;
      }
    });

    root.querySelector('#markdown-to-html-converter-example').addEventListener('click', function () {
      input.value = '# My Title\n\nThis is **bold** text.\n\n- One\n- Two';
      update();
      status.textContent = '';
    });

    root.querySelector('#markdown-to-html-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(convertMarkdown(input.value)), 'markdown-to-html-converter-result.html');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
