(function () {
  'use strict';

  var BOY_MEDIAN = [3.3, 4.5, 5.6, 6.4, 7.0, 7.5, 7.9, 8.3, 8.6, 8.9, 9.2, 9.4, 9.6];
  var GIRL_MEDIAN = [3.2, 4.2, 5.1, 5.8, 6.4, 6.9, 7.3, 7.6, 7.9, 8.2, 8.5, 8.7, 8.9];
  var POINTS = [
    [0.70, 1], [0.85, 3], [0.93, 10], [0.97, 25], [1.00, 50], [1.03, 65], [1.07, 75], [1.15, 90], [1.30, 97]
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

  function parseAge(raw) {
    if (raw === undefined || raw === null) {
      throw new Error('Age in months is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error('Age in months is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error('Age in months is not a number. Type a number.');
    }
    if (num < 0 || num > 12 || num % 1 !== 0) {
      throw new Error('Age in months must be a whole number from 0 to 12.');
    }
    return num;
  }

  function percentileFromRatio(ratio) {
    var i;
    if (ratio <= POINTS[0][0]) { return 1; }
    if (ratio >= POINTS[POINTS.length - 1][0]) { return 97; }
    for (i = 0; i < POINTS.length - 1; i++) {
      if (ratio >= POINTS[i][0] && ratio <= POINTS[i + 1][0]) {
        var span = POINTS[i + 1][0] - POINTS[i][0];
        var frac = (ratio - POINTS[i][0]) / span;
        return POINTS[i][1] + frac * (POINTS[i + 1][1] - POINTS[i][1]);
      }
    }
    return 50;
  }

  function bandLabel(ratio) {
    if (ratio < 0.85) { return 'below the 3rd percentile'; }
    if (ratio < 0.93) { return '3rd to 10th percentile'; }
    if (ratio < 0.97) { return '10th to 25th percentile'; }
    if (ratio <= 1.03) { return 'around the 50th percentile'; }
    if (ratio <= 1.07) { return '50th to 75th percentile'; }
    if (ratio <= 1.15) { return '75th to 90th percentile'; }
    return 'above the 90th percentile';
  }

  function calcBabyGrowth(ageText, weightText, sexText) {
    var age = parseAge(ageText);
    var weight = parseNum(weightText, 'Weight in kg');
    if (sexText === undefined || sexText === null || String(sexText).trim() === '') {
      throw new Error('Baby sex is empty. Pick boy or girl.');
    }
    var sex = String(sexText).trim().toLowerCase();
    var median;
    if (sex === 'boy') {
      median = BOY_MEDIAN[age];
    } else if (sex === 'girl') {
      median = GIRL_MEDIAN[age];
    } else {
      throw new Error('Unknown sex. Pick boy or girl.');
    }
    var ratio = weight / median;
    var percentile = percentileFromRatio(ratio);
    return { ageMonths: age, weight: weight, sex: sex, median: median, ratio: ratio, percentile: percentile, band: bandLabel(ratio) };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Baby growth percentile (simplified WHO weight for age table)');
    lines.push('Age: ' + outcome.ageMonths + ' months');
    lines.push('Weight: ' + outcome.weight + ' kg');
    lines.push('Baby sex: ' + outcome.sex);
    lines.push('Median weight for this age and sex: ' + outcome.median + ' kg');
    lines.push('Estimated percentile: about the ' + Math.round(outcome.percentile) + 'th percentile (' + outcome.band + ')');
    lines.push('This uses a simplified table and is not the full WHO chart. Growth should be checked with a doctor, who looks at the trend over time, not one single weight.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Baby weight in kg', num: outcome.weight },
      { label: 'Median weight in kg', num: outcome.median }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBabyGrowth: calcBabyGrowth, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseAge: parseAge, percentileFromRatio: percentileFromRatio };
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
      row.setAttribute('class', 'bg-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bg-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="baby-growth-percentile-calculator"]');
    if (!root) { return; }
    var ageInput = root.querySelector('#bg-age');
    var weightInput = root.querySelector('#bg-weight');
    var sexInput = root.querySelector('#bg-sex');
    var result = root.querySelector('#bg-result');
    var error = root.querySelector('#bg-error');
    var status = root.querySelector('#bg-status');
    var chart = root.querySelector('#bg-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBabyGrowth(ageInput.value, weightInput.value, sexInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Percentile calculated.';
    }

    function clearAll() {
      ageInput.value = '';
      weightInput.value = '';
      sexInput.value = 'boy';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      ageInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bg-calc').addEventListener('click', calcNow);
    root.querySelector('#bg-clear').addEventListener('click', clearAll);
    root.querySelector('#bg-example').addEventListener('click', function () {
      ageInput.value = '6';
      weightInput.value = '8';
      sexInput.value = 'boy';
      calcNow();
    });
    root.querySelector('#bg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'baby-growth-percentile-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
