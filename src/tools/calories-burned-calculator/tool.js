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

  function calcCaloriesBurned(weightText, metText, minutesText) {
    var weight = parseNum(weightText, 'Weight in kg');
    var met = parseNum(metText, 'MET');
    var minutes = parseNum(minutesText, 'Time in minutes');
    var calories = met * weight * minutes / 60;
    return { weight: weight, met: met, minutes: minutes, calories: calories };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Calories burned');
    lines.push('Weight: ' + outcome.weight + ' kg');
    lines.push('Activity: ' + outcome.met + ' MET');
    lines.push('Time: ' + outcome.minutes + ' minutes');
    lines.push('Calories burned: ' + outcome.calories.toFixed(1) + ' calories');
    lines.push('MET values are averages and real calories burned vary.');
    lines.push('This is an estimate for general information only and is not medical advice.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Calories burned', num: Math.round(outcome.calories * 10) / 10 },
      { label: 'Time in minutes', num: outcome.minutes }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCaloriesBurned: calcCaloriesBurned, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'cb-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cb-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cb-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="calories-burned-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#cb-weight');
    var activityInput = root.querySelector('#cb-activity');
    var minutesInput = root.querySelector('#cb-minutes');
    var result = root.querySelector('#cb-result');
    var error = root.querySelector('#cb-error');
    var status = root.querySelector('#cb-status');
    var chart = root.querySelector('#cb-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCaloriesBurned(weightInput.value, activityInput.value, minutesInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Calories burned calculated.';
    }

    function clearAll() {
      weightInput.value = '';
      activityInput.value = '8';
      minutesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      weightInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' || (event.ctrlKey && event.key === 'Enter')) { calcNow(); }
    });

    root.querySelector('#cb-calc').addEventListener('click', calcNow);
    root.querySelector('#cb-clear').addEventListener('click', clearAll);
    root.querySelector('#cb-example').addEventListener('click', function () {
      weightInput.value = '70';
      activityInput.value = '8';
      minutesInput.value = '30';
      calcNow();
    });
    root.querySelector('#cb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'calories-burned-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
