(function () {
  'use strict';

  var GRAMS_PER_CUP = {
    flour: 120,
    sugar: 200,
    butter: 227,
    brownSugar: 220,
    cocoaPowder: 100,
    rolledOats: 90,
    rice: 185,
    honey: 340,
    water: 236,
    milk: 245
  };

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

  function calcCupsToGrams(cupsText, ingredientText) {
    var cups = parseNum(cupsText, 'Cups');
    if (ingredientText === undefined || ingredientText === null || String(ingredientText).trim() === '') {
      throw new Error('Ingredient is empty. Pick an ingredient.');
    }
    var ingredient = String(ingredientText).trim();
    if (GRAMS_PER_CUP[ingredient] === undefined) {
      throw new Error('Unknown ingredient. Pick an ingredient from the list.');
    }
    var perCup = GRAMS_PER_CUP[ingredient];
    var grams = cups * perCup;
    return { cups: cups, ingredient: ingredient, perCup: perCup, grams: grams };
  }

  var DISPLAY_NAMES = {
    flour: 'flour',
    sugar: 'sugar',
    butter: 'butter',
    brownSugar: 'brown sugar',
    cocoaPowder: 'cocoa powder',
    rolledOats: 'rolled oats',
    rice: 'rice',
    honey: 'honey',
    water: 'water',
    milk: 'milk'
  };

  function resultText(outcome) {
    var lines = [];
    lines.push('Cups to grams conversion');
    lines.push('Amount: ' + outcome.cups + ' cups of ' + DISPLAY_NAMES[outcome.ingredient]);
    lines.push('Grams per cup: ' + outcome.perCup + ' g');
    lines.push('Weight: ' + outcome.grams.toFixed(2) + ' g');
    lines.push('Grams per cup differ by ingredient because ingredients have different densities.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Weight in grams', num: outcome.grams },
      { label: 'Grams per cup', num: outcome.perCup }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCupsToGrams: calcCupsToGrams, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'cg-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cg-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="cups-to-grams-converter"]');
    if (!root) { return; }
    var cupsInput = root.querySelector('#cg-cups');
    var ingredientInput = root.querySelector('#cg-ingredient');
    var result = root.querySelector('#cg-result');
    var error = root.querySelector('#cg-error');
    var status = root.querySelector('#cg-status');
    var chart = root.querySelector('#cg-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCupsToGrams(cupsInput.value, ingredientInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Conversion calculated.';
    }

    function clearAll() {
      cupsInput.value = '';
      ingredientInput.value = 'flour';
      cupsInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#cg-calc').addEventListener('click', calcNow);
    root.querySelector('#cg-clear').addEventListener('click', clearAll);
    root.querySelector('#cg-example').addEventListener('click', function () {
      cupsInput.value = '2';
      ingredientInput.value = 'flour';
      calcNow();
    });
    root.querySelector('#cg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cups-to-grams-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
