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

  function parseNumZero(raw, label) {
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

  function parseAnyNum(raw, label) {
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
    return num;
  }

  function requireText(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type something.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type something.');
    }
    return text;
  }

  function splitList(raw, label) {
    var text = requireText(raw, label);
    var parts = text.split(',');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item !== '') { out.push(item); }
    }
    if (out.length === 0) { throw new Error(label + ' is empty. Type at least one item.'); }
    return out;
  }

  function parseOptional(raw, label) {
    if (raw === undefined || raw === null) {
      return null;
    }
    var text = String(raw).trim();
    if (text === '') {
      return null;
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

  function calcNoise(levelText, hoursText) {
    var level = parseNum(levelText, 'Noise level in dB');
    var hours = parseNum(hoursText, 'Exposure time in hours');
    var allowed = 8 / Math.pow(2, (level - 90) / 5);
    var dose = 100 * hours / allowed;
    var twa = 16.61 * Math.log(dose / 100) / Math.LN10 + 90;
    return { level: level, hours: hours, allowed: allowed, dose: dose, twa: twa };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Noise exposure calculator results (dose equals exposure time divided by allowed time, times 100)');
    lines.push('Noise level: ' + outcome.level.toFixed(2) + ' dB');
    lines.push('Exposure time: ' + outcome.hours.toFixed(2) + ' hours');
    lines.push('Allowed time at this level: ' + outcome.allowed.toFixed(2) + ' hours');
    lines.push('Noise dose: ' + outcome.dose.toFixed(2) + ' percent');
    lines.push('Time weighted average: ' + outcome.twa.toFixed(2) + ' dB');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Noise dose in percent', num: Math.round(outcome.dose * 100) / 100 },
      { label: 'Time weighted average in dB', num: Math.round(outcome.twa * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcNoise: calcNoise, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'ne-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ne-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ne-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="noise-exposure-calculator"]');
    if (!root) { return; }
    var levelInput = root.querySelector('#ne-level');
    var hoursInput = root.querySelector('#ne-hours');
    var result = root.querySelector('#ne-result');
    var error = root.querySelector('#ne-error');
    var status = root.querySelector('#ne-status');
    var chart = root.querySelector('#ne-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcNoise(levelInput.value, hoursInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Noise exposure worked out.';
    }

    function clearAll() {
      levelInput.value = '';
      hoursInput.value = '';
      levelInput.focus();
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

    root.querySelector('#ne-calc').addEventListener('click', calcNow);
    root.querySelector('#ne-clear').addEventListener('click', clearAll);
    root.querySelector('#ne-example').addEventListener('click', function () {
      levelInput.value = '85';
      hoursInput.value = '8';
      calcNow();
    });
    root.querySelector('#ne-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ne-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'noise-exposure-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
