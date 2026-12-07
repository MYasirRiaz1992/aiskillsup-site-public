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

  function calcAcquisitionCost(spendText, customersText) {
    var spendAmount = readNumber(spendText, 'Marketing spend');
    var newCustomers = readNumber(customersText, 'New customers');
    if (newCustomers <= 0) {
      throw new Error('New customers must be more than zero.');
    }
    var costPerCustomer = spendAmount / newCustomers;
    return { spendAmount: spendAmount, newCustomers: newCustomers, costPerCustomer: costPerCustomer };
  }

  function acquisitionCostText(outcome) {
    var lines = [];
    lines.push('Customer Acquisition Cost');
    lines.push('Marketing spend: ' + money(outcome.spendAmount));
    lines.push('New customers: ' + outcome.newCustomers);
    lines.push('Customer acquisition cost: ' + money(outcome.costPerCustomer) + ' per customer');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Marketing spend', num: outcome.spendAmount },
      { label: 'Cost per customer', num: outcome.costPerCustomer }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcAcquisitionCost: calcAcquisitionCost, acquisitionCostText: acquisitionCostText, chartRows: chartRows, money: money };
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
      row.setAttribute('class', 'cac-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cac-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cac-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="customer-acquisition-cost-calculator"]');
    if (!root) { return; }
    var spend = root.querySelector('#cac-spend');
    var customers = root.querySelector('#cac-customers');
    var result = root.querySelector('#cac-result');
    var error = root.querySelector('#cac-error');
    var status = root.querySelector('#cac-status');
    var chart = root.querySelector('#cac-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcAcquisitionCost(spend.value, customers.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = acquisitionCostText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Customer acquisition cost calculated.';
    }

    function clearAll() {
      spend.value = '';
      customers.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      spend.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cac-calc').addEventListener('click', calcNow);
    root.querySelector('#cac-clear').addEventListener('click', clearAll);
    root.querySelector('#cac-example').addEventListener('click', function () {
      spend.value = '5000';
      customers.value = '50';
      calcNow();
    });
    root.querySelector('#cac-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cac-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'customer-acquisition-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
