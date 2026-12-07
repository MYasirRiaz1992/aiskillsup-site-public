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
    if (n <= 0) { throw new Error('Years must be more than zero.'); }
    return n;
  }

  function calcCarCost(price, insurancePerYear, fuelPerYear, maintenancePerYear, years) {
    var p = parseMoney(price, 'Purchase price');
    var ins = parseMoney(insurancePerYear, 'Insurance per year');
    var fuel = parseMoney(fuelPerYear, 'Fuel per year');
    var maint = parseMoney(maintenancePerYear, 'Maintenance per year');
    var y = parseYears(years);
    var yearlyRunning = ins + fuel + maint;
    var total = p + yearlyRunning * y;
    return { total: total, yearlyRunning: yearlyRunning, monthly: total / (y * 12) };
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
    module.exports = { calcCarCost: calcCarCost, formatMoney: formatMoney, parseMoney: parseMoney, parseYears: parseYears };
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
    var root = document.querySelector('[data-tool-shell="car-ownership-cost-calculator"]');
    if (!root) { return; }
    var price = root.querySelector('#coc-price');
    var insurance = root.querySelector('#coc-insurance');
    var fuel = root.querySelector('#coc-fuel');
    var maintenance = root.querySelector('#coc-maintenance');
    var years = root.querySelector('#coc-years');
    var result = root.querySelector('#coc-result');
    var error = root.querySelector('#coc-error');
    var status = root.querySelector('#coc-status');
    if (!price || !insurance || !fuel || !maintenance || !years || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcCarCost(price.value, insurance.value, fuel.value, maintenance.value, years.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      var lines = [];
      lines.push('Yearly running cost: ' + formatMoney(out.yearlyRunning) + '.');
      lines.push('Total cost over ' + years.value + ' years: ' + formatMoney(out.total) + '.');
      lines.push('Average cost per month: ' + formatMoney(out.monthly) + '.');
      result.textContent = lines.join('\n');
      status.textContent = 'Total cost calculated.';
    }

    function clearAll() {
      price.value = '';
      insurance.value = '';
      fuel.value = '';
      maintenance.value = '';
      years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      price.focus();
    }

    price.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#coc-calc').addEventListener('click', calcNow);
    root.querySelector('#coc-clear').addEventListener('click', clearAll);
    root.querySelector('#coc-example').addEventListener('click', function () {
      price.value = '25000';
      insurance.value = '1200';
      fuel.value = '1500';
      maintenance.value = '800';
      years.value = '5';
      calcNow();
    });
    root.querySelector('#coc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#coc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'car-ownership-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
