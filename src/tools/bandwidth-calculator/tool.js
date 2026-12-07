(function () {
  'use strict';

  function roundNum(n) {
    return Math.round(n * 100) / 100;
  }

  function calcBandwidth(speedMbps, timeSeconds) {
    var speed = Number(speedMbps);
    var time = Number(timeSeconds);
    if (!isFinite(speed) || !isFinite(time)) {
      throw new Error('Type a number for speed and time.');
    }
    if (speed <= 0) {
      throw new Error('Speed must be more than 0 Mbps.');
    }
    if (time <= 0) {
      throw new Error('Time must be more than 0 seconds.');
    }
    var totalMegabits = speed * time;
    var dataMB = totalMegabits / 8;
    return { speedMbps: speed, timeSeconds: time, totalMegabits: roundNum(totalMegabits), dataMB: roundNum(dataMB), dataGB: roundNum(dataMB / 1024) };
  }

  function bandwidthText(speedMbps, timeSeconds) {
    var out = calcBandwidth(speedMbps, timeSeconds);
    return out.speedMbps + ' Mbps for ' + out.timeSeconds + ' seconds moves ' + out.dataMB + ' MB (' + out.dataGB + ' GB). Total data: ' + out.totalMegabits + ' megabits.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBandwidth: calcBandwidth, bandwidthText: bandwidthText, roundNum: roundNum };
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

  function renderChart(chartEl, out) {
    var rows = [
      { label: 'Data moved (MB)', num: out.dataMB, max: 1000 },
      { label: 'Speed (Mbps)', num: out.speedMbps, max: 1000 },
      { label: 'Time (seconds)', num: out.timeSeconds, max: 3600 }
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
      row.setAttribute('class', 'bc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="bandwidth-calculator"]');
    if (!root) { return; }
    var speed = root.querySelector('#bc-speed');
    var time = root.querySelector('#bc-time');
    var result = root.querySelector('#bc-result');
    var error = root.querySelector('#bc-error');
    var status = root.querySelector('#bc-status');
    var chart = root.querySelector('#bc-chart');
    if (!speed || !time || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcBandwidth(speed.value, time.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = bandwidthText(speed.value, time.value);
      renderChart(chart, out);
      status.textContent = 'Done. See the result and the chart.';
    }

    function clearAll() {
      speed.value = '';
      time.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      speed.focus();
    }

    speed.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    time.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bc-calc').addEventListener('click', calcNow);
    root.querySelector('#bc-clear').addEventListener('click', clearAll);
    root.querySelector('#bc-example').addEventListener('click', function () {
      speed.value = '100';
      time.value = '60';
      calcNow();
    });
    root.querySelector('#bc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bandwidth-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
