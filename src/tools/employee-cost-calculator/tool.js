(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function percentText(n) {
    return Number(n).toFixed(2) + '%';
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

  function calcEmployeeCost(salaryText, benefitsText) {
    var salaryAmount = readNumber(salaryText, 'Salary');
    var benefitsPercent = readNumber(benefitsText, 'Benefits percent');
    var benefitsAmount = salaryAmount * benefitsPercent / 100;
    var totalAmount = salaryAmount + benefitsAmount;
    return { salaryAmount: salaryAmount, benefitsPercent: benefitsPercent, benefitsAmount: benefitsAmount, totalAmount: totalAmount };
  }

  function employeeCostText(outcome) {
    var lines = [];
    lines.push('Employee Cost');
    lines.push('Salary: ' + money(outcome.salaryAmount));
    lines.push('Benefits percent: ' + percentText(outcome.benefitsPercent));
    lines.push('Benefits amount: ' + money(outcome.benefitsAmount));
    lines.push('Total employee cost: ' + money(outcome.totalAmount));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Salary', num: outcome.salaryAmount, text: money(outcome.salaryAmount) },
      { label: 'Benefits amount', num: outcome.benefitsAmount, text: money(outcome.benefitsAmount) },
      { label: 'Total cost', num: outcome.totalAmount, text: money(outcome.totalAmount) }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcEmployeeCost: calcEmployeeCost, employeeCostText: employeeCostText, chartRows: chartRows, money: money };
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
      row.setAttribute('class', 'eco-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].text;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'eco-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'eco-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].text;
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="employee-cost-calculator"]');
    if (!root) { return; }
    var firstInput = root.querySelector('#eco-first');
    var secondInput = root.querySelector('#eco-second');
    var result = root.querySelector('#eco-result');
    var error = root.querySelector('#eco-error');
    var status = root.querySelector('#eco-status');
    var chart = root.querySelector('#eco-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcEmployeeCost(firstInput.value, secondInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = employeeCostText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Employee cost calculated.';
    }

    function clearAll() {
      firstInput.value = '';
      secondInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      firstInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#eco-calc').addEventListener('click', calcNow);
    root.querySelector('#eco-clear').addEventListener('click', clearAll);
    root.querySelector('#eco-example').addEventListener('click', function () {
      firstInput.value = '50000';
      secondInput.value = '20';
      calcNow();
    });
    root.querySelector('#eco-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#eco-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'employee-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
