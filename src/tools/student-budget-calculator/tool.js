(function () {
  'use strict';

  function parseMoney(raw) {
    var num = Number(raw);
    if (raw === '' || raw === null || raw === undefined || !isFinite(num)) {
      throw new Error('Enter a number for each money field.');
    }
    if (num < 0) {
      throw new Error('Money amounts cannot be less than zero.');
    }
    return num;
  }

  function sumExpenses(costs) {
    var total = 0;
    var i;
    for (i = 0; i < costs.length; i++) {
      total = total + parseMoney(costs[i]);
    }
    return total;
  }

  function budgetRemaining(incomeRaw, costs) {
    var income = parseMoney(incomeRaw);
    var total = sumExpenses(costs);
    var left = income - total;
    return { income: income, totalCosts: total, remaining: left };
  }

  function formatMoney(num) {
    return String(Math.round(num * 100) / 100);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseMoney: parseMoney, sumExpenses: sumExpenses, budgetRemaining: budgetRemaining, formatMoney: formatMoney };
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
    var root = document.querySelector('[data-tool-shell="student-budget-calculator"]');
    if (!root) { return; }
    var income = root.querySelector('#sb-income');
    var rent = root.querySelector('#sb-rent');
    var food = root.querySelector('#sb-food');
    var transport = root.querySelector('#sb-transport');
    var books = root.querySelector('#sb-books');
    var other = root.querySelector('#sb-other');
    var result = root.querySelector('#sb-result');
    var error = root.querySelector('#sb-error');
    var status = root.querySelector('#sb-status');
    if (!income || !rent || !food || !transport || !books || !other || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = budgetRemaining(income.value, [rent.value, food.value, transport.value, books.value, other.value]);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      var lines = [];
      lines.push('Monthly income: ' + formatMoney(outcome.income) + '.');
      lines.push('Total monthly costs: ' + formatMoney(outcome.totalCosts) + '.');
      if (outcome.remaining >= 0) {
        lines.push('Money left each month: ' + formatMoney(outcome.remaining) + '.');
      } else {
        lines.push('You spend ' + formatMoney(-outcome.remaining) + ' more than your income each month. Cut a cost to fix this.');
      }
      result.textContent = lines.join('\n');
      status.textContent = outcome.remaining >= 0 ? 'Budget worked out.' : 'Costs are higher than income.';
    }

    function clearAll() {
      income.value = '';
      rent.value = '';
      food.value = '';
      transport.value = '';
      books.value = '';
      other.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      income.focus();
    }

    income.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sb-calc').addEventListener('click', calcNow);
    root.querySelector('#sb-clear').addEventListener('click', clearAll);
    root.querySelector('#sb-example').addEventListener('click', function () {
      income.value = '1000';
      rent.value = '400';
      food.value = '250';
      transport.value = '100';
      books.value = '50';
      other.value = '0';
      calcNow();
    });
    root.querySelector('#sb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-budget-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
