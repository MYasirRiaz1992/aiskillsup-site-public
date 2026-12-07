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

  function calcSpeedDistanceTime(mode, speedText, distanceText, timeText) {
    if (mode === 'speed') {
      var distance = parseNum(distanceText, 'Distance in kilometres');
      var time = parseNum(timeText, 'Time in hours');
      var speed = distance / time;
      return { mode: mode, speed: speed, distance: distance, time: time };
    }
    if (mode === 'distance') {
      var speed2 = parseNum(speedText, 'Speed in kilometres per hour');
      var time2 = parseNum(timeText, 'Time in hours');
      var distance2 = speed2 * time2;
      return { mode: mode, speed: speed2, distance: distance2, time: time2 };
    }
    var distance3 = parseNum(distanceText, 'Distance in kilometres');
    var speed3 = parseNum(speedText, 'Speed in kilometres per hour');
    var time3 = distance3 / speed3;
    return { mode: mode, speed: speed3, distance: distance3, time: time3 };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Speed distance time calculator results');
    lines.push('Speed: ' + outcome.speed.toFixed(2) + ' kilometres per hour');
    lines.push('Distance: ' + outcome.distance.toFixed(2) + ' kilometres');
    lines.push('Time: ' + outcome.time.toFixed(2) + ' hours');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Speed in kilometres per hour', num: Math.round(outcome.speed * 100) / 100 },
      { label: 'Distance in kilometres', num: Math.round(outcome.distance * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcSpeedDistanceTime: calcSpeedDistanceTime, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'vt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="speed-distance-time-calculator"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#vt-mode');
    var speedInput = root.querySelector('#vt-speed');
    var distanceInput = root.querySelector('#vt-distance');
    var timeInput = root.querySelector('#vt-time');
    var result = root.querySelector('#vt-result');
    var error = root.querySelector('#vt-error');
    var status = root.querySelector('#vt-status');
    var chart = root.querySelector('#vt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcSpeedDistanceTime(modeInput.value, speedInput.value, distanceInput.value, timeInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Speed, distance or time worked out.';
    }

    function clearAll() {
      modeInput.value = 'speed';
      speedInput.value = '';
      distanceInput.value = '';
      timeInput.value = '';
      modeInput.focus();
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

    root.querySelector('#vt-calc').addEventListener('click', calcNow);
    root.querySelector('#vt-clear').addEventListener('click', clearAll);
    root.querySelector('#vt-example').addEventListener('click', function () {
      modeInput.value = 'speed';
      speedInput.value = '';
      distanceInput.value = '100';
      timeInput.value = '2';
      calcNow();
    });
    root.querySelector('#vt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'speed-distance-time-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
