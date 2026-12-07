(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function checkAmount(value, label) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value < 0) {
      throw new Error(label + ' must be zero or more.');
    }
  }

  // Total expenses are the sum of the spending boxes. The amount left is
  // income minus expenses, and the savings rate is that amount as a
  // percent of income.
  function budgetPlan(income, housing, food, transport, bills, other) {
    if (typeof income !== 'number' || isNaN(income) || !isFinite(income) || income <= 0) {
      throw new Error('Monthly income must be more than zero.');
    }
    checkAmount(housing, 'Housing');
    checkAmount(food, 'Food');
    checkAmount(transport, 'Transport');
    checkAmount(bills, 'Bills');
    checkAmount(other, 'Other expenses');
    var totalExpenses = housing + food + transport + bills + other;
    var remaining = income - totalExpenses;
    var savingsRate = remaining / income * 100;
    return { totalExpenses: totalExpenses, remaining: remaining, savingsRate: savingsRate };
  }

  function resultText(income, housing, food, transport, bills, other) {
    var out = budgetPlan(income, housing, food, transport, bills, other);
    return 'Total expenses ' + formatMoney(out.totalExpenses) + ', remaining ' + formatMoney(out.remaining) + ', savings rate ' + out.savingsRate.toFixed(2) + ' percent.';
  }

  function toolVisual(income, housing, food, transport, bills, other) {
    var out;
    try { out = budgetPlan(income, housing, food, transport, bills, other); } catch (e) { return null; }
    if (income <= 0) { return null; }
    var remainingWidth = out.remaining > 0 ? out.remaining / income * 100 : 0;
    var bars = [];
    bars.push({ label: 'Monthly income: ' + formatMoney(income), value: income, width: 100 });
    bars.push({ label: 'Total expenses: ' + formatMoney(out.totalExpenses), value: out.totalExpenses, width: out.totalExpenses / income * 100 });
    bars.push({ label: 'Remaining: ' + formatMoney(out.remaining), value: out.remaining, width: remainingWidth });
    return {
      bars: bars,
      text: 'Total expenses ' + formatMoney(out.totalExpenses) + ', remaining ' + formatMoney(out.remaining) + ', savings rate ' + out.savingsRate.toFixed(2) + ' percent.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, budgetPlan: budgetPlan, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="budget-planner"]');
    if (!root) { return; }
    var incomeInput = root.querySelector('#bp-income');
    var housingInput = root.querySelector('#bp-housing');
    var foodInput = root.querySelector('#bp-food');
    var transportInput = root.querySelector('#bp-transport');
    var billsInput = root.querySelector('#bp-bills');
    var otherInput = root.querySelector('#bp-other');
    var inputs = [incomeInput, housingInput, foodInput, transportInput, billsInput, otherInput];
    var result = root.querySelector('#bp-result');
    var error = root.querySelector('#bp-error');
    var status = root.querySelector('#bp-status');
    var visualEmpty = root.querySelector('#bp-visual-empty');
    var visualContent = root.querySelector('#bp-visual-content');
    var visualText = root.querySelector('#bp-visual-text');
    var visualBars = root.querySelector('#bp-visual-bars');
    if (!incomeInput || !housingInput || !foodInput || !transportInput || !billsInput || !otherInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'bp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bp-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readInputs() {
      var values = [];
      var labels = ['Monthly income', 'Housing', 'Food', 'Transport', 'Bills', 'Other expenses'];
      for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === '') {
          error.textContent = 'Enter ' + labels[i] + ' first. Use 0 when it does not apply.';
          result.textContent = '';
          renderVisual(null);
          return null;
        }
        var value = Number(inputs[i].value);
        if (isNaN(value) || !isFinite(value) || value < 0) {
          error.textContent = labels[i] + ' must be zero or more.';
          result.textContent = '';
          renderVisual(null);
          return null;
        }
        values.push(value);
      }
      if (values[0] <= 0) {
        error.textContent = 'Monthly income must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return null;
      }
      return values;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var values = readInputs();
      if (!values) { return; }
      var text;
      try { text = resultText(values[0], values[1], values[2], values[3], values[4], values[5]); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(values[0], values[1], values[2], values[3], values[4], values[5]));
    }

    function clearAll() {
      for (var i = 0; i < inputs.length; i++) { inputs[i].value = ''; }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      incomeInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    for (var j = 0; j < inputs.length; j++) { bindKeys(inputs[j]); }

    root.querySelector('#bp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bp-clear').addEventListener('click', clearAll);
    root.querySelector('#bp-example').addEventListener('click', function () {
      incomeInput.value = '5000';
      housingInput.value = '1500';
      foodInput.value = '1000';
      transportInput.value = '500';
      billsInput.value = '600';
      otherInput.value = '400';
      calculateNow();
    });
    root.querySelector('#bp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'budget-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
