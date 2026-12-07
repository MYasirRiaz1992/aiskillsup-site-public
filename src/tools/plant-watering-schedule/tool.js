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

  function parseDate(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Pick a date.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Pick a date.');
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) {
      throw new Error(label + ' must be a date like 2026-12-07.');
    }
    var d = new Date(text + 'T00:00:00Z');
    if (isNaN(d.getTime())) {
      throw new Error(label + ' is not a real date. Pick a real date.');
    }
    return text;
  }

  function addDays(dateText, days) {
    var d = new Date(dateText + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function calcSchedule(plantText, startText, intervalText, countText) {
    var plant = requireText(plantText, 'Plant name');
    var start = parseDate(startText, 'Start date');
    var interval = parseNum(intervalText, 'Watering interval in days');
    var count = parseNum(countText, 'Number of waterings to show');
    if (count > 30) {
      throw new Error('Show at most 30 waterings.');
    }
    var dates = [];
    var i;
    for (i = 1; i <= count; i++) {
      dates.push(addDays(start, interval * i));
    }
    return { plant: plant, start: start, interval: interval, count: count, dates: dates, nextDate: dates[0] };
  }

  function resultText(outcome) {
    var lines = [];
    var i;
    lines.push('Plant watering schedule for ' + outcome.plant + ' (each date is the start date plus the interval, again and again)');
    lines.push('Plant: ' + outcome.plant);
    lines.push('Start date: ' + outcome.start);
    lines.push('Watering interval: ' + outcome.interval + ' days');
    lines.push('Next watering: ' + outcome.nextDate);
    for (i = 0; i < outcome.dates.length; i++) {
      lines.push('Watering ' + (i + 1) + ': ' + outcome.dates[i]);
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Interval in days', num: outcome.interval },
      { label: 'Waterings shown', num: outcome.count },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcSchedule: calcSchedule, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'pw-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pw-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pw-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="plant-watering-schedule"]');
    if (!root) { return; }
    var plantInput = root.querySelector('#pw-plant');
    var startInput = root.querySelector('#pw-start');
    var intervalInput = root.querySelector('#pw-interval');
    var countInput = root.querySelector('#pw-count');
    var result = root.querySelector('#pw-result');
    var error = root.querySelector('#pw-error');
    var status = root.querySelector('#pw-status');
    var chart = root.querySelector('#pw-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcSchedule(plantInput.value, startInput.value, intervalInput.value, countInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Watering schedule worked out.';
    }

    function clearAll() {
      plantInput.value = '';
      startInput.value = '';
      intervalInput.value = '';
      countInput.value = '';
      plantInput.focus();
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

    root.querySelector('#pw-calc').addEventListener('click', calcNow);
    root.querySelector('#pw-clear').addEventListener('click', clearAll);
    root.querySelector('#pw-example').addEventListener('click', function () {
      plantInput.value = 'Tomato';
      startInput.value = '2026-12-07';
      intervalInput.value = '3';
      countInput.value = '3';
      calcNow();
    });
    root.querySelector('#pw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'plant-watering-schedule-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
