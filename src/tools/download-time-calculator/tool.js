(function () {
  'use strict';

  function roundNum(n) {
    return Math.round(n * 100) / 100;
  }

  function formatDuration(totalSeconds) {
    var seconds = roundNum(totalSeconds);
    if (seconds < 60) {
      return seconds + (seconds === 1 ? ' second' : ' seconds');
    }
    var mins = Math.floor(seconds / 60);
    var rest = roundNum(seconds - mins * 60);
    var minWord = mins === 1 ? ' minute' : ' minutes';
    if (rest === 0) {
      return mins + minWord;
    }
    return mins + minWord + ' ' + rest + (rest === 1 ? ' second' : ' seconds');
  }

  function calcDownloadTime(sizeMB, speedMbps) {
    var size = Number(sizeMB);
    var speed = Number(speedMbps);
    if (!isFinite(size) || !isFinite(speed)) {
      throw new Error('Type a number for file size and speed.');
    }
    if (size <= 0) {
      throw new Error('File size must be more than 0 MB.');
    }
    if (speed <= 0) {
      throw new Error('Speed must be more than 0 Mbps.');
    }
    var seconds = size * 8 / speed;
    return { sizeMB: size, speedMbps: speed, seconds: roundNum(seconds) };
  }

  function downloadTimeText(sizeMB, speedMbps) {
    var out = calcDownloadTime(sizeMB, speedMbps);
    return 'A ' + out.sizeMB + ' MB file at ' + out.speedMbps + ' Mbps takes ' + formatDuration(out.seconds) + ' (' + out.seconds + ' seconds).';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcDownloadTime: calcDownloadTime, downloadTimeText: downloadTimeText, formatDuration: formatDuration, roundNum: roundNum };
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
      { label: 'File size (MB)', num: out.sizeMB, max: 1000 },
      { label: 'Speed (Mbps)', num: out.speedMbps, max: 1000 },
      { label: 'Time (seconds)', num: out.seconds, max: 3600 }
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
      row.setAttribute('class', 'dt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'dt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'dt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="download-time-calculator"]');
    if (!root) { return; }
    var size = root.querySelector('#dt-size');
    var speed = root.querySelector('#dt-speed');
    var result = root.querySelector('#dt-result');
    var error = root.querySelector('#dt-error');
    var status = root.querySelector('#dt-status');
    var chart = root.querySelector('#dt-chart');
    if (!size || !speed || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcDownloadTime(size.value, speed.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = downloadTimeText(size.value, speed.value);
      renderChart(chart, out);
      status.textContent = 'Done. See the result and the chart.';
    }

    function clearAll() {
      size.value = '';
      speed.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      size.focus();
    }

    size.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    speed.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dt-calc').addEventListener('click', calcNow);
    root.querySelector('#dt-clear').addEventListener('click', clearAll);
    root.querySelector('#dt-example').addEventListener('click', function () {
      size.value = '100';
      speed.value = '10';
      calcNow();
    });
    root.querySelector('#dt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'download-time-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
