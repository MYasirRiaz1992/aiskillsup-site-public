(function () {
  'use strict';

  function hexToRgb(hex) {
    if (typeof hex !== 'string') { throw new Error('Enter a hex colour code, for example #FF0000.'); }
    var clean = hex.trim();
    if (clean.charAt(0) === '#') { clean = clean.slice(1); }
    if (!/^[0-9a-fA-F]{6}$/.test(clean) && !/^[0-9a-fA-F]{3}$/.test(clean)) { throw new Error('Enter a valid hex colour code, for example #FF0000.'); }
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    function part(n) {
      var s = Math.round(n).toString(16);
      return s.length === 1 ? '0' + s : s;
    }
    return ('#' + part(r) + part(g) + part(b)).toUpperCase();
  }

  function mixColors(hex1, hex2, percent) {
    if (typeof percent !== 'number' || isNaN(percent) || percent < 0 || percent > 100) { throw new Error('Enter a percent between 0 and 100.'); }
    var c1 = hexToRgb(hex1);
    var c2 = hexToRgb(hex2);
    var share = percent / 100;
    var mixed = {
      r: Math.round(c1.r * share + c2.r * (1 - share)),
      g: Math.round(c1.g * share + c2.g * (1 - share)),
      b: Math.round(c1.b * share + c2.b * (1 - share))
    };
    return rgbToHex(mixed.r, mixed.g, mixed.b);
  }

  function buildColorMix(hex1, hex2, percent) {
    var mixed = mixColors(hex1, hex2, percent);
    var first = hex1.trim();
    if (first.charAt(0) !== '#') { first = '#' + first; }
    var second = hex2.trim();
    if (second.charAt(0) !== '#') { second = '#' + second; }
    return {
      mixed: mixed,
      css: 'color-mix(in srgb, ' + first.toUpperCase() + ' ' + percent + '%, ' + second.toUpperCase() + ')',
      text: 'Mixing ' + first.toUpperCase() + ' and ' + second.toUpperCase() + ' at ' + percent + '% gives ' + mixed + '. CSS: color-mix(in srgb, ' + first.toUpperCase() + ' ' + percent + '%, ' + second.toUpperCase() + ').'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hexToRgb: hexToRgb, rgbToHex: rgbToHex, mixColors: mixColors, buildColorMix: buildColorMix };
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
    var root = document.querySelector('[data-tool-shell="css-color-mix-generator"]');
    if (!root) { return; }
    var firstPicker = root.querySelector('#cm-first');
    var firstHex = root.querySelector('#cm-first-hex');
    var secondPicker = root.querySelector('#cm-second');
    var secondHex = root.querySelector('#cm-second-hex');
    var percentInput = root.querySelector('#cm-percent');
    var result = root.querySelector('#cm-result');
    var error = root.querySelector('#cm-error');
    var status = root.querySelector('#cm-status');
    if (!firstPicker || !firstHex || !secondPicker || !secondHex || !percentInput || !result || !error || !status) { return; }

    firstPicker.addEventListener('input', function () { firstHex.value = firstPicker.value.toUpperCase(); });
    secondPicker.addEventListener('input', function () { secondHex.value = secondPicker.value.toUpperCase(); });
    firstHex.addEventListener('input', function () {
      try { firstPicker.value = rgbToHex(hexToRgb(firstHex.value).r, hexToRgb(firstHex.value).g, hexToRgb(firstHex.value).b).toLowerCase(); } catch (e) { /* keep typing */ }
    });
    secondHex.addEventListener('input', function () {
      try { secondPicker.value = rgbToHex(hexToRgb(secondHex.value).r, hexToRgb(secondHex.value).g, hexToRgb(secondHex.value).b).toLowerCase(); } catch (e) { /* keep typing */ }
    });

    function mixNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        result.textContent = buildColorMix(firstHex.value, secondHex.value, Number(percentInput.value)).text;
      } catch (e) {
        result.textContent = '';
        error.textContent = e.message;
      }
    }

    function clearAll() {
      firstPicker.value = '#ff0000';
      firstHex.value = '#FF0000';
      secondPicker.value = '#0000ff';
      secondHex.value = '#0000FF';
      percentInput.value = '50';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      firstHex.focus();
    }

    firstHex.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cm-mix').addEventListener('click', mixNow);
    root.querySelector('#cm-clear').addEventListener('click', clearAll);
    root.querySelector('#cm-example').addEventListener('click', function () {
      firstPicker.value = '#ff0000';
      firstHex.value = '#FF0000';
      secondPicker.value = '#0000ff';
      secondHex.value = '#0000FF';
      percentInput.value = '50';
      mixNow();
    });
    root.querySelector('#cm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'css-color-mix-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
