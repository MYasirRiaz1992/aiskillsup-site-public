(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseExpenses(text) {
    var expenses = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var pos;
    var name;
    var amount;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each expense line needs the form name=amount, for example rent=1000.');
      }
      name = line.slice(0, pos).trim();
      amount = Number(line.slice(pos + 1).trim());
      if (name === '') {
        throw new Error('Each expense line needs a name before the equals sign.');
      }
      if (isNaN(amount) || amount < 0) {
        throw new Error('Each expense amount must be a number of zero or more.');
      }
      expenses.push({ name: name, amount: amount });
    }
    return expenses;
  }

  function sumExpenses(expenses) {
    var total = 0;
    var i;
    for (i = 0; i < expenses.length; i++) {
      total = total + expenses[i].amount;
    }
    return total;
  }

  function buildExpenseReport(expenseText) {
    var expenses = parseExpenses(expenseText);
    if (expenses.length === 0) {
      throw new Error('Type at least one expense.');
    }
    var total = sumExpenses(expenses);
    return { expenses: expenses, total: total };
  }

  function expenseReportText(outcome) {
    var lines = [];
    var i;
    lines.push('Expense Report');
    for (i = 0; i < outcome.expenses.length; i++) {
      lines.push('  ' + outcome.expenses[i].name + ': ' + money(outcome.expenses[i].amount));
    }
    lines.push('Total expenses: ' + money(outcome.total));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseExpenses: parseExpenses, sumExpenses: sumExpenses, buildExpenseReport: buildExpenseReport, expenseReportText: expenseReportText, money: money };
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
    var rows = [];
    var i;
    for (i = 0; i < outcome.expenses.length; i++) {
      rows.push({ label: outcome.expenses[i].name, num: outcome.expenses[i].amount });
    }
    var maxAmount = outcome.total;
    if (maxAmount <= 0) { maxAmount = 1; }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'er-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'er-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'er-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="expense-report-generator"]');
    if (!root) { return; }
    var expenses = root.querySelector('#er-expenses');
    var result = root.querySelector('#er-result');
    var error = root.querySelector('#er-error');
    var status = root.querySelector('#er-status');
    var chart = root.querySelector('#er-chart');
    if (!expenses || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildExpenseReport(expenses.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = expenseReportText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Expense report ready. Total expenses are ' + money(outcome.total) + '.';
    }

    function clearAll() {
      expenses.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      expenses.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#er-calc').addEventListener('click', calcNow);
    root.querySelector('#er-clear').addEventListener('click', clearAll);
    root.querySelector('#er-example').addEventListener('click', function () {
      expenses.value = 'rent=1000\ntravel=500';
      calcNow();
    });
    root.querySelector('#er-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#er-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'expense-report-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
