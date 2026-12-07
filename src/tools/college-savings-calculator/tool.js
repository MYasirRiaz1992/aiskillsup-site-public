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

  function parseYears(value) {
    if (value === '' || value === null || value === undefined) {
      throw new Error('Enter the number of years.');
    }
    var n = Number(value);
    if (!isFinite(n)) { throw new Error('Years must be a number.'); }
    if (n < 0) { throw new Error('Years cannot be less than zero.'); }
    return n;
  }

  function parseRate(value) {
    if (value === '' || value === null || value === undefined) {
      throw new Error('Enter the annual return in percent.');
    }
    var n = Number(value);
    if (!isFinite(n)) { throw new Error('Annual return must be a number.'); }
    if (n < 0) { throw new Error('Annual return cannot be less than zero.'); }
    return n;
  }

  function calcCollegeSavings(monthly, years, annualRatePct) {
    var p = parseMoney(monthly, 'Monthly saving');
    var y = parseYears(years);
    var rate = parseRate(annualRatePct);
    var n = Math.round(y * 12);
    var monthlyRate = rate / 100 / 12;
    var futureAmount;
    if (monthlyRate === 0) {
      futureAmount = p * n;
    } else {
      futureAmount = p * ((Math.pow(1 + monthlyRate, n) - 1) / monthlyRate);
    }
    var contributions = p * n;
    return { futureAmount: futureAmount, contributions: contributions, growth: futureAmount - contributions, months: n };
  }

  function formatMoney(amount) {
    var parts = amount.toFixed(2).split('.');
    var whole = parts[0];
    var grouped = '';
    while (whole.length > 3) {
      grouped = ',' + whole.slice(-3) + grouped;
      whole = whole.slice(0, -3);
    }
    grouped = whole + grouped;
    return '$' + grouped + '.' + parts[1];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCollegeSavings: calcCollegeSavings, formatMoney: formatMoney, parseMoney: parseMoney, parseYears: parseYears, parseRate: parseRate };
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
    var root = document.querySelector('[data-tool-shell="college-savings-calculator"]');
    if (!root) { return; }
    var monthly = root.querySelector('#cs-monthly');
    var years = root.querySelector('#cs-years');
    var rate = root.querySelector('#cs-rate');
    var result = root.querySelector('#cs-result');
    var error = root.querySelector('#cs-error');
    var status = root.querySelector('#cs-status');
    if (!monthly || !years || !rate || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcCollegeSavings(monthly.value, years.value, rate.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      var lines = [];
      lines.push('Total saved: ' + formatMoney(out.contributions) + '.');
      lines.push('Growth from returns: ' + formatMoney(out.growth) + '.');
      lines.push('Future value: ' + formatMoney(out.futureAmount) + '.');
      result.textContent = lines.join('\n');
      status.textContent = 'College savings calculated.';
    }

    function clearAll() {
      monthly.value = '';
      years.value = '';
      rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      monthly.focus();
    }

    monthly.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cs-calc').addEventListener('click', calcNow);
    root.querySelector('#cs-clear').addEventListener('click', clearAll);
    root.querySelector('#cs-example').addEventListener('click', function () {
      monthly.value = '200';
      years.value = '18';
      rate.value = '5';
      calcNow();
    });
    root.querySelector('#cs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'college-savings-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
