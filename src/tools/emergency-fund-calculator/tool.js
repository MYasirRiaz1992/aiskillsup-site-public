(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function validateInputs(expenses, months, savings) {
    if (typeof expenses !== 'number' || isNaN(expenses) || !isFinite(expenses) || expenses <= 0) {
      throw new Error('Monthly expenses must be more than zero.');
    }
    if (typeof months !== 'number' || isNaN(months) || !isFinite(months) || months <= 0) {
      throw new Error('Target months must be more than zero.');
    }
    if (typeof savings !== 'number' || isNaN(savings) || !isFinite(savings) || savings < 0) {
      throw new Error('Current savings must be zero or more.');
    }
  }

  // The fund needed is monthly expenses times the target months. The
  // shortfall is what is still missing, or zero when savings cover it.
  function emergencyFund(expenses, months, savings) {
    validateInputs(expenses, months, savings);
    var fundNeeded = expenses * months;
    var shortfall = fundNeeded - savings;
    if (shortfall < 0) { shortfall = 0; }
    var monthsCovered = expenses > 0 ? savings / expenses : 0;
    return { fundNeeded: fundNeeded, shortfall: shortfall, monthsCovered: monthsCovered };
  }

  function resultText(expenses, months, savings) {
    var out = emergencyFund(expenses, months, savings);
    return 'Emergency fund needed ' + formatMoney(out.fundNeeded) + '. Current savings ' + formatMoney(savings) + ', shortfall ' + formatMoney(out.shortfall) + '.';
  }

  function toolVisual(expenses, months, savings) {
    var out;
    try { out = emergencyFund(expenses, months, savings); } catch (e) { return null; }
    if (out.fundNeeded <= 0) { return null; }
    var bars = [];
    bars.push({ label: 'Fund needed: ' + formatMoney(out.fundNeeded), value: out.fundNeeded, width: 100 });
    bars.push({ label: 'Current savings: ' + formatMoney(savings), value: savings, width: savings / out.fundNeeded * 100 });
    bars.push({ label: 'Shortfall: ' + formatMoney(out.shortfall), value: out.shortfall, width: out.shortfall / out.fundNeeded * 100 });
    return {
      bars: bars,
      text: 'Emergency fund needed ' + formatMoney(out.fundNeeded) + ', shortfall ' + formatMoney(out.shortfall) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, emergencyFund: emergencyFund, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="emergency-fund-calculator"]');
    if (!root) { return; }
    var expensesInput = root.querySelector('#ef-expenses');
    var monthsInput = root.querySelector('#ef-months');
    var savingsInput = root.querySelector('#ef-savings');
    var result = root.querySelector('#ef-result');
    var error = root.querySelector('#ef-error');
    var status = root.querySelector('#ef-status');
    var visualEmpty = root.querySelector('#ef-visual-empty');
    var visualContent = root.querySelector('#ef-visual-content');
    var visualText = root.querySelector('#ef-visual-text');
    var visualBars = root.querySelector('#ef-visual-bars');
    if (!expensesInput || !monthsInput || !savingsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ef-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ef-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (expensesInput.value.trim() === '' || monthsInput.value.trim() === '' || savingsInput.value.trim() === '') {
        error.textContent = 'Enter the monthly expenses, the target months and the current savings first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var expenses = Number(expensesInput.value);
      var months = Number(monthsInput.value);
      var savings = Number(savingsInput.value);
      if (isNaN(expenses) || !isFinite(expenses) || expenses <= 0) {
        error.textContent = 'Monthly expenses must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(months) || !isFinite(months) || months <= 0) {
        error.textContent = 'Target months must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(savings) || !isFinite(savings) || savings < 0) {
        error.textContent = 'Current savings must be zero or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(expenses, months, savings); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(expenses, months, savings));
    }

    function clearAll() {
      expensesInput.value = '';
      monthsInput.value = '';
      savingsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      expensesInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(expensesInput);
    bindKeys(monthsInput);
    bindKeys(savingsInput);

    root.querySelector('#ef-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ef-clear').addEventListener('click', clearAll);
    root.querySelector('#ef-example').addEventListener('click', function () {
      expensesInput.value = '3000';
      monthsInput.value = '6';
      savingsInput.value = '5000';
      calculateNow();
    });
    root.querySelector('#ef-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ef-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'emergency-fund-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
