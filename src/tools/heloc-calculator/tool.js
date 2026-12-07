(function () {
  'use strict';

  function roundCents(amount) {
    return Math.round(amount * 100) / 100;
  }

  function helocLimit(homePrice, mortgageBalance, maxLtv) {
    if (homePrice === '' || mortgageBalance === '' || maxLtv === '') {
      throw new Error('Enter all three numbers first.');
    }
    var home = Number(homePrice);
    var loan = Number(mortgageBalance);
    var ltv = Number(maxLtv);
    if (!isFinite(home) || !isFinite(loan) || !isFinite(ltv)) {
      throw new Error('Enter all three numbers first.');
    }
    if (home <= 0) {
      throw new Error('The home value must be more than zero.');
    }
    if (loan < 0) {
      throw new Error('The mortgage balance cannot be less than zero.');
    }
    if (ltv < 0 || ltv > 100) {
      throw new Error('Enter a maximum loan to value from 0 to 100 percent.');
    }
    var limit = home * ltv / 100 - loan;
    if (limit < 0) { limit = 0; }
    return roundCents(limit);
  }

  function formatMoney(amount) {
    return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { helocLimit: helocLimit, formatMoney: formatMoney };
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
    var root = document.querySelector('[data-tool-shell="heloc-calculator"]');
    if (!root) { return; }
    var homePrice = root.querySelector('#hc-home-value');
    var mortgage = root.querySelector('#hc-mortgage');
    var ltv = root.querySelector('#hc-ltv');
    var result = root.querySelector('#hc-result');
    var error = root.querySelector('#hc-error');
    var status = root.querySelector('#hc-status');
    if (!homePrice || !mortgage || !ltv || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var limit;
      try {
        if (homePrice.value.trim() === '' || mortgage.value.trim() === '' || ltv.value.trim() === '') {
          throw new Error('Fill in all three fields first.');
        }
        limit = helocLimit(homePrice.value, mortgage.value, ltv.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = 'Maximum credit line: ' + formatMoney(limit) + '. This is a common formula and real lenders use their own rules.';
      status.textContent = 'Limit worked out.';
    }

    function clearAll() {
      homePrice.value = '';
      mortgage.value = '';
      ltv.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      homePrice.focus();
    }

    homePrice.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#hc-calc').addEventListener('click', calcNow);
    root.querySelector('#hc-clear').addEventListener('click', clearAll);
    root.querySelector('#hc-example').addEventListener('click', function () {
      homePrice.value = '400000';
      mortgage.value = '250000';
      ltv.value = '80';
      calcNow();
    });
    root.querySelector('#hc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#hc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'heloc-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
