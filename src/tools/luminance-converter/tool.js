(function () {
  'use strict';

  var TO_NIT = {
    nit: 1,
    fl: 3.4259,
    cdft2: 10.7639,
    stilb: 10000,
    lambert: 10000 / Math.PI
  };

  var UNIT_LABELS = {
    nit: 'nits',
    fl: 'foot-lamberts',
    cdft2: 'candelas per square foot',
    stilb: 'stilbs',
    lambert: 'lamberts'
  };

  function convertLuminance(amount, fromUnit, toUnit) {
    if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount)) {
      throw new Error('Luminance must be a number.');
    }
    if (amount < 0) {
      throw new Error('Luminance must be zero or more.');
    }
    if (!TO_NIT[fromUnit] || !TO_NIT[toUnit]) {
      throw new Error('Choose a valid unit.');
    }
    return amount * TO_NIT[fromUnit] / TO_NIT[toUnit];
  }

  function formatNumber(num) {
    var rounded = Math.round(num * 10000) / 10000;
    return String(rounded);
  }

  function resultText(amount, fromUnit, toUnit) {
    var converted = convertLuminance(amount, fromUnit, toUnit);
    return formatNumber(amount) + ' ' + UNIT_LABELS[fromUnit] + ' = ' + formatNumber(converted) + ' ' + UNIT_LABELS[toUnit] + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertLuminance: convertLuminance, resultText: resultText, formatNumber: formatNumber };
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
    var root = document.querySelector('[data-tool-shell="luminance-converter"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#lm-value');
    var fromSelect = root.querySelector('#lm-from');
    var toSelect = root.querySelector('#lm-to');
    var result = root.querySelector('#lm-result');
    var error = root.querySelector('#lm-error');
    var status = root.querySelector('#lm-status');
    if (!amountInput || !fromSelect || !toSelect || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (amountInput.value.trim() === '') {
        error.textContent = 'Enter a luminance value first.';
        result.textContent = '';
        return;
      }
      var amount = Number(amountInput.value);
      var text;
      try { text = resultText(amount, fromSelect.value, toSelect.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = text;
    }

    function clearAll() {
      amountInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      amountInput.focus();
    }

    amountInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#lm-convert').addEventListener('click', convertNow);
    root.querySelector('#lm-clear').addEventListener('click', clearAll);
    root.querySelector('#lm-example').addEventListener('click', function () {
      amountInput.value = '100';
      fromSelect.value = 'fl';
      toSelect.value = 'nit';
      convertNow();
    });
    root.querySelector('#lm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'luminance-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
