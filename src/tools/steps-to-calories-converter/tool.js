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

  function calcStepsCalories(stepsText, perStepText) {
    var steps = parseNum(stepsText, 'Steps');
    var perStep = parseNum(perStepText, 'Calories per step');
    var calories = steps * perStep;
    return { steps: steps, perStep: perStep, calories: calories };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Steps to calories');
    lines.push('Steps: ' + outcome.steps);
    lines.push('Calories per step: ' + outcome.perStep);
    lines.push('Calories burned: ' + outcome.calories.toFixed(1) + ' calories');
    lines.push('This is a rough average and real calories burned depend on weight and speed.');
    lines.push('This is an estimate for general information only and is not medical advice.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Calories burned', num: Math.round(outcome.calories * 10) / 10 },
      { label: 'Steps in thousands', num: Math.round(outcome.steps / 100) / 10 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcStepsCalories: calcStepsCalories, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'sc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="steps-to-calories-converter"]');
    if (!root) { return; }
    var stepsInput = root.querySelector('#sc-steps');
    var perStepInput = root.querySelector('#sc-per-step');
    var result = root.querySelector('#sc-result');
    var error = root.querySelector('#sc-error');
    var status = root.querySelector('#sc-status');
    var chart = root.querySelector('#sc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcStepsCalories(stepsInput.value, perStepInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Steps converted to calories.';
    }

    function clearAll() {
      stepsInput.value = '';
      perStepInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      stepsInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' || (event.ctrlKey && event.key === 'Enter')) { calcNow(); }
    });

    root.querySelector('#sc-calc').addEventListener('click', calcNow);
    root.querySelector('#sc-clear').addEventListener('click', clearAll);
    root.querySelector('#sc-example').addEventListener('click', function () {
      stepsInput.value = '10000';
      perStepInput.value = '0.04';
      calcNow();
    });
    root.querySelector('#sc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'steps-to-calories-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
