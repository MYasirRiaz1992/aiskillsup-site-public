(function () {
  'use strict';

  function roundCents(amount) {
    return Math.round(amount * 100) / 100;
  }

  function rentalNet(rent, expenses) {
    if (rent === '' || expenses === '') {
      throw new Error('Enter rent and expenses first.');
    }
    var r = Number(rent);
    var e = Number(expenses);
    if (!isFinite(r) || !isFinite(e)) {
      throw new Error('Enter rent and expenses as numbers.');
    }
    if (r < 0) {
      throw new Error('Rent cannot be less than zero.');
    }
    if (e < 0) {
      throw new Error('Expenses cannot be less than zero.');
    }
    var monthly = roundCents(r - e);
    return { monthly: monthly, annual: roundCents(monthly * 12) };
  }

  function formatMoney(amount) {
    return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { rentalNet: rentalNet, formatMoney: formatMoney };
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
    var root = document.querySelector('[data-tool-shell="rental-income-calculator"]');
    if (!root) { return; }
    var rent = root.querySelector('#ri-rent');
    var expenses = root.querySelector('#ri-expenses');
    var result = root.querySelector('#ri-result');
    var error = root.querySelector('#ri-error');
    var status = root.querySelector('#ri-status');
    if (!rent || !expenses || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var net;
      try {
        if (rent.value.trim() === '' || expenses.value.trim() === '') {
          throw new Error('Fill in both fields first.');
        }
        net = rentalNet(rent.value, expenses.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = 'Net income per month: ' + formatMoney(net.monthly) + '.\nNet income per year: ' + formatMoney(net.annual) + '.';
      status.textContent = 'Income worked out.';
    }

    function clearAll() {
      rent.value = '';
      expenses.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      rent.focus();
    }

    rent.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ri-calc').addEventListener('click', calcNow);
    root.querySelector('#ri-clear').addEventListener('click', clearAll);
    root.querySelector('#ri-example').addEventListener('click', function () {
      rent.value = '1500';
      expenses.value = '500';
      calcNow();
    });
    root.querySelector('#ri-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ri-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'rental-income-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
