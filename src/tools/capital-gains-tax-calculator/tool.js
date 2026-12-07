(function () {
  'use strict';

  function parseMoney(value, label) {
    if (value === '' || value === null || value === undefined) {
      throw new Error('Enter a value for ' + label + '.');
    }
    var n = Number(value);
    if (!isFinite(n)) { throw new Error(label + ' must be a number.'); }
    if (n < 0) { throw new Error(label + ' cannot be less than zero.'); }
    return n;
  }

  function parseRate(value) {
    if (value === '' || value === null || value === undefined) {
      throw new Error('Enter the tax rate in percent.');
    }
    var n = Number(value);
    if (!isFinite(n)) { throw new Error('Tax rate must be a number.'); }
    if (n < 0) { throw new Error('Tax rate cannot be less than zero.'); }
    if (n > 100) { throw new Error('Tax rate cannot be more than 100.'); }
    return n;
  }

  function calcCapitalGains(buyPrice, sellPrice, ratePct) {
    var buy = parseMoney(buyPrice, 'Buy price');
    var sell = parseMoney(sellPrice, 'Sell price');
    var rate = parseRate(ratePct);
    var gain = sell - buy;
    var tax = 0;
    if (gain > 0) {
      tax = gain * rate / 100;
    }
    return { gain: gain, tax: tax, net: gain - tax };
  }

  function formatMoney(amount) {
    var sign = '';
    var abs = amount;
    if (amount < 0) {
      sign = '-';
      abs = -amount;
    }
    var parts = abs.toFixed(2).split('.');
    var whole = parts[0];
    var grouped = '';
    while (whole.length > 3) {
      grouped = ',' + whole.slice(-3) + grouped;
      whole = whole.slice(0, -3);
    }
    grouped = whole + grouped;
    return sign + '$' + grouped + '.' + parts[1];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCapitalGains: calcCapitalGains, formatMoney: formatMoney, parseMoney: parseMoney, parseRate: parseRate };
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
    var root = document.querySelector('[data-tool-shell="capital-gains-tax-calculator"]');
    if (!root) { return; }
    var buy = root.querySelector('#cg-buy');
    var sell = root.querySelector('#cg-sell');
    var rate = root.querySelector('#cg-rate');
    var result = root.querySelector('#cg-result');
    var error = root.querySelector('#cg-error');
    var status = root.querySelector('#cg-status');
    if (!buy || !sell || !rate || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcCapitalGains(buy.value, sell.value, rate.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      var lines = [];
      lines.push('Gain: ' + formatMoney(out.gain) + '.');
      lines.push('Tax due: ' + formatMoney(out.tax) + '.');
      lines.push('Gain after tax: ' + formatMoney(out.net) + '.');
      result.textContent = lines.join('\n');
      status.textContent = 'Capital gains tax calculated.';
    }

    function clearAll() {
      buy.value = '';
      sell.value = '';
      rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      buy.focus();
    }

    buy.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cg-calc').addEventListener('click', calcNow);
    root.querySelector('#cg-clear').addEventListener('click', clearAll);
    root.querySelector('#cg-example').addEventListener('click', function () {
      buy.value = '20000';
      sell.value = '30000';
      rate.value = '15';
      calcNow();
    });
    root.querySelector('#cg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'capital-gains-tax-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
