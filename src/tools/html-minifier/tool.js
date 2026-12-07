(function () {
  'use strict';

  function minifyHtml(html) {
    var protectedParts = [];
    var protectedHtml = html.replace(/<(pre|textarea|script|style)(\s[^>]*)?>[\s\S]*?<\/\1>/gi, function (match) {
      protectedParts.push(match);
      return '\u0000' + (protectedParts.length - 1) + '\u0000';
    });
    var out = protectedHtml.replace(/<!--[\s\S]*?-->/g, '');
    out = out.replace(/>\s+</g, '><');
    out = out.replace(/\s+/g, ' ');
    out = out.trim();
    out = out.replace(/\u0000(\d+)\u0000/g, function (m, n) { return protectedParts[parseInt(n, 10)]; });
    return out;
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
    module.exports = { minifyHtml: minifyHtml, savedPercent: savedPercent, buildMinifyVisual: buildMinifyVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="html-minifier"]');
    if (!root) { return; }
    var input = root.querySelector('#hm-input');
    var output = root.querySelector('#hm-output');
    var status = root.querySelector('#hm-status');
    if (!input || !output) { return; }
    var visualOriginalLabel = root.querySelector('#hm-visual-original-label');
    var visualOriginalBar = root.querySelector('#hm-visual-original-bar');
    var visualMinifiedLabel = root.querySelector('#hm-visual-minified-label');
    var visualMinifiedBar = root.querySelector('#hm-visual-minified-bar');
    var visualSummary = root.querySelector('#hm-visual-summary');
    function renderMinifyVisual(data) {
      visualOriginalLabel.textContent = 'Original size: ' + data.original + ' characters';
      visualOriginalBar.style.width = data.originalPercent + '%';
      visualMinifiedLabel.textContent = 'Minified size: ' + data.minified + ' characters';
      visualMinifiedBar.style.width = data.minifiedPercent + '%';
      visualSummary.textContent = data.empty ? 'Run the tool to see the visual' : 'Saved ' + data.saved + ' characters (' + data.percent + ' percent)';
    }

    root.querySelector('#hm-minify').addEventListener('click', function () {
      if (input.value === '') { status.textContent = 'Paste some HTML first.'; output.value = ''; renderMinifyVisual(buildMinifyVisual(0, 0)); return; }
      var min = minifyHtml(input.value);
      renderMinifyVisual(buildMinifyVisual(input.value.length, min.length));
      output.value = min;
      status.textContent = 'Minified from ' + input.value.length + ' to ' + min.length + ' characters, a saving of ' + savedPercent(input.value.length, min.length) + '%.';
    });

    root.querySelector('#hm-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Minify some HTML first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Minified HTML copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();