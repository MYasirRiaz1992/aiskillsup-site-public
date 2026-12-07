(function () {
  'use strict';

  function roundCents(amount) {
    return Math.round(amount * 100) / 100;
  }

  function billableTotal(hours, rate) {
    if (hours === '' || rate === '') {
      throw new Error('Enter hours and rate first.');
    }
    var h = Number(hours);
    var r = Number(rate);
    if (!isFinite(h) || !isFinite(r)) {
      throw new Error('Enter hours and rate as numbers.');
    }
    if (h < 0) {
      throw new Error('Hours cannot be less than zero.');
    }
    if (r < 0) {
      throw new Error('The hourly rate cannot be less than zero.');
    }
    return roundCents(h * r);
  }

  function formatMoney(amount) {
    return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { billableTotal: billableTotal, formatMoney: formatMoney };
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
    var root = document.querySelector('[data-tool-shell="billable-hours-calculator"]');
    if (!root) { return; }
    var hours = root.querySelector('#bh-hours');
    var rate = root.querySelector('#bh-rate');
    var result = root.querySelector('#bh-result');
    var error = root.querySelector('#bh-error');
    var status = root.querySelector('#bh-status');
    if (!hours || !rate || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var total;
      try {
        if (hours.value.trim() === '' || rate.value.trim() === '') {
          throw new Error('Fill in both fields first.');
        }
        total = billableTotal(hours.value, rate.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = 'Total to bill: ' + formatMoney(total) + '.';
      status.textContent = 'Total worked out.';
    }

    function clearAll() {
      hours.value = '';
      rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      hours.focus();
    }

    hours.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bh-calc').addEventListener('click', calcNow);
    root.querySelector('#bh-clear').addEventListener('click', clearAll);
    root.querySelector('#bh-example').addEventListener('click', function () {
      hours.value = '7.5';
      rate.value = '50';
      calcNow();
    });
    root.querySelector('#bh-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bh-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'billable-hours-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
