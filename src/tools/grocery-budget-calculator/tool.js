(function () {
  'use strict';

  function readAmount(raw, label) {
    var clean = String(raw === undefined || raw === null ? '' : raw).trim();
    if (clean === '') { throw new Error('Type the ' + label + ' first.'); }
    var num = Number(clean);
    if (!isFinite(num) || num < 0) { throw new Error('Type a valid number of 0 or more for the ' + label + '.'); }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcBudget(budgetRaw, spentRaw) {
    var budget = readAmount(budgetRaw, 'weekly budget');
    var spent = readAmount(spentRaw, 'amount spent');
    var remaining = roundTwo(budget - spent);
    var percentSpent = budget > 0 ? roundTwo(spent / budget * 100) : 0;
    var statusText;
    if (remaining < 0) { statusText = 'You are over budget by ' + Math.abs(remaining) + '.'; }
    else if (remaining === 0) { statusText = 'You have used the full budget.'; }
    else { statusText = 'You have ' + remaining + ' left to spend.'; }
    return { budget: budget, spent: spent, remaining: remaining, percentSpent: percentSpent, status: statusText };
  }

  function budgetText(budgetRaw, spentRaw) {
    var outcome = calcBudget(budgetRaw, spentRaw);
    var lines = [];
    lines.push('Weekly budget: ' + outcome.budget + '. Spent so far: ' + outcome.spent + '.');
    lines.push('Remaining: ' + outcome.remaining + '. Spent: ' + outcome.percentSpent + ' percent of the budget.');
    lines.push(outcome.status);
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBudget: calcBudget, budgetText: budgetText };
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
    var top = Math.max(outcome.budget, outcome.spent, 1);
    var rows = [
      { label: 'Budget', num: outcome.budget, max: top },
      { label: 'Spent', num: outcome.spent, max: top },
      { label: 'Remaining', num: outcome.remaining > 0 ? outcome.remaining : 0, max: top }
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
      row.setAttribute('class', 'gbc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gbc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gbc-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="grocery-budget-calculator"]');
    if (!root) { return; }
    var budget = root.querySelector('#gbc-budget');
    var spent = root.querySelector('#gbc-spent');
    var result = root.querySelector('#gbc-result');
    var error = root.querySelector('#gbc-error');
    var status = root.querySelector('#gbc-status');
    var chart = root.querySelector('#gbc-chart');
    if (!budget || !spent || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBudget(budget.value, spent.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = budgetText(budget.value, spent.value);
      renderChart(chart, outcome);
      status.textContent = outcome.status;
    }

    function clearAll() {
      budget.value = '';
      spent.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      budget.focus();
    }

    budget.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    spent.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gbc-calc').addEventListener('click', calcNow);
    root.querySelector('#gbc-clear').addEventListener('click', clearAll);
    root.querySelector('#gbc-example').addEventListener('click', function () {
      budget.value = '100';
      spent.value = '75';
      calcNow();
    });
    root.querySelector('#gbc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gbc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'grocery-budget-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
