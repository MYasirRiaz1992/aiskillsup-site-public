(function () {
  'use strict';

  function round2(num) {
    var out = Math.round(num * 100) / 100;
    return out === 0 ? 0 : out;
  }

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function readNumber(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  function breakEven(fixed, price, variable, targetProfit) {
    if (fixed < 0) { throw new Error('Fixed costs must be zero or more.'); }
    if (price <= 0) { throw new Error('Price must be more than zero.'); }
    if (variable < 0) { throw new Error('Variable cost must be zero or more.'); }
    if (price <= variable) { throw new Error('Price must be higher than variable cost, or each sale loses money and there is no break even point.'); }
    var profit = targetProfit === undefined || targetProfit === null || targetProfit === '' ? 0 : Number(targetProfit);
    if (isNaN(profit) || !isFinite(profit)) { throw new Error('Target profit must be a number.'); }
    var margin = price - variable;
    var units = (fixed + profit) / margin;
    var unitsRounded = Math.ceil(units - 0.0000001);
    var revenue = round2(unitsRounded * price);
    var totalCost = round2(fixed + unitsRounded * variable);
    return { fixed: fixed, price: price, variable: variable, targetProfit: profit, margin: round4(margin), units: round4(units), unitsRounded: unitsRounded, revenue: revenue, totalCost: totalCost };
  }

  function breakEvenResultText(fixedText, priceText, variableText, profitText) {
    var fixed = readNumber(fixedText, 'fixed costs');
    var price = readNumber(priceText, 'price');
    var variable = readNumber(variableText, 'variable cost');
    var profit = profitText === '' || profitText === null || profitText === undefined ? 0 : readNumber(profitText, 'target profit');
    var s = breakEven(fixed, price, variable, profit);
    var text = 'Contribution per unit is ' + s.margin + '. ';
    if (profit > 0) {
      text = text + 'To reach a profit of ' + profit + ', sell ' + s.unitsRounded + ' units. ';
    } else {
      text = text + 'Break even point is ' + s.unitsRounded + ' units. ';
    }
    text = text + 'Revenue at that point is ' + s.revenue + ' and total cost is ' + s.totalCost + '.';
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { breakEven: breakEven, breakEvenResultText: breakEvenResultText };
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
    var root = document.querySelector('[data-tool-shell="break-even-sales-calculator"]');
    if (!root) { return; }
    var fixedInput = root.querySelector('#be-fixed');
    var priceInput = root.querySelector('#be-price');
    var variableInput = root.querySelector('#be-variable');
    var profitInput = root.querySelector('#be-profit');
    var result = root.querySelector('#be-result');
    var error = root.querySelector('#be-error');
    var status = root.querySelector('#be-status');
    var visualEmpty = root.querySelector('#be-visual-empty');
    var visualContent = root.querySelector('#be-visual-content');
    var visualText = root.querySelector('#be-visual-text');
    if (!fixedInput || !priceInput || !variableInput || !profitInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) { visualEmpty.hidden = false; visualContent.hidden = true; return; }
      visualEmpty.hidden = true; visualContent.hidden = false; visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var solved;
      try {
        text = breakEvenResultText(fixedInput.value, priceInput.value, variableInput.value, profitInput.value);
        solved = breakEven(Number(fixedInput.value), Number(priceInput.value), Number(variableInput.value), profitInput.value === '' ? 0 : Number(profitInput.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual('Below ' + solved.unitsRounded + ' units the business loses money, because fixed costs are not covered. At ' + solved.unitsRounded + ' units revenue equals total cost. Above that point each extra unit adds ' + solved.margin + ' of profit.');
    }

    function clearAll() {
      fixedInput.value = ''; priceInput.value = ''; variableInput.value = ''; profitInput.value = '';
      result.textContent = ''; error.textContent = ''; status.textContent = '';
      renderVisual(null);
      fixedInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [fixedInput, priceInput, variableInput, profitInput].forEach(bindKeys);

    root.querySelector('#be-calculate').addEventListener('click', calculateNow);
    root.querySelector('#be-clear').addEventListener('click', clearAll);
    root.querySelector('#be-example').addEventListener('click', function () {
      fixedInput.value = '10000'; priceInput.value = '50'; variableInput.value = '30'; profitInput.value = '0';
      calculateNow();
    });
    root.querySelector('#be-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#be-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'break-even-sales-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
