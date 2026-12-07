(function () {
  'use strict';

  function minifyCss(css) {
    var out = '';
    var i = 0;
    var n = css.length;
    var quote = null;
    while (i < n) {
      var c = css[i];
      if (quote) {
        out += c;
        if (c === '\\' && i + 1 < n) { out += css[i + 1]; i += 2; continue; }
        if (c === quote) { quote = null; }
        i++;
        continue;
      }
      if (c === '"' || c === "'") { quote = c; out += c; i++; continue; }
      if (c === '/' && css[i + 1] === '*') {
        var end = css.indexOf('*/', i + 2);
        if (end === -1) { break; }
        i = end + 2;
        continue;
      }
      out += c;
      i++;
    }
    var result = out.replace(/\s+/g, ' ');
    result = result.replace(/\s*([{}:;,>+~])\s*/g, '$1');
    result = result.replace(/;}/g, '}');
    result = result.replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');
    return result.trim();
  }

  function buildMinifyVisual(before, after) {
    var b = before || 0;
    var a = after || 0;
    var saved = b - a;
    if (saved < 0) { saved = 0; }
    return { original: b, minified: a, saved: saved,
      percent: b === 0 ? 0 : Math.round(saved / b * 1000) / 10,
      originalPercent: b === 0 ? 0 : 100,
      minifiedPercent: b === 0 ? 0 : Math.round(a / b * 100),
      empty: b === 0 };
  }

  function savedPercent(before, after) {
    if (before === 0) { return 0; }
    return Math.round((before - after) / before * 1000) / 10;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { minifyCss: minifyCss, savedPercent: savedPercent, buildMinifyVisual: buildMinifyVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-minifier"]');
    if (!root) { return; }
    var input = root.querySelector('#cm-input');
    var output = root.querySelector('#cm-output');
    var status = root.querySelector('#cm-status');
    if (!input || !output) { return; }
    var visualOriginalLabel = root.querySelector('#cm-visual-original-label');
    var visualOriginalBar = root.querySelector('#cm-visual-original-bar');
    var visualMinifiedLabel = root.querySelector('#cm-visual-minified-label');
    var visualMinifiedBar = root.querySelector('#cm-visual-minified-bar');
    var visualSummary = root.querySelector('#cm-visual-summary');
    function renderMinifyVisual(data) {
      visualOriginalLabel.textContent = 'Original size: ' + data.original + ' characters';
      visualOriginalBar.style.width = data.originalPercent + '%';
      visualMinifiedLabel.textContent = 'Minified size: ' + data.minified + ' characters';
      visualMinifiedBar.style.width = data.minifiedPercent + '%';
      visualSummary.textContent = data.empty ? 'Run the tool to see the visual' : 'Saved ' + data.saved + ' characters (' + data.percent + ' percent)';
    }

    root.querySelector('#cm-minify').addEventListener('click', function () {
      if (input.value === '') { status.textContent = 'Paste some CSS first.'; output.value = ''; renderMinifyVisual(buildMinifyVisual(0, 0)); return; }
      var min = minifyCss(input.value);
      renderMinifyVisual(buildMinifyVisual(input.value.length, min.length));
      output.value = min;
      status.textContent = 'Minified from ' + input.value.length + ' to ' + min.length + ' characters, a saving of ' + savedPercent(input.value.length, min.length) + '%.';
    });

    root.querySelector('#cm-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Minify some CSS first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Minified CSS copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();