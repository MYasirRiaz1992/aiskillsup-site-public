(function () {
  'use strict';

  function clampPercent(value) {
    var v = Number(value);
    if (isNaN(v)) { return 50; }
    if (v < 0) { return 0; }
    if (v > 100) { return 100; }
    return v;
  }

  function isValidHex(value) {
    return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value);
  }

  function normalizeHex(value) {
    if (!isValidHex(value)) { return null; }
    return value.toUpperCase();
  }

  function hexToRgb(hex) {
    var clean = normalizeHex(hex);
    if (!clean) { return null; }
    return [
      parseInt(clean.slice(1, 3), 16),
      parseInt(clean.slice(3, 5), 16),
      parseInt(clean.slice(5, 7), 16)
    ];
  }

  function rgbToHex(r, g, b) {
    function part(n) {
      var v = Math.round(Number(n) || 0);
      if (v < 0) { v = 0; }
      if (v > 255) { v = 255; }
      var text = v.toString(16).toUpperCase();
      return text.length === 1 ? '0' + text : text;
    }
    return '#' + part(r) + part(g) + part(b);
  }

  function mixChannel(first, second, percent) {
    var p = clampPercent(percent) / 100;
    return Math.round(first * (1 - p) + second * p);
  }

  function mixColors(firstHex, secondHex, percent) {
    var first = hexToRgb(firstHex);
    var second = hexToRgb(secondHex);
    if (!first || !second) { return null; }
    return rgbToHex(
      mixChannel(first[0], second[0], percent),
      mixChannel(first[1], second[1], percent),
      mixChannel(first[2], second[2], percent)
    );
  }

  function mixSummary(firstHex, secondHex, percent, mixedHex) {
    return 'Mixing ' + normalizeHex(firstHex) + ' and ' + normalizeHex(secondHex) + ' at ' + clampPercent(percent) + ' percent second colour gives ' + mixedHex + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampPercent: clampPercent, isValidHex: isValidHex, normalizeHex: normalizeHex, hexToRgb: hexToRgb, rgbToHex: rgbToHex, mixChannel: mixChannel, mixColors: mixColors, mixSummary: mixSummary };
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
    var root = document.querySelector('[data-tool-shell="color-mixer"]');
    if (!root) { return; }
    var firstInput = root.querySelector('#color-mixer-first');
    var secondInput = root.querySelector('#color-mixer-second');
    var percentInput = root.querySelector('#color-mixer-percent');
    var percentText = root.querySelector('#color-mixer-percent-text');
    var result = root.querySelector('#color-mixer-result');
    var error = root.querySelector('#color-mixer-error');
    var status = root.querySelector('#color-mixer-status');
    var swatch = root.querySelector('#color-mixer-swatch');
    if (!firstInput || !secondInput || !percentInput || !percentText || !result || !error || !status || !swatch) { return; }

    var lastSummary = '';

    function updatePercentText() {
      percentText.textContent = clampPercent(percentInput.value) + ' percent second colour';
    }

    function mixNow() {
      error.textContent = '';
      status.textContent = '';
      var firstHex = firstInput.value;
      var secondHex = secondInput.value;
      if (!isValidHex(firstHex) || !isValidHex(secondHex)) {
        error.textContent = 'Pick two valid colours first.';
        result.textContent = '';
        return;
      }
      var mixed = mixColors(firstHex, secondHex, percentInput.value);
      if (!mixed) {
        error.textContent = 'Those colours could not be mixed. Pick two colours and try again.';
        return;
      }
      lastSummary = mixSummary(firstHex, secondHex, percentInput.value, mixed);
      result.textContent = lastSummary;
      swatch.style.background = mixed;
    }

    function clearAll() {
      firstInput.value = '#ff0000';
      secondInput.value = '#0000ff';
      percentInput.value = '50';
      updatePercentText();
      lastSummary = '';
      result.textContent = 'Pick two colours and press Mix colours.';
      error.textContent = '';
      status.textContent = '';
      swatch.style.background = 'transparent';
      firstInput.focus();
    }

    percentInput.addEventListener('input', updatePercentText);

    root.querySelector('#color-mixer-mix').addEventListener('click', mixNow);
    root.querySelector('#color-mixer-clear').addEventListener('click', clearAll);
    root.querySelector('#color-mixer-example').addEventListener('click', function () {
      firstInput.value = '#ff0000';
      secondInput.value = '#0000ff';
      percentInput.value = '50';
      updatePercentText();
      mixNow();
    });
    root.querySelector('#color-mixer-copy').addEventListener('click', function () {
      if (lastSummary === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastSummary, status, 'Result copied.');
    });
    root.querySelector('#color-mixer-download').addEventListener('click', function () {
      if (lastSummary === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastSummary + '\n', 'color-mixer-result.txt');
      status.textContent = 'Result downloaded.';
    });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
