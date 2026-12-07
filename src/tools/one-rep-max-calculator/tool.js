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

  function calcOneRepMax(weightText, repsText) {
    var weight = parseNum(weightText, 'Weight lifted in kg');
    var reps = parseNum(repsText, 'Reps done');
    if (reps > 30) {
      throw new Error('Reps done must be 30 or less. The Epley formula is not made for more than 30 reps.');
    }
    if (Math.floor(reps) !== reps) {
      throw new Error('Reps done must be a whole number. Type a whole number of reps.');
    }
    var oneRepMax = weight * (1 + reps / 30);
    return { weight: weight, reps: reps, oneRepMax: oneRepMax };
  }

  function weightForReps(oneRepMax, reps) {
    return oneRepMax / (1 + reps / 30);
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('One rep max (Epley formula)');
    lines.push('Weight lifted: ' + outcome.weight + ' kg');
    lines.push('Reps done: ' + outcome.reps);
    lines.push('One rep max: ' + outcome.oneRepMax.toFixed(2) + ' kg');
    lines.push('Estimated 3 rep max: ' + weightForReps(outcome.oneRepMax, 3).toFixed(2) + ' kg');
    lines.push('Estimated 5 rep max: ' + weightForReps(outcome.oneRepMax, 5).toFixed(2) + ' kg');
    lines.push('Estimated 10 rep max: ' + weightForReps(outcome.oneRepMax, 10).toFixed(2) + ' kg');
    lines.push('This is an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: '1 rep max in kg', num: Math.round(outcome.oneRepMax * 100) / 100 },
      { label: '3 rep max in kg', num: Math.round(weightForReps(outcome.oneRepMax, 3) * 100) / 100 },
      { label: '5 rep max in kg', num: Math.round(weightForReps(outcome.oneRepMax, 5) * 100) / 100 },
      { label: '8 rep max in kg', num: Math.round(weightForReps(outcome.oneRepMax, 8) * 100) / 100 },
      { label: '10 rep max in kg', num: Math.round(weightForReps(outcome.oneRepMax, 10) * 100) / 100 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcOneRepMax: calcOneRepMax, resultText: resultText, chartRows: chartRows, parseNum: parseNum, weightForReps: weightForReps };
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
      row.setAttribute('class', 'orm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'orm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'orm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="one-rep-max-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#orm-weight');
    var repsInput = root.querySelector('#orm-reps');
    var result = root.querySelector('#orm-result');
    var error = root.querySelector('#orm-error');
    var status = root.querySelector('#orm-status');
    var chart = root.querySelector('#orm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcOneRepMax(weightInput.value, repsInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'One rep max calculated.';
    }

    function clearAll() {
      weightInput.value = '';
      repsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      weightInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' || (event.ctrlKey && event.key === 'Enter')) {
        var tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'select') { calcNow(); }
      }
    });

    root.querySelector('#orm-calc').addEventListener('click', calcNow);
    root.querySelector('#orm-clear').addEventListener('click', clearAll);
    root.querySelector('#orm-example').addEventListener('click', function () {
      weightInput.value = '100';
      repsInput.value = '5';
      calcNow();
    });
    root.querySelector('#orm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#orm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'one-rep-max-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
