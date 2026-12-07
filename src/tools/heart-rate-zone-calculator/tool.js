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

  function calcHeartRateZones(ageText) {
    var age = parseNum(ageText, 'Age in years');
    if (Math.floor(age) !== age) {
      throw new Error('Age in years must be a whole number. Type a whole number of years.');
    }
    if (age > 120) {
      throw new Error('Age in years must be 120 or less. Type a real age.');
    }
    var maxRate = 220 - age;
    var zone1Top = Math.round(maxRate * 0.5);
    var zone2Low = Math.round(maxRate * 0.5);
    var zone2Top = Math.round(maxRate * 0.7);
    var zone3Low = Math.round(maxRate * 0.7);
    var zone3Top = Math.round(maxRate * 0.8);
    var zone4Low = Math.round(maxRate * 0.8);
    var zone4Top = Math.round(maxRate * 0.9);
    var zone5Low = Math.round(maxRate * 0.9);
    var zone5Top = maxRate;
    return {
      age: age,
      maxRate: maxRate,
      zone1Top: zone1Top,
      zone2Low: zone2Low,
      zone2Top: zone2Top,
      zone3Low: zone3Low,
      zone3Top: zone3Top,
      zone4Low: zone4Low,
      zone4Top: zone4Top,
      zone5Low: zone5Low,
      zone5Top: zone5Top
    };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Heart rate zones (max heart rate is 220 minus age)');
    lines.push('Age: ' + outcome.age + ' years');
    lines.push('Max heart rate: ' + outcome.maxRate + ' bpm');
    lines.push('Zone 1, below 50 percent: under ' + outcome.zone1Top + ' bpm');
    lines.push('Zone 2, 50 to 70 percent: ' + outcome.zone2Low + ' to ' + outcome.zone2Top + ' bpm');
    lines.push('Zone 3, 70 to 80 percent: ' + outcome.zone3Low + ' to ' + outcome.zone3Top + ' bpm');
    lines.push('Zone 4, 80 to 90 percent: ' + outcome.zone4Low + ' to ' + outcome.zone4Top + ' bpm');
    lines.push('Zone 5, 90 to 100 percent: ' + outcome.zone5Low + ' to ' + outcome.zone5Top + ' bpm');
    lines.push('This is an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Zone 1 top in bpm', num: outcome.zone1Top },
      { label: 'Zone 2 top in bpm', num: outcome.zone2Top },
      { label: 'Zone 3 top in bpm', num: outcome.zone3Top },
      { label: 'Zone 4 top in bpm', num: outcome.zone4Top },
      { label: 'Zone 5 top in bpm', num: outcome.zone5Top }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcHeartRateZones: calcHeartRateZones, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'hrz-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'hrz-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'hrz-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="heart-rate-zone-calculator"]');
    if (!root) { return; }
    var ageInput = root.querySelector('#hrz-age');
    var result = root.querySelector('#hrz-result');
    var error = root.querySelector('#hrz-error');
    var status = root.querySelector('#hrz-status');
    var chart = root.querySelector('#hrz-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcHeartRateZones(ageInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Heart rate zones calculated.';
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

    root.querySelector('#hrz-calc').addEventListener('click', calcNow);
    root.querySelector('#hrz-clear').addEventListener('click', clearAll);
    root.querySelector('#hrz-example').addEventListener('click', function () {
      ageInput.value = '30';
      calcNow();
    });
    root.querySelector('#hrz-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#hrz-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'heart-rate-zone-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
