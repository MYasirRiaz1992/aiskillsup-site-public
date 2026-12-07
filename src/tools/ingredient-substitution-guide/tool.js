(function () {
  'use strict';

  var TABLE = [
    { name: 'butter', amount: 1, unit: 'cup', sub: 'margarine', subAmount: 1, subUnit: 'cup' },
    { name: 'egg', amount: 1, unit: 'egg', sub: 'applesauce', subAmount: 0.25, subUnit: 'cup' },
    { name: 'milk', amount: 1, unit: 'cup', sub: 'water with 1 tablespoon of butter', subAmount: 1, subUnit: 'cup' },
    { name: 'sugar', amount: 1, unit: 'cup', sub: 'honey', subAmount: 0.75, subUnit: 'cup' },
    { name: 'brown sugar', amount: 1, unit: 'cup', sub: 'white sugar with 1 tablespoon of treacle', subAmount: 1, subUnit: 'cup' },
    { name: 'flour', amount: 1, unit: 'cup', sub: 'plain flour with 2 tablespoons of cornflour removed', subAmount: 1, subUnit: 'cup' },
    { name: 'honey', amount: 1, unit: 'cup', sub: 'golden syrup', subAmount: 1, subUnit: 'cup' },
    { name: 'sour cream', amount: 1, unit: 'cup', sub: 'plain yoghurt', subAmount: 1, subUnit: 'cup' },
    { name: 'buttermilk', amount: 1, unit: 'cup', sub: 'milk with 1 tablespoon of lemon juice', subAmount: 1, subUnit: 'cup' },
    { name: 'baking powder', amount: 1, unit: 'teaspoon', sub: 'baking soda with cream of tartar', subAmount: 1, subUnit: 'teaspoon' },
    { name: 'baking soda', amount: 1, unit: 'teaspoon', sub: 'baking powder', subAmount: 3, subUnit: 'teaspoons' },
    { name: 'lemon juice', amount: 1, unit: 'tablespoon', sub: 'white vinegar', subAmount: 1, subUnit: 'tablespoon' },
    { name: 'vinegar', amount: 1, unit: 'tablespoon', sub: 'lemon juice', subAmount: 1, subUnit: 'tablespoon' },
    { name: 'soy sauce', amount: 1, unit: 'tablespoon', sub: 'Worcestershire sauce', subAmount: 1, subUnit: 'tablespoon' },
    { name: 'cream cheese', amount: 1, unit: 'cup', sub: 'blended cottage cheese', subAmount: 1, subUnit: 'cup' },
    { name: 'mayonnaise', amount: 1, unit: 'cup', sub: 'plain yoghurt with 1 tablespoon of oil', subAmount: 1, subUnit: 'cup' },
    { name: 'cocoa powder', amount: 1, unit: 'cup', sub: 'melted dark chocolate', subAmount: 1, subUnit: 'cup' },
    { name: 'vegetable oil', amount: 1, unit: 'cup', sub: 'melted butter', subAmount: 1, subUnit: 'cup' },
    { name: 'yoghurt', amount: 1, unit: 'cup', sub: 'sour cream', subAmount: 1, subUnit: 'cup' },
    { name: 'cornflour', amount: 1, unit: 'tablespoon', sub: 'plain flour', subAmount: 2, subUnit: 'tablespoons' },
    { name: 'breadcrumbs', amount: 1, unit: 'cup', sub: 'crushed crackers', subAmount: 1, subUnit: 'cup' },
    { name: 'maple syrup', amount: 1, unit: 'cup', sub: 'honey', subAmount: 1, subUnit: 'cup' }
  ];

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function findEntry(ingredientText) {
    if (ingredientText === undefined || ingredientText === null || String(ingredientText).trim() === '') {
      throw new Error('Ingredient is empty. Type an ingredient name.');
    }
    var query = String(ingredientText).trim().toLowerCase();
    var i;
    var name;
    for (i = 0; i < TABLE.length; i++) {
      name = TABLE[i].name;
      if (name === query || name.indexOf(query) !== -1 || query.indexOf(name) !== -1) {
        return TABLE[i];
      }
    }
    throw new Error('That ingredient is not in the table. Try butter, egg, milk, sugar or flour.');
  }

  function lookupSubstitution(ingredientText, amountText) {
    var entry = findEntry(ingredientText);
    var amount = parseNum(amountText, 'Amount');
    var scale = amount / entry.amount;
    var subAmount = entry.subAmount * scale;
    return {
      ingredient: entry.name, amount: amount, unit: entry.unit,
      substitute: entry.sub, subAmount: subAmount, subUnit: entry.subUnit,
      tableCount: TABLE.length
    };
  }

  function formatAmount(num) {
    if (num % 1 === 0) { return String(num); }
    var rounded = Math.round(num * 100) / 100;
    return String(rounded);
  }

  function resultText(outcome) {
    var lines = [];
    var itemPhrase;
    if (outcome.unit === 'egg') {
      itemPhrase = formatAmount(outcome.amount) + (outcome.amount === 1 ? ' egg' : ' eggs');
    } else {
      itemPhrase = formatAmount(outcome.amount) + ' ' + outcome.unit + ' of ' + outcome.ingredient;
    }
    lines.push('Ingredient substitution');
    lines.push(itemPhrase + ' can be replaced by ' + formatAmount(outcome.subAmount) + ' ' + outcome.subUnit + ' of ' + outcome.substitute + '.');
    lines.push('The table has ' + outcome.tableCount + ' common substitutions.');
    lines.push('Taste and texture can change a little with a substitute, so taste the dish before you serve it.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Amount of ' + outcome.ingredient, num: outcome.amount },
      { label: 'Amount of ' + outcome.substitute, num: Math.round(outcome.subAmount * 100) / 100 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { lookupSubstitution: lookupSubstitution, resultText: resultText, chartRows: chartRows, parseNum: parseNum, findEntry: findEntry, tableCount: TABLE.length };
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
      row.setAttribute('class', 'is-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'is-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'is-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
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
    var root = document.querySelector('[data-tool-shell="ingredient-substitution-guide"]');
    if (!root) { return; }
    var ingredientInput = root.querySelector('#is-ingredient');
    var amountInput = root.querySelector('#is-amount');
    var result = root.querySelector('#is-result');
    var error = root.querySelector('#is-error');
    var status = root.querySelector('#is-status');
    var chart = root.querySelector('#is-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = lookupSubstitution(ingredientInput.value, amountInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Substitution found.';
    }

    function clearAll() {
      ingredientInput.value = '';
      amountInput.value = '';
      ingredientInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.ctrlKey && event.key === 'Enter') { calcNow(); }
      if (event.metaKey && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#is-calc').addEventListener('click', calcNow);
    root.querySelector('#is-clear').addEventListener('click', clearAll);
    root.querySelector('#is-example').addEventListener('click', function () {
      ingredientInput.value = 'butter';
      amountInput.value = '1';
      calcNow();
    });
    root.querySelector('#is-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#is-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ingredient-substitution-guide-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
