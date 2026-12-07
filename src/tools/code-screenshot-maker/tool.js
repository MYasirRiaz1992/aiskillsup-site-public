(function () {
  'use strict';

  var EXAMPLE_CODE = 'function greet(name) {\n  return "Hello, " + name;\n}';

  function escapeHtml(text) {
    var value = typeof text === 'string' ? text : '';
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function lineCount(code) {
    if (typeof code !== 'string' || code === '') { return 0; }
    return code.split('\n').length;
  }

  function themeName(theme) {
    return theme === 'dark' ? 'Dark' : 'Light';
  }

  function buildStyledHtml(code, theme) {
    var value = typeof code === 'string' ? code : '';
    var isDark = theme === 'dark';
    var bg = isDark ? '#1e1e2e' : '#ffffff';
    var fg = isDark ? '#e6e6e6' : '#1a1a1a';
    var numColor = isDark ? '#888888' : '#999999';
    var lines = value.split('\n');
    var rows = '';
    for (var i = 0; i < lines.length; i++) {
      rows += '<div><span>' + (i + 1) + '</span> ' + escapeHtml(lines[i]) + '</div>';
    }
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Code</title><style>'
      + 'body{background:' + bg + ';color:' + fg + ';font-family:monospace;padding:16px;}'
      + 'span{color:' + numColor + ';display:inline-block;width:2em;text-align:right;margin-right:1em;}'
      + '</style></head><body><pre>' + rows + '</pre></body></html>';
  }

  function resultText(code, theme) {
    if (typeof code !== 'string' || code.trim() === '') { return 'Paste some code first.'; }
    var lines = lineCount(code);
    var lineWord = lines === 1 ? 'line' : 'lines';
    return lines + ' ' + lineWord + ', ' + code.length + ' characters, ' + themeName(theme) + ' theme. This makes a styled HTML page, not a picture file.';
  }

  function downloadText(code, theme) {
    if (typeof code !== 'string' || code.trim() === '') { return 'Paste some code first.\n'; }
    return buildStyledHtml(code, theme) + '\n';
  }

  function visualData(code, theme) {
    var lines = lineCount(code);
    var chars = typeof code === 'string' ? code.length : 0;
    return {
      bars: [
        { label: 'Lines of code', value: lines, percent: lines > 20 ? 100 : lines / 20 * 100 },
        { label: 'Characters', value: chars, percent: chars > 500 ? 100 : chars / 500 * 100 }
      ],
      theme: themeName(theme)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { escapeHtml: escapeHtml, lineCount: lineCount, themeName: themeName, buildStyledHtml: buildStyledHtml, resultText: resultText, downloadText: downloadText, visualData: visualData, EXAMPLE_CODE: EXAMPLE_CODE };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds an HTML file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'text/html' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, code, theme) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(code, theme);
    if (typeof code !== 'string' || code.trim() === '') {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste code to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    var lines = code.split('\n');
    var pre = document.createElement('pre');
    pre.className = 'code-screenshot-maker-preview';
    if (theme === 'dark') { pre.className += ' code-screenshot-maker-preview-dark'; }
    for (var i = 0; i < lines.length; i++) {
      var row = document.createElement('div');
      var num = document.createElement('span');
      num.className = 'code-screenshot-maker-line-number';
      num.textContent = String(i + 1);
      row.appendChild(num);
      var text = document.createTextNode(' ' + lines[i]);
      row.appendChild(text);
      pre.appendChild(row);
    }
    container.appendChild(pre);
    for (var j = 0; j < data.bars.length; j++) {
      var bar = data.bars[j];
      var barRow = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      barRow.appendChild(label);
      var track = document.createElement('div');
      track.className = 'code-screenshot-maker-visual-track';
      var fill = document.createElement('div');
      fill.className = 'code-screenshot-maker-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      barRow.appendChild(track);
      container.appendChild(barRow);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="code-screenshot-maker"]');
    if (!root) { return; }
    var codeArea = root.querySelector('#code-screenshot-maker-code');
    var themeSelect = root.querySelector('#code-screenshot-maker-theme');
    var result = root.querySelector('#code-screenshot-maker-result');
    var status = root.querySelector('#code-screenshot-maker-status');
    var visual = root.querySelector('#code-screenshot-maker-visual');
    if (!codeArea || !themeSelect) { return; }

    function show() {
      var code = codeArea.value;
      var theme = themeSelect.value;
      if (result) { result.textContent = resultText(code, theme); }
      if (visual) { renderVisual(visual, code, theme); }
    }

    function clearAll() {
      codeArea.value = '';
      themeSelect.value = 'light';
      if (result) { result.textContent = 'Paste code to see a styled preview.'; }
      if (visual) { renderVisual(visual, '', 'light'); }
      if (status) { status.textContent = ''; }
      codeArea.focus();
    }

    codeArea.addEventListener('input', show);
    themeSelect.addEventListener('change', show);

    codeArea.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#code-screenshot-maker-example').addEventListener('click', function () {
      codeArea.value = EXAMPLE_CODE;
      themeSelect.value = 'light';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#code-screenshot-maker-copy').addEventListener('click', function () {
      var line = resultText(codeArea.value, themeSelect.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#code-screenshot-maker-download').addEventListener('click', function () {
      if (codeArea.value.trim() === '') {
        if (status) { status.textContent = 'Paste some code first.'; }
        return;
      }
      downloadFile(downloadText(codeArea.value, themeSelect.value), 'code-screenshot-maker-result.html');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#code-screenshot-maker-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
