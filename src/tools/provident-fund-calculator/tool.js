(function () {
  'use strict';

  function readNumber(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (isNaN(num) || num < 0) {
      throw new Error('Enter a valid number of 0 or more for ' + label + '.');
    }
    return num;
  }

  function calcMonthlyShare(salary, rate) {
    if (salary < 0 || rate < 0 || rate > 100) {
      throw new Error('Salary must be 0 or more, and each rate must be between 0 and 100.');
    }
    return salary * rate / 100;
  }

  function calcMonthlyTotal(salary, employeeRate, employerRate) {
    return calcMonthlyShare(salary, employeeRate) + calcMonthlyShare(salary, employerRate);
  }

  function calcFundTotal(monthlyTotal, months) {
    if (monthlyTotal < 0 || months < 0) {
      throw new Error('Monthly total and months must be 0 or more.');
    }
    return monthlyTotal * months;
  }

  function money(amount) {
    return amount.toFixed(2);
  }

  function fundText(salary, employeeRate, employerRate, months) {
    var employeeShare = calcMonthlyShare(salary, employeeRate);
    var employerShare = calcMonthlyShare(salary, employerRate);
    var monthlyTotal = calcMonthlyTotal(salary, employeeRate, employerRate);
    var totalAmount = calcFundTotal(monthlyTotal, months);
    var lines = [];
    lines.push('Monthly contribution: ' + money(monthlyTotal) + ' (employee ' + money(employeeShare) + ' plus employer ' + money(employerShare) + ').');
    lines.push('Total saved over ' + months + ' months: ' + money(totalAmount) + '.');
    lines.push('This follows the Indian EPF rates. Other countries use different rates.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { readNumber: readNumber, calcMonthlyShare: calcMonthlyShare, calcMonthlyTotal: calcMonthlyTotal, calcFundTotal: calcFundTotal, money: money, fundText: fundText };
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

  function renderChart(chartEl, employeeShare, employerShare, totalAmount) {
    var top = totalAmount > 0 ? totalAmount : 1;
    var rows = [
      { label: 'Employee share per month', num: employeeShare, max: top },
      { label: 'Employer share per month', num: employerShare, max: top },
      { label: 'Total saved', num: totalAmount, max: top }
    ];
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'pf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pf-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="provident-fund-calculator"]');
    if (!root) { return; }
    var salary = root.querySelector('#pf-salary');
    var employeeRate = root.querySelector('#pf-employee');
    var employerRate = root.querySelector('#pf-employer');
    var months = root.querySelector('#pf-months');
    var result = root.querySelector('#pf-result');
    var error = root.querySelector('#pf-error');
    var status = root.querySelector('#pf-status');
    var chart = root.querySelector('#pf-chart');
    if (!salary || !employeeRate || !employerRate || !months || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var salaryNum;
      var employeeNum;
      var employerNum;
      var monthsNum;
      var employeeShare;
      var employerShare;
      var totalAmount;
      try {
        salaryNum = readNumber(salary.value, 'monthly salary');
        employeeNum = readNumber(employeeRate.value, 'employee rate');
        employerNum = readNumber(employerRate.value, 'employer rate');
        monthsNum = readNumber(months.value, 'number of months');
        employeeShare = calcMonthlyShare(salaryNum, employeeNum);
        employerShare = calcMonthlyShare(salaryNum, employerNum);
        totalAmount = calcFundTotal(calcMonthlyTotal(salaryNum, employeeNum, employerNum), monthsNum);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = fundText(salaryNum, employeeNum, employerNum, monthsNum);
      renderChart(chart, employeeShare, employerShare, totalAmount);
      status.textContent = 'Provident fund worked out.';
    }

    function clearAll() {
      salary.value = '';
      employeeRate.value = '';
      employerRate.value = '';
      months.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      salary.focus();
    }

    salary.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pf-calculate').addEventListener('click', calcNow);
    root.querySelector('#pf-clear').addEventListener('click', clearAll);
    root.querySelector('#pf-example').addEventListener('click', function () {
      salary.value = '30000';
      employeeRate.value = '12';
      employerRate.value = '12';
      months.value = '12';
      calcNow();
    });
    root.querySelector('#pf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'provident-fund-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
