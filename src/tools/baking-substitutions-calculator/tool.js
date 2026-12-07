(function () {
  'use strict';

  var RULES = {
    'butter': { substitute: 'vegetable oil', factor: 0.875, unit: 'cup', unitPlural: 'cups' },
    'sugar': { substitute: 'honey', factor: 0.75, unit: 'cup', unitPlural: 'cups' },
    'eggs': { substitute: 'unsweetened applesauce', factor: 0.25, unit: 'cup', unitPlural: 'cups' },
    'milk': { substitute: 'soy milk', factor: 1, unit: 'cup', unitPlural: 'cups' },
    'flour': { substitute: 'whole wheat flour', factor: 1, unit: 'cup', unitPlural: 'cups' },
    'baking powder': { substitute: 'baking soda', factor: 0.25, unit: 'teaspoon', unitPlural: 'teaspoons' }
  };

  var UNITS = {
    'butter': 'cup',
    'sugar': 'cup',
    'eggs': 'egg',
    'milk': 'cup',
    'flour': 'cup',
    'baking powder': 'teaspoon'
  };

  function formatAmount(num) {
    var whole = Math.floor(num);
    var frac = num - whole;
    var fracText = '';
    if (Math.abs(frac - 0.875) < 0.001) { fracText = '7/8'; }
    else if (Math.abs(frac - 0.75) < 0.001) { fracText = '3/4'; }
    else if (Math.abs(frac - 0.625) < 0.001) { fracText = '5/8'; }
    else if (Math.abs(frac - 0.5) < 0.001) { fracText = '1/2'; }
    else if (Math.abs(frac - 0.375) < 0.001) { fracText = '3/8'; }
    else if (Math.abs(frac - 0.25) < 0.001) { fracText = '1/4'; }
    else if (Math.abs(frac - 0.125) < 0.001) { fracText = '1/8'; }
    else if (frac > 0.001) { return String(Math.round(num * 100) / 100); }
    if (fracText === '') { return String(whole); }
    if (whole === 0) { return fracText; }
    return whole + ' ' + fracText;
  }

  function substitute(ingredient, amount) {
    var num = Number(amount);
    if (amount === '' || amount === null || isNaN(num) || num <= 0) {
      throw new Error('Amount must be a number above zero.');
    }
    var key = String(ingredient || '').toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(RULES, key)) {
      throw new Error('Pick an ingredient from the list.');
    }
    var rule = RULES[key];
    var subAmount = Math.round(num * rule.factor * 1000) / 1000;
    return { ingredient: key, amount: num, unit: UNITS[key], substitute: rule.substitute, subAmount: subAmount, subUnit: rule.unit, subUnitPlural: rule.unitPlural };
  }

  function substituteText(ingredient, amount) {
    var outcome = substitute(ingredient, amount);
    var origUnit = outcome.amount === 1 ? outcome.unit : outcome.unit + 's';
    if (outcome.ingredient === 'eggs') { origUnit = outcome.amount === 1 ? 'egg' : 'eggs'; }
    var subUnit = (outcome.subAmount === 1 || outcome.subAmount < 1) ? outcome.subUnit : outcome.subUnitPlural;
    var lines = [];
    lines.push('Replace ' + formatAmount(outcome.amount) + ' ' + origUnit + ' of ' + outcome.ingredient + ' with ' + formatAmount(outcome.subAmount) + ' ' + subUnit + ' of ' + outcome.substitute + '.');
    lines.push('Note: results may vary by recipe, so check the texture and taste as you bake.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RULES: RULES, formatAmount: formatAmount, substitute: substitute, substituteText: substituteText };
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
    var top = Math.max(outcome.amount, outcome.subAmount, 1);
    var rows = [
      { label: 'Original amount', num: outcome.amount, max: top },
      { label: 'Substitute amount', num: outcome.subAmount, max: top }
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
      row.setAttribute('class', 'baking-substitutions-calculator-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + formatAmount(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'baking-substitutions-calculator-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'baking-substitutions-calculator-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = formatAmount(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="baking-substitutions-calculator"]');
    if (!root) { return; }
    var ingredientInput = root.querySelector('#baking-substitutions-calculator-ingredient');
    var amountInput = root.querySelector('#baking-substitutions-calculator-amount');
    var result = root.querySelector('#baking-substitutions-calculator-result');
    var error = root.querySelector('#baking-substitutions-calculator-error');
    var status = root.querySelector('#baking-substitutions-calculator-status');
    var chart = root.querySelector('#baking-substitutions-calculator-chart');
    if (!ingredientInput || !amountInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = substitute(ingredientInput.value, amountInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = substituteText(ingredientInput.value, amountInput.value);
      renderChart(chart, outcome);
      status.textContent = 'Substitute found.';
    }

    function clearAll() {
      ingredientInput.value = 'butter';
      amountInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      amountInput.focus();
    }

    amountInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#baking-substitutions-calculator-calc').addEventListener('click', calcNow);
    root.querySelector('#baking-substitutions-calculator-clear').addEventListener('click', clearAll);
    root.querySelector('#baking-substitutions-calculator-example').addEventListener('click', function () {
      ingredientInput.value = 'butter';
      amountInput.value = '1';
      calcNow();
    });
    root.querySelector('#baking-substitutions-calculator-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#baking-substitutions-calculator-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'baking-substitutions-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
