(function () {
  'use strict';

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function readNum(text, label) {
    var s = String(text || '').trim();
    if (s === '') {
      throw new Error(label + ' is missing. Type a number first.');
    }
    var n = Number(s);
    if (!isFinite(n)) {
      throw new Error(label + ' must be a number.');
    }
    return n;
  }

  function planRoadTrip(distance, speed, stops, stopMinutes) {
    var dist = Number(distance);
    var spd = Number(speed);
    var stopCount = Number(stops);
    var stopLen = Number(stopMinutes);
    if (!isFinite(dist) || !isFinite(spd) || !isFinite(stopCount) || !isFinite(stopLen)) {
      throw new Error('Enter numbers for distance, speed, stops and stop length.');
    }
    if (dist <= 0) {
      throw new Error('Distance must be more than 0.');
    }
    if (spd <= 0) {
      throw new Error('Speed must be more than 0.');
    }
    if (stopCount < 0 || Math.floor(stopCount) !== stopCount) {
      throw new Error('Stops must be a whole number of 0 or more.');
    }
    if (stopLen < 0) {
      throw new Error('Stop length must be 0 or more.');
    }
    var drivingHours = round2(dist / spd);
    var stopHours = round2(stopCount * stopLen / 60);
    var totalHours = round2(drivingHours + stopHours);
    return { drivingHours: drivingHours, stopHours: stopHours, totalHours: totalHours };
  }

  function planText(distance, speed, stops, stopMinutes) {
    var outcome = planRoadTrip(distance, speed, stops, stopMinutes);
    var lines = [];
    lines.push('Driving time: ' + outcome.drivingHours + ' hours.');
    lines.push('Stop time: ' + outcome.stopHours + ' hours.');
    lines.push('Total travel time: ' + outcome.totalHours + ' hours.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { planRoadTrip: planRoadTrip, planText: planText };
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
      { label: 'Driving hours', num: outcome.drivingHours },
      { label: 'Stop hours', num: outcome.stopHours }
    ];
    var maxNum = Math.max(rows[0].num, rows[1].num, 1);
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
      row.setAttribute('class', 'rtp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' hours';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rtp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rtp-chart-bar');
      pct = Math.round(rows[i].num / maxNum * 100);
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
    var root = document.querySelector('[data-tool-shell="road-trip-planner"]');
    if (!root) { return; }
    var distance = root.querySelector('#rtp-distance');
    var speed = root.querySelector('#rtp-speed');
    var stops = root.querySelector('#rtp-stops');
    var stopLength = root.querySelector('#rtp-stop-length');
    var result = root.querySelector('#rtp-result');
    var error = root.querySelector('#rtp-error');
    var status = root.querySelector('#rtp-status');
    var chart = root.querySelector('#rtp-chart');
    if (!distance || !speed || !stops || !stopLength || !result || !error || !status || !chart) { return; }

    function planNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        var dist = readNum(distance.value, 'Distance');
        var spd = readNum(speed.value, 'Speed');
        var stopCount = readNum(stops.value, 'Stops');
        var stopLen = readNum(stopLength.value, 'Stop length');
        outcome = planRoadTrip(dist, spd, stopCount, stopLen);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = planText(distance.value, speed.value, stops.value, stopLength.value);
      renderChart(chart, outcome);
      status.textContent = 'Trip planned.';
    }

    function clearAll() {
      distance.value = '';
      speed.value = '';
      stops.value = '';
      stopLength.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      distance.focus();
    }

    distance.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rtp-plan').addEventListener('click', planNow);
    root.querySelector('#rtp-clear').addEventListener('click', clearAll);
    root.querySelector('#rtp-example').addEventListener('click', function () {
      distance.value = '600';
      speed.value = '100';
      stops.value = '2';
      stopLength.value = '30';
      planNow();
    });
    root.querySelector('#rtp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rtp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'road-trip-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
