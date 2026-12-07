(function () {
  'use strict';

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

  var FOODS = [
    { name: 'large egg', serving: '1 large egg', kcal: 70 },
    { name: 'medium banana', serving: '1 medium banana', kcal: 105 },
    { name: 'medium apple', serving: '1 medium apple', kcal: 95 },
    { name: 'white bread', serving: '1 slice of white bread', kcal: 80 },
    { name: 'whole wheat bread', serving: '1 slice of whole wheat bread', kcal: 81 },
    { name: 'cooked rice', serving: '100 g of cooked rice', kcal: 130 },
    { name: 'cooked pasta', serving: '100 g of cooked pasta', kcal: 158 },
    { name: 'baked potato', serving: '1 medium baked potato', kcal: 161 },
    { name: 'chicken breast', serving: '100 g of chicken breast', kcal: 165 },
    { name: 'salmon', serving: '100 g of salmon', kcal: 208 },
    { name: 'whole milk', serving: '1 cup of whole milk', kcal: 150 },
    { name: 'cheddar cheese', serving: '30 g of cheddar cheese', kcal: 120 },
    { name: 'plain yogurt', serving: '100 g of plain yogurt', kcal: 63 },
    { name: 'butter', serving: '1 tablespoon of butter', kcal: 102 },
    { name: 'olive oil', serving: '1 tablespoon of olive oil', kcal: 119 },
    { name: 'almonds', serving: '30 g of almonds', kcal: 164 },
    { name: 'peanut butter', serving: '1 tablespoon of peanut butter', kcal: 94 },
    { name: 'medium orange', serving: '1 medium orange', kcal: 62 },
    { name: 'grapes', serving: '100 g of grapes', kcal: 69 },
    { name: 'broccoli', serving: '100 g of broccoli', kcal: 34 },
    { name: 'medium carrot', serving: '1 medium carrot', kcal: 25 },
    { name: 'cooked oatmeal', serving: '100 g of cooked oatmeal', kcal: 68 },
    { name: 'avocado', serving: '1 medium avocado', kcal: 234 },
    { name: 'cooked lentils', serving: '100 g of cooked lentils', kcal: 116 }
  ];

  function lookupFood(raw) {
    if (raw === undefined || raw === null) {
      throw new Error('Food is empty. Type a food name, like egg or banana.');
    }
    var text = String(raw).trim().toLowerCase();
    if (text === '') {
      throw new Error('Food is empty. Type a food name, like egg or banana.');
    }
    var i;
    for (i = 0; i < FOODS.length; i++) {
      if (FOODS[i].name === text) { return FOODS[i]; }
    }
    for (i = 0; i < FOODS.length; i++) {
      if (FOODS[i].name.indexOf(text) !== -1 || text.indexOf(FOODS[i].name) !== -1) { return FOODS[i]; }
    }
    throw new Error('Food not found. Try egg, banana, apple, rice, chicken, bread, milk or potato.');
  }

  function calcCalories(foodText, servingsText) {
    var food = lookupFood(foodText);
    var servings = parseNum(servingsText, 'Servings');
    var totalKcal = food.kcal * servings;
    return { food: food.name, serving: food.serving, kcalPerServing: food.kcal, servings: servings, totalKcal: totalKcal };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Calories for ' + outcome.food + ' (' + outcome.serving + ')');
    lines.push('Calories per serving: ' + outcome.kcalPerServing + ' kcal');
    lines.push('Servings: ' + outcome.servings);
    lines.push('Total calories: ' + outcome.totalKcal.toFixed(2) + ' kcal');
    lines.push('The calories are averages and can differ by size and brand. These numbers are general guidance for healthy adults. They are not personal medical or diet advice. Talk to a doctor or dietitian for personal advice.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Total calories', num: outcome.totalKcal },
      { label: 'Calories per serving', num: outcome.kcalPerServing }
    ];
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCalories: calcCalories, lookupFood: lookupFood, resultText: resultText, chartRows: chartRows, parseNum: parseNum, FOODS: FOODS };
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
      row.setAttribute('class', 'cf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="SLUG"]');
    if (!root) { return; }
    var foodInput = root.querySelector('#cf-food');
    var servingsInput = root.querySelector('#cf-servings');
    var result = root.querySelector('#cf-result');
    var error = root.querySelector('#cf-error');
    var status = root.querySelector('#cf-status');
    var chart = root.querySelector('#cf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCalories(foodInput.value, servingsInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Calories looked up.';
    }

    function clearAll() {
      foodInput.value = '';
      servingsInput.value = '1';
      foodInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#cf-calc').addEventListener('click', calcNow);
    root.querySelector('#cf-clear').addEventListener('click', clearAll);
    root.querySelector('#cf-example').addEventListener('click', function () {
      foodInput.value = 'large egg';
      servingsInput.value = '1';
      calcNow();
    });
    root.querySelector('#cf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'calories-in-common-foods-reference-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
