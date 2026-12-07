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
    if (num < 0) {
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function parsePositive(raw, label) {
    var num = parseNum(raw, label);
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function parsePercent(raw, label) {
    var num = parseNum(raw, label);
    if (num > 100) {
      throw new Error(label + ' must be 100 or below. Type a number from 0 to 100.');
    }
    return num;
  }

  function calcMacros(caloriesText, proteinPctText, carbsPctText, fatPctText) {
    var calories = parsePositive(caloriesText, 'Total calories per day');
    var proteinPct = parsePercent(proteinPctText, 'Protein percent');
    var carbsPct = parsePercent(carbsPctText, 'Carbs percent');
    var fatPct = parsePercent(fatPctText, 'Fat percent');
    var totalPct = proteinPct + carbsPct + fatPct;
    if (totalPct !== 100) {
      throw new Error('The three percents must add up to 100. They add up to ' + totalPct + ' now.');
    }
    var proteinGrams = calories * proteinPct / 100 / 4;
    var carbsGrams = calories * carbsPct / 100 / 4;
    var fatGrams = calories * fatPct / 100 / 9;
    return { calories: calories, proteinPct: proteinPct, carbsPct: carbsPct, fatPct: fatPct, proteinGrams: proteinGrams, carbsGrams: carbsGrams, fatGrams: fatGrams };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Daily macros');
    lines.push('Total calories: ' + outcome.calories + ' per day');
    lines.push('Protein: ' + outcome.proteinPct + ' percent = ' + outcome.proteinGrams.toFixed(1) + ' g');
    lines.push('Carbs: ' + outcome.carbsPct + ' percent = ' + outcome.carbsGrams.toFixed(1) + ' g');
    lines.push('Fat: ' + outcome.fatPct + ' percent = ' + outcome.fatGrams.toFixed(1) + ' g');
    lines.push('Protein and carbs give 4 calories per gram. Fat gives 9 calories per gram.');
    lines.push('This is an estimate for general information only and is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Protein in grams', num: outcome.proteinGrams },
      { label: 'Carbs in grams', num: outcome.carbsGrams },
      { label: 'Fat in grams', num: outcome.fatGrams }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcMacros: calcMacros, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'mc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num.toFixed(1);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mc-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num.toFixed(1));
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="macro-calculator"]');
    if (!root) { return; }
    var caloriesInput = root.querySelector('#mc-calories');
    var proteinInput = root.querySelector('#mc-protein');
    var carbsInput = root.querySelector('#mc-carbs');
    var fatInput = root.querySelector('#mc-fat');
    var result = root.querySelector('#mc-result');
    var error = root.querySelector('#mc-error');
    var status = root.querySelector('#mc-status');
    var chart = root.querySelector('#mc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcMacros(caloriesInput.value, proteinInput.value, carbsInput.value, fatInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Macros calculated.';
    }

    function clearAll() {
      caloriesInput.value = '';
      proteinInput.value = '';
      carbsInput.value = '';
      fatInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      caloriesInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.target.tagName === 'INPUT' || event.target.tagName === 'SELECT')) { calcNow(); }
    });

    root.querySelector('#mc-calc').addEventListener('click', calcNow);
    root.querySelector('#mc-clear').addEventListener('click', clearAll);
    root.querySelector('#mc-example').addEventListener('click', function () {
      caloriesInput.value = '2000';
      proteinInput.value = '30';
      carbsInput.value = '40';
      fatInput.value = '30';
      calcNow();
    });
    root.querySelector('#mc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'macro-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
