(function () {
  'use strict';

  function readAmount(raw, label) {
    var clean = String(raw === undefined || raw === null ? '' : raw).trim();
    if (clean === '') { throw new Error('Type the ' + label + ' first.'); }
    var num = Number(clean);
    if (!isFinite(num) || num <= 0) { throw new Error('Type a valid number greater than 0 for the ' + label + '.'); }
    return num;
  }

  function calcFlight(distanceRaw, speedRaw) {
    var distance = readAmount(distanceRaw, 'distance in kilometres');
    var speed = readAmount(speedRaw, 'speed in kilometres per hour');
    var hours = distance / speed;
    var totalMinutes = Math.round(hours * 60);
    var wholeHours = Math.floor(totalMinutes / 60);
    var minutes = totalMinutes % 60;
    var text;
    if (wholeHours === 0) { text = minutes + ' minutes'; }
    else if (minutes === 0) { text = wholeHours + (wholeHours === 1 ? ' hour' : ' hours'); }
    else { text = wholeHours + (wholeHours === 1 ? ' hour ' : ' hours ') + minutes + ' minutes'; }
    return { distance: distance, speed: speed, hours: Math.round(hours * 100) / 100, totalMinutes: totalMinutes, wholeHours: wholeHours, minutes: minutes, timeText: text };
  }

  function flightText(distanceRaw, speedRaw) {
    var outcome = calcFlight(distanceRaw, speedRaw);
    var lines = [];
    lines.push('Distance: ' + outcome.distance + ' km. Speed: ' + outcome.speed + ' km per hour.');
    lines.push('Flight time: ' + outcome.hours + ' hours, which is ' + outcome.timeText + ' (' + outcome.totalMinutes + ' minutes).');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcFlight: calcFlight, flightText: flightText };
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
    var rows = [
      { label: 'Distance km', num: outcome.distance, max: 10000 },
      { label: 'Speed km per hour', num: outcome.speed, max: 1000 },
      { label: 'Time hours', num: outcome.hours, max: 10 }
    ];
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'ftc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ftc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ftc-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="flight-time-calculator"]');
    if (!root) { return; }
    var distance = root.querySelector('#ftc-distance');
    var speed = root.querySelector('#ftc-speed');
    var result = root.querySelector('#ftc-result');
    var error = root.querySelector('#ftc-error');
    var status = root.querySelector('#ftc-status');
    var chart = root.querySelector('#ftc-chart');
    if (!distance || !speed || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcFlight(distance.value, speed.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = flightText(distance.value, speed.value);
      renderChart(chart, outcome);
      status.textContent = 'Flight time: ' + outcome.timeText + '.';
    }

    function clearAll() {
      distance.value = '';
      speed.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      distance.focus();
    }

    distance.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    speed.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ftc-calc').addEventListener('click', calcNow);
    root.querySelector('#ftc-clear').addEventListener('click', clearAll);
    root.querySelector('#ftc-example').addEventListener('click', function () {
      distance.value = '1000';
      speed.value = '800';
      calcNow();
    });
    root.querySelector('#ftc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ftc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'flight-time-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
