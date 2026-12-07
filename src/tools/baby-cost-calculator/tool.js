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

  function calcBabyCost(diapersPerMonth, formulaPerMonth, clothingPerMonth, otherPerMonth) {
    var diapers = parseMoney(diapersPerMonth, 'Diapers per month');
    var formula = parseMoney(formulaPerMonth, 'Formula per month');
    var clothing = parseMoney(clothingPerMonth, 'Clothing per month');
    var other = parseMoney(otherPerMonth, 'Other costs per month');
    var monthly = diapers + formula + clothing + other;
    return { monthly: monthly, yearly: monthly * 12 };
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
    module.exports = { calcBabyCost: calcBabyCost, formatMoney: formatMoney, parseMoney: parseMoney };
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
    var root = document.querySelector('[data-tool-shell="baby-cost-calculator"]');
    if (!root) { return; }
    var diapers = root.querySelector('#bc-diapers');
    var formula = root.querySelector('#bc-formula');
    var clothing = root.querySelector('#bc-clothing');
    var other = root.querySelector('#bc-other');
    var result = root.querySelector('#bc-result');
    var error = root.querySelector('#bc-error');
    var status = root.querySelector('#bc-status');
    if (!diapers || !formula || !clothing || !other || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcBabyCost(diapers.value, formula.value, clothing.value, other.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      var lines = [];
      lines.push('Cost per month: ' + formatMoney(out.monthly) + '.');
      lines.push('Cost per year: ' + formatMoney(out.yearly) + '.');
      result.textContent = lines.join('\n');
      status.textContent = 'Baby cost calculated.';
    }

    function clearAll() {
      diapers.value = '';
      formula.value = '';
      clothing.value = '';
      other.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      diapers.focus();
    }

    diapers.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bc-calc').addEventListener('click', calcNow);
    root.querySelector('#bc-clear').addEventListener('click', clearAll);
    root.querySelector('#bc-example').addEventListener('click', function () {
      diapers.value = '70';
      formula.value = '100';
      clothing.value = '40';
      other.value = '30';
      calcNow();
    });
    root.querySelector('#bc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'baby-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
