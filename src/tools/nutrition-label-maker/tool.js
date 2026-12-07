(function () {
  'use strict';

  function parseNonNeg(raw, label) {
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
    if (num < 0) {
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function calcNutrition(proteinText, carbsText, fatText, sugarText, saltText) {
    var protein = parseNonNeg(proteinText, 'Protein in grams');
    var carbs = parseNonNeg(carbsText, 'Carbs in grams');
    var fat = parseNonNeg(fatText, 'Fat in grams');
    var sugar = parseNonNeg(sugarText, 'Sugar in grams');
    var salt = parseNonNeg(saltText, 'Salt in grams');
    var calories = 4 * protein + 4 * carbs + 9 * fat;
    return { protein: protein, carbs: carbs, fat: fat, sugar: sugar, salt: salt, calories: calories };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Nutrition label');
    lines.push('Calories: ' + outcome.calories.toFixed(2) + ' kcal');
    lines.push('Protein: ' + outcome.protein + ' g');
    lines.push('Carbs: ' + outcome.carbs + ' g');
    lines.push('Fat: ' + outcome.fat + ' g');
    lines.push('Sugar: ' + outcome.sugar + ' g');
    lines.push('Salt: ' + outcome.salt + ' g');
    lines.push('Calories use 4 times protein plus 4 times carbs plus 9 times fat.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Protein in grams', num: outcome.protein },
      { label: 'Carbs in grams', num: outcome.carbs },
      { label: 'Fat in grams', num: outcome.fat },
      { label: 'Sugar in grams', num: outcome.sugar },
      { label: 'Salt in grams', num: outcome.salt }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcNutrition: calcNutrition, resultText: resultText, chartRows: chartRows, parseNonNeg: parseNonNeg };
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
      row.setAttribute('class', 'nl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'nl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'nl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="nutrition-label-maker"]');
    if (!root) { return; }
    var proteinInput = root.querySelector('#nl-protein');
    var carbsInput = root.querySelector('#nl-carbs');
    var fatInput = root.querySelector('#nl-fat');
    var sugarInput = root.querySelector('#nl-sugar');
    var saltInput = root.querySelector('#nl-salt');
    var result = root.querySelector('#nl-result');
    var error = root.querySelector('#nl-error');
    var status = root.querySelector('#nl-status');
    var chart = root.querySelector('#nl-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcNutrition(proteinInput.value, carbsInput.value, fatInput.value, sugarInput.value, saltInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Nutrition label made.';
    }

    function clearAll() {
      proteinInput.value = '';
      carbsInput.value = '';
      fatInput.value = '';
      sugarInput.value = '';
      saltInput.value = '';
      proteinInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#nl-calc').addEventListener('click', calcNow);
    root.querySelector('#nl-clear').addEventListener('click', clearAll);
    root.querySelector('#nl-example').addEventListener('click', function () {
      proteinInput.value = '10';
      carbsInput.value = '20';
      fatInput.value = '5';
      sugarInput.value = '8';
      saltInput.value = '0.5';
      calcNow();
    });
    root.querySelector('#nl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#nl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'nutrition-label-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
