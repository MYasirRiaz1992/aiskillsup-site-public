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

  function calcMaxHeartRate(ageText) {
    var age = parseNum(ageText, 'Age in years');
    if (Math.floor(age) !== age) {
      throw new Error('Age in years must be a whole number. Type a whole number of years.');
    }
    if (age > 120) {
      throw new Error('Age in years must be 120 or less. Type a real age.');
    }
    var maxRate = 220 - age;
    return { age: age, maxRate: maxRate };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Max heart rate (220 minus age)');
    lines.push('Age: ' + outcome.age + ' years');
    lines.push('Max heart rate: ' + outcome.maxRate + ' bpm');
    lines.push('50 percent of max: ' + Math.round(outcome.maxRate * 0.5) + ' bpm');
    lines.push('70 percent of max: ' + Math.round(outcome.maxRate * 0.7) + ' bpm');
    lines.push('85 percent of max: ' + Math.round(outcome.maxRate * 0.85) + ' bpm');
    lines.push('220 minus age is a rough estimate. Real max heart rate varies from person to person.');
    lines.push('This is an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var ages = [20, 30, 40, 50, 60];
    var rows = [];
    var i;
    for (i = 0; i < ages.length; i++) {
      rows.push({ label: 'Max heart rate at age ' + ages[i] + ' in bpm', num: 220 - ages[i] });
    }
    rows.push({ label: 'Your max heart rate in bpm', num: outcome.maxRate });
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcMaxHeartRate: calcMaxHeartRate, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'mhr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mhr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mhr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="max-heart-rate-calculator"]');
    if (!root) { return; }
    var ageInput = root.querySelector('#mhr-age');
    var result = root.querySelector('#mhr-result');
    var error = root.querySelector('#mhr-error');
    var status = root.querySelector('#mhr-status');
    var chart = root.querySelector('#mhr-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcMaxHeartRate(ageInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Max heart rate calculated.';
    }

    function clearAll() {
      ageInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      ageInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' || (event.ctrlKey && event.key === 'Enter')) {
        var tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'select') { calcNow(); }
      }
    });

    root.querySelector('#mhr-calc').addEventListener('click', calcNow);
    root.querySelector('#mhr-clear').addEventListener('click', clearAll);
    root.querySelector('#mhr-example').addEventListener('click', function () {
      ageInput.value = '30';
      calcNow();
    });
    root.querySelector('#mhr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mhr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'max-heart-rate-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
