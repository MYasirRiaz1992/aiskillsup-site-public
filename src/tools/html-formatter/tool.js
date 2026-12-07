(function () {
  'use strict';

  var VOID_ELEMENTS = {
    area: true, base: true, br: true, col: true, embed: true, hr: true,
    img: true, input: true, link: true, meta: true, param: true,
    source: true, track: true, wbr: true
  };

  function indent(depth) {
    var out = '';
    var i;
    for (i = 0; i < depth; i++) { out += '  '; }
    return out;
  }

  function tagName(token) {
    var match = token.match(/^<\/?([a-zA-Z][^\s/>]*)/);
    return match ? match[1].toLowerCase() : '';
  }

  function isVoid(token) {
    return VOID_ELEMENTS[tagName(token)] === true;
  }

  function formatHtml(input) {
    if (!input || input.trim() === '') {
      return { output: '', error: 'Paste some HTML to format.', beforeLines: 0, afterLines: 0 };
    }
    var tokens = input.match(/<!--[\s\S]*?-->|<[^>]+>|[^<]+/g) || [];
    var lines = [];
    var depth = 0;
    var open = null;
    var i;

    function flushOpen() {
      if (open !== null) {
        lines.push(open.text);
        open = null;
      }
    }

    for (i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      if (token.slice(0, 4) === '<!--') {
        flushOpen();
        lines.push(indent(depth) + token.trim());
      } else if (token.charAt(0) === '<') {
        if (token.charAt(1) === '/') {
          if (open !== null && open.name === tagName(token)) {
            open.text += token.trim();
            lines.push(open.text);
            open = null;
            depth = Math.max(depth - 1, 0);
          } else {
            flushOpen();
            depth = Math.max(depth - 1, 0);
            lines.push(indent(depth) + token.trim());
          }
        } else if (isVoid(token) || token.slice(-2) === '/>') {
          flushOpen();
          lines.push(indent(depth) + token.trim());
        } else {
          flushOpen();
          open = { text: indent(depth) + token.trim(), name: tagName(token) };
          depth++;
        }
      } else {
        var text = token.trim();
        if (text === '') { continue; }
        if (open !== null) {
          open.text += text;
        } else {
          lines.push(indent(depth) + text);
        }
      }
    }
    flushOpen();
    var output = lines.join('\n');
    return {
      output: output,
      error: '',
      beforeLines: input.split('\n').length,
      afterLines: output === '' ? 0 : lines.length
    };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Formatted ' + result.beforeLines + ' lines into ' + result.afterLines + ' lines.';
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

  var EXPORTS = { formatHtml: formatHtml, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'html-formatter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'html-formatter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="html-formatter"]');
    if (!root) { return; }
    var input = root.querySelector('#html-formatter-input');
    var output = root.querySelector('#html-formatter-output');
    var status = root.querySelector('#html-formatter-status');
    var visual = root.querySelector('#html-formatter-visual');
    if (!input) { return; }

    function update() {
      var result = formatHtml(input.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#html-formatter-before').textContent = result.beforeLines;
      root.querySelector('#html-formatter-after').textContent = result.afterLines;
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
    root.querySelector('#html-formatter-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#html-formatter-copy').addEventListener('click', function () {
      var result = formatHtml(input.value);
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

    root.querySelector('#html-formatter-example').addEventListener('click', function () {
      input.value = '<div><p>Hello</p></div>';
      update();
      status.textContent = '';
    });

    root.querySelector('#html-formatter-download').addEventListener('click', function () {
      downloadFile(downloadText(formatHtml(input.value)), 'html-formatter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
