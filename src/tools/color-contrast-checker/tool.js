(function () {
  'use strict';

  function parseHexColor(value) {
    if (typeof value !== 'string') { return null; }
    var hex = value.trim();
    if (hex.charAt(0) === '#') { hex = hex.slice(1); }
    if (hex.length === 3) {
      hex = hex.charAt(0) + hex.charAt(0) + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2);
    }
    if (hex.length !== 6 || /[^0-9a-fA-F]/.test(hex)) { return null; }
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16)
    };
  }

  function channelLuminance(channel) {
    var c = channel / 255;
    if (c <= 0.03928) { return c / 12.92; }
    return Math.pow((c + 0.055) / 1.055, 2.4);
  }

  function relativeLuminance(rgb) {
    return 0.2126 * channelLuminance(rgb.r) + 0.7152 * channelLuminance(rgb.g) + 0.0722 * channelLuminance(rgb.b);
  }

  function formatRatio(ratio) {
    var rounded = Math.round(ratio * 100) / 100;
    if (rounded === Math.floor(rounded)) { return String(rounded); }
    return rounded.toFixed(2).replace(/0$/, '');
  }

  function contrastRatio(fgHex, bgHex) {
    var fg = parseHexColor(fgHex);
    var bg = parseHexColor(bgHex);
    if (!fg || !bg) { throw new Error('Enter two valid HEX codes, like #000000 and #ffffff.'); }
    var light = Math.max(relativeLuminance(fg), relativeLuminance(bg));
    var dark = Math.min(relativeLuminance(fg), relativeLuminance(bg));
    return Math.round(((light + 0.05) / (dark + 0.05)) * 100) / 100;
  }

  function contrastVerdict(ratio) {
    var passesAA = ratio >= 4.5;
    var passesAAA = ratio >= 7;
    var verdict;
    if (passesAAA) { verdict = 'passes AA and AAA'; }
    else if (passesAA) { verdict = 'passes AA but not AAA'; }
    else { verdict = 'fails AA and AAA'; }
    return { ratio: ratio, passesAA: passesAA, passesAAA: passesAAA, text: 'Ratio ' + formatRatio(ratio) + ':1, ' + verdict };
  }

  function contrastVisual(fgHex, bgHex) {
    var fg = parseHexColor(fgHex);
    var bg = parseHexColor(bgHex);
    if (!fg || !bg) { return null; }
    var ratio = contrastRatio(fgHex, bgHex);
    var verdict = contrastVerdict(ratio);
    var percent = Math.min(100, (ratio / 21) * 100);
    return { ratio: ratio, passesAA: verdict.passesAA, passesAAA: verdict.passesAAA, text: verdict.text, barPercent: Math.round(percent * 10) / 10, fg: fgHex, bg: bgHex };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseHexColor: parseHexColor, relativeLuminance: relativeLuminance, contrastRatio: contrastRatio, contrastVerdict: contrastVerdict, contrastVisual: contrastVisual };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }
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

  function init() {
    var root = document.querySelector('[data-tool-shell="color-contrast-checker"]');
    if (!root) { return; }
    var fg = root.querySelector('#cc-fg');
    var fgHex = root.querySelector('#cc-fg-hex');
    var bg = root.querySelector('#cc-bg');
    var bgHex = root.querySelector('#cc-bg-hex');
    var result = root.querySelector('#cc-result');
    var error = root.querySelector('#cc-error');
    var status = root.querySelector('#cc-status');
    var visualEmpty = root.querySelector('#cc-visual-empty');
    var visualContent = root.querySelector('#cc-visual-content');
    var preview = root.querySelector('#cc-preview');
    var previewText = root.querySelector('#cc-preview-text');
    var visualText = root.querySelector('#cc-visual-text');
    var visualFill = root.querySelector('#cc-visual-fill');
    var visualScore = root.querySelector('#cc-visual-score');
    if (!fg || !fgHex || !bg || !bgHex || !result || !error || !status || !visualEmpty || !visualContent || !preview || !previewText || !visualText || !visualFill || !visualScore) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      preview.style.backgroundColor = data.bg;
      previewText.style.color = data.fg;
      visualText.textContent = data.text;
      visualFill.style.width = data.barPercent + '%';
      visualScore.textContent = 'Contrast ratio: ' + formatRatio(data.ratio) + ' out of 21';
    }

    function check() {
      error.textContent = '';
      status.textContent = '';
      var data;
      try {
        data = contrastVisual(fgHex.value, bgHex.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (!data) {
        error.textContent = 'Enter two valid HEX codes, like #000000 and #ffffff.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = data.text;
      renderVisual(data);
    }
    root.querySelector('#cc-check').addEventListener('click', check);

    function clearAll() {
      fg.value = '#000000';
      fgHex.value = '#000000';
      bg.value = '#ffffff';
      bgHex.value = '#ffffff';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      fgHex.focus();
    }
    root.querySelector('#cc-clear').addEventListener('click', clearAll);

    fg.addEventListener('input', function () { fgHex.value = fg.value; });
    bg.addEventListener('input', function () { bgHex.value = bg.value; });
    fgHex.addEventListener('input', function () { if (parseHexColor(fgHex.value)) { fg.value = fgHex.value.toLowerCase(); } });
    bgHex.addEventListener('input', function () { if (parseHexColor(bgHex.value)) { bg.value = bgHex.value.toLowerCase(); } });

    [fgHex, bgHex].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); check(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#cc-example').addEventListener('click', function () {
      fg.value = '#000000';
      fgHex.value = '#000000';
      bg.value = '#ffffff';
      bgHex.value = '#ffffff';
      check();
    });
    root.querySelector('#cc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'color-contrast-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
