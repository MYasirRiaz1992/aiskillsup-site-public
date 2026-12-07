(function () {
  'use strict';

  function gridCss(opts) {
    var lines = [];
    lines.push('display: grid;');
    lines.push('grid-template-columns: repeat(' + opts.cols + ', 1fr);');
    lines.push('grid-template-rows: repeat(' + opts.rows + ', 1fr);');
    lines.push('gap: ' + opts.gap + 'px;');
    return lines.join('\n');
  }

  function gridVisualText(opts) {
    var o = opts || {};
    var cols = parseInt(o.cols, 10);
    if (isNaN(cols) || cols < 1) { cols = 1; }
    var rows = parseInt(o.rows, 10);
    if (isNaN(rows) || rows < 1) { rows = 1; }
    var gap = parseInt(o.gap, 10);
    if (isNaN(gap) || gap < 0) { gap = 0; }
    return cols + ' columns, ' + rows + ' rows, gap ' + gap + 'px.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gridCss: gridCss, gridVisualText: gridVisualText };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-grid-generator"]');
    if (!root) { return; }
    var preview = root.querySelector('#cgd-preview');
    var visual = root.querySelector('#cgd-visual');
    var output = root.querySelector('#cgd-output');
    var status = root.querySelector('#cgd-status');
    if (!preview || !visual || !output) { return; }

    function update() {
      var cols = parseInt(root.querySelector('#cgd-cols').value, 10);
      var rows = parseInt(root.querySelector('#cgd-rows').value, 10);
      var gap = parseInt(root.querySelector('#cgd-gap').value, 10);
      if (isNaN(cols) || cols < 1 || cols > 6) { status.textContent = 'Columns must be between 1 and 6.'; return; }
      if (isNaN(rows) || rows < 1 || rows > 4) { status.textContent = 'Rows must be between 1 and 4.'; return; }
      if (isNaN(gap) || gap < 0) { gap = 0; }
      var opts = { cols: cols, rows: rows, gap: gap };
      output.value = gridCss(opts);
      preview.style.display = 'grid';
      preview.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
      preview.style.gridTemplateRows = 'repeat(' + rows + ', 1fr)';
      preview.style.gap = gap + 'px';
      preview.textContent = '';
      for (var i = 1; i <= cols * rows; i++) {
        var cell = document.createElement('span');
        cell.textContent = i;
        preview.appendChild(cell);
      }
      visual.textContent = gridVisualText(opts);
      status.textContent = cols + ' columns by ' + rows + ' rows, with a gap of ' + gap + ' pixels.';
    }

    root.querySelector('#cgd-generate').addEventListener('click', update);
    root.querySelector('#cgd-cols').addEventListener('input', update);
    root.querySelector('#cgd-rows').addEventListener('input', update);
    root.querySelector('#cgd-gap').addEventListener('input', update);
    update();

    root.querySelector('#cgd-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate the CSS first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'CSS copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();