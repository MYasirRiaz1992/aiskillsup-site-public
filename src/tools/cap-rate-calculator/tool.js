(function () {
  'use strict';

  function capRate(noi, propertyValue) {
    if (noi === '' || propertyValue === '') {
      throw new Error('Enter both numbers first.');
    }
    var n = Number(noi);
    var v = Number(propertyValue);
    if (!isFinite(n) || !isFinite(v)) {
      throw new Error('Enter both numbers first.');
    }
    if (v <= 0) {
      throw new Error('The property value must be more than zero.');
    }
    if (n < 0) {
      throw new Error('Net operating income cannot be less than zero.');
    }
    return Math.round(n / v * 1000) / 10;
  }

  function formatPercent(rate) {
    return rate.toFixed(1) + '%';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { capRate: capRate, formatPercent: formatPercent };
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
    var root = document.querySelector('[data-tool-shell="cap-rate-calculator"]');
    if (!root) { return; }
    var noi = root.querySelector('#cr-noi');
    var propertyValue = root.querySelector('#cr-value');
    var result = root.querySelector('#cr-result');
    var error = root.querySelector('#cr-error');
    var status = root.querySelector('#cr-status');
    if (!noi || !propertyValue || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var rate;
      try {
        if (noi.value.trim() === '' || propertyValue.value.trim() === '') {
          throw new Error('Fill in both fields first.');
        }
        rate = capRate(noi.value, propertyValue.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = 'Cap rate: ' + formatPercent(rate) + '.';
      status.textContent = 'Cap rate worked out.';
    }

    function clearAll() {
      noi.value = '';
      propertyValue.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      noi.focus();
    }

    noi.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cr-calc').addEventListener('click', calcNow);
    root.querySelector('#cr-clear').addEventListener('click', clearAll);
    root.querySelector('#cr-example').addEventListener('click', function () {
      noi.value = '12000';
      propertyValue.value = '200000';
      calcNow();
    });
    root.querySelector('#cr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cap-rate-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
