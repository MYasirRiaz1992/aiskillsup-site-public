(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function readNumber(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type a number of zero or more.');
    }
    var num = Number(raw);
    if (isNaN(num) || num < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return num;
  }

  function calcCustomerLifetime(avgText, perYearText, yearsText) {
    var avgPurchase = readNumber(avgText, 'Average purchase');
    var purchasesPerYear = readNumber(perYearText, 'Purchases per year');
    var lifetimeYears = readNumber(yearsText, 'Customer lifetime');
    if (purchasesPerYear <= 0) {
      throw new Error('Purchases per year must be more than zero.');
    }
    if (lifetimeYears <= 0) {
      throw new Error('Customer lifetime must be more than zero.');
    }
    var yearlyAmount = avgPurchase * purchasesPerYear;
    var lifetimeAmount = yearlyAmount * lifetimeYears;
    return { avgPurchase: avgPurchase, purchasesPerYear: purchasesPerYear, lifetimeYears: lifetimeYears, yearlyAmount: yearlyAmount, lifetimeAmount: lifetimeAmount };
  }

  function customerLifetimeText(outcome) {
    var lines = [];
    lines.push('Customer Lifetime Value');
    lines.push('Average purchase: ' + money(outcome.avgPurchase));
    lines.push('Purchases per year: ' + outcome.purchasesPerYear);
    lines.push('Spend per year: ' + money(outcome.yearlyAmount));
    lines.push('Customer lifetime: ' + outcome.lifetimeYears + ' years');
    lines.push('Customer lifetime value: ' + money(outcome.lifetimeAmount));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Average purchase', num: outcome.avgPurchase },
      { label: 'Spend per year', num: outcome.yearlyAmount },
      { label: 'Customer lifetime value', num: outcome.lifetimeAmount }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCustomerLifetime: calcCustomerLifetime, customerLifetimeText: customerLifetimeText, chartRows: chartRows, money: money };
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

  function renderChart(chartEl, outcome) {
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'clv-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'clv-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'clv-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = money(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="customer-lifetime-value-calculator"]');
    if (!root) { return; }
    var avg = root.querySelector('#clv-avg');
    var perYear = root.querySelector('#clv-peryear');
    var years = root.querySelector('#clv-years');
    var result = root.querySelector('#clv-result');
    var error = root.querySelector('#clv-error');
    var status = root.querySelector('#clv-status');
    var chart = root.querySelector('#clv-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCustomerLifetime(avg.value, perYear.value, years.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = customerLifetimeText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Customer lifetime value calculated.';
    }

    function clearAll() {
      avg.value = '';
      perYear.value = '';
      years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      avg.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#clv-calc').addEventListener('click', calcNow);
    root.querySelector('#clv-clear').addEventListener('click', clearAll);
    root.querySelector('#clv-example').addEventListener('click', function () {
      avg.value = '100';
      perYear.value = '4';
      years.value = '3';
      calcNow();
    });
    root.querySelector('#clv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#clv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'customer-lifetime-value-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
