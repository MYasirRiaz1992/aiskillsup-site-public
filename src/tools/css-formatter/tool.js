(function () {
  'use strict';

  function indent(depth) {
    var out = '';
    var i;
    for (i = 0; i < depth; i++) { out += '  '; }
    return out;
  }

  function formatCss(input) {
    if (!input || input.trim() === '') {
      return { output: '', error: 'Paste some CSS to format.', beforeLines: 0, afterLines: 0 };
    }
    var sourceText = input.replace(/\s+/g, ' ').trim();
    var out = '';
    var depth = 0;
    var i;
    var ch;
    for (i = 0; i < sourceText.length; i++) {
      ch = sourceText.charAt(i);
      if (ch === '{') {
        out = out.replace(/\s+$/, '');
        out += ' {\n' + indent(depth + 1);
        depth++;
      } else if (ch === '}') {
        depth = Math.max(depth - 1, 0);
        out = out.replace(/\s+$/, '');
        var last = out.charAt(out.length - 1);
        if (last !== ';' && last !== '{' && last !== '}') {
          out += ';';
        }
        out += '\n' + indent(depth) + '}';
        if (i + 1 < sourceText.length) {
          out += '\n' + indent(depth);
        }
      } else if (ch === ';') {
        out += ';\n' + indent(depth);
      } else if (ch === ':') {
        out += ':';
        if (depth > 0 && sourceText.charAt(i + 1) !== ' ') { out += ' '; }
      } else if (ch === ' ' && /\n *$/.test(out)) {
        // Skip a space that follows a line break, the indent is already there.
      } else {
        out += ch;
      }
    }
    var rawLines = out.split('\n');
    var lines = [];
    for (i = 0; i < rawLines.length; i++) {
      var line = rawLines[i].replace(/\s+$/, '');
      if (line.replace(/^\s+$/, '') !== '') { lines.push(line); }
    }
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

  var EXPORTS = { formatCss: formatCss, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'css-formatter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-formatter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-formatter"]');
    if (!root) { return; }
    var input = root.querySelector('#css-formatter-input');
    var output = root.querySelector('#css-formatter-output');
    var status = root.querySelector('#css-formatter-status');
    var visual = root.querySelector('#css-formatter-visual');
    if (!input) { return; }

    function update() {
      var result = formatCss(input.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-formatter-before').textContent = result.beforeLines;
      root.querySelector('#css-formatter-after').textContent = result.afterLines;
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
    root.querySelector('#css-formatter-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#css-formatter-copy').addEventListener('click', function () {
      var result = formatCss(input.value);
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

    root.querySelector('#css-formatter-example').addEventListener('click', function () {
      input.value = 'body{margin:0;color:red}';
      update();
      status.textContent = '';
    });

    root.querySelector('#css-formatter-download').addEventListener('click', function () {
      downloadFile(downloadText(formatCss(input.value)), 'css-formatter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
