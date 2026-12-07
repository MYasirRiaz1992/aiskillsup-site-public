(function () {
  'use strict';

  var TO_NM = {
    nm: 1,
    ftlb: 1 / 0.7376,
    inlb: 1 / 0.7376 / 12,
    kgfm: 9.80665,
    ozin: 1 / 0.7376 / 192
  };

  var UNIT_LABELS = {
    nm: 'newton metres',
    ftlb: 'foot-pounds',
    inlb: 'inch-pounds',
    kgfm: 'kilogram force metres',
    ozin: 'ounce-inches'
  };

  function convertTorque(amount, fromUnit, toUnit) {
    if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount)) {
      throw new Error('Torque must be a number.');
    }
    if (amount < 0) {
      throw new Error('Torque must be zero or more.');
    }
    if (!TO_NM[fromUnit] || !TO_NM[toUnit]) {
      throw new Error('Choose a valid unit.');
    }
    return amount * TO_NM[fromUnit] / TO_NM[toUnit];
  }

  function formatNumber(num) {
    var rounded = Math.round(num * 10000) / 10000;
    return String(rounded);
  }

  function resultText(amount, fromUnit, toUnit) {
    var converted = convertTorque(amount, fromUnit, toUnit);
    return formatNumber(amount) + ' ' + UNIT_LABELS[fromUnit] + ' = ' + formatNumber(converted) + ' ' + UNIT_LABELS[toUnit] + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertTorque: convertTorque, resultText: resultText, formatNumber: formatNumber };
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
    var root = document.querySelector('[data-tool-shell="torque-converter"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#tq-value');
    var fromSelect = root.querySelector('#tq-from');
    var toSelect = root.querySelector('#tq-to');
    var result = root.querySelector('#tq-result');
    var error = root.querySelector('#tq-error');
    var status = root.querySelector('#tq-status');
    if (!amountInput || !fromSelect || !toSelect || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (amountInput.value.trim() === '') {
        error.textContent = 'Enter a torque value first.';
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

    root.querySelector('#tq-convert').addEventListener('click', convertNow);
    root.querySelector('#tq-clear').addEventListener('click', clearAll);
    root.querySelector('#tq-example').addEventListener('click', function () {
      amountInput.value = '100';
      fromSelect.value = 'nm';
      toSelect.value = 'ftlb';
      convertNow();
    });
    root.querySelector('#tq-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tq-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'torque-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
