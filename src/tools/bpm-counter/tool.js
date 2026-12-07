(function () {
  'use strict';

  function bpmFromInterval(seconds) {
    var secNum = Number(seconds);
    if (isNaN(secNum) || !isFinite(secNum) || secNum <= 0) {
      throw new Error('The gap between beats must be a number above zero.');
    }
    return 60 / secNum;
  }

  function tapIntervals(tapTimesMs) {
    if (!tapTimesMs || tapTimesMs.length < 2) {
      throw new Error('Tap at least twice to work out the tempo.');
    }
    var gaps = [];
    var i;
    var gap;
    for (i = 1; i < tapTimesMs.length; i++) {
      gap = Number(tapTimesMs[i]) - Number(tapTimesMs[i - 1]);
      if (isNaN(gap) || gap <= 0) {
        throw new Error('Tap times must go forward in time.');
      }
      gaps.push(gap);
    }
    return gaps;
  }

  function bpmFromTaps(tapTimesMs) {
    var gaps = tapIntervals(tapTimesMs);
    var total = 0;
    var i;
    for (i = 0; i < gaps.length; i++) {
      total = total + gaps[i];
    }
    var avgGap = total / gaps.length;
    return 60000 / avgGap;
  }

  function bpmText(tapTimesMs) {
    var gaps = tapIntervals(tapTimesMs);
    var bpm = bpmFromTaps(tapTimesMs);
    var total = 0;
    var i;
    for (i = 0; i < gaps.length; i++) {
      total = total + gaps[i];
    }
    var avgGap = total / gaps.length;
    var lines = [];
    lines.push('BPM Counter');
    lines.push('Taps: ' + tapTimesMs.length);
    lines.push('Average gap between taps: ' + (avgGap / 1000).toFixed(3) + ' seconds');
    lines.push('Tempo: ' + bpm.toFixed(1) + ' beats per minute');
    lines.push('Gaps between taps in milliseconds:');
    for (i = 0; i < gaps.length; i++) {
      lines.push('  Gap ' + (i + 1) + ': ' + gaps[i].toFixed(0) + ' ms');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { bpmFromInterval: bpmFromInterval, bpmFromTaps: bpmFromTaps, tapIntervals: tapIntervals, bpmText: bpmText };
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

  function renderChart(chartEl, gaps) {
    var maxGap = gaps[0];
    var i;
    for (i = 0; i < gaps.length; i++) {
      if (gaps[i] > maxGap) { maxGap = gaps[i]; }
    }
    if (maxGap <= 0) { maxGap = 1; }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < gaps.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'bc-chart-row');
      label = document.createElement('span');
      label.textContent = 'Gap ' + (i + 1);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bc-chart-bar');
      pct = Math.round(gaps[i] / maxGap * 100);
      if (pct < 4 && gaps[i] > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = gaps[i].toFixed(0) + ' ms';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="bpm-counter"]');
    if (!root) { return; }
    var tapBtn = root.querySelector('#bc-tap');
    var tapsLine = root.querySelector('#bc-taps');
    var result = root.querySelector('#bc-result');
    var error = root.querySelector('#bc-error');
    var status = root.querySelector('#bc-status');
    var chart = root.querySelector('#bc-chart');
    if (!tapBtn || !tapsLine || !result || !error || !status || !chart) { return; }
    var taps = [];

    function showTapCount() {
      tapsLine.textContent = 'Taps: ' + taps.length;
    }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var gaps;
      try {
        gaps = tapIntervals(taps);
        result.textContent = bpmText(taps);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      renderChart(chart, gaps);
      status.textContent = 'Tempo worked out from ' + taps.length + ' taps.';
    }

    function clearAll() {
      taps = [];
      showTapCount();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      tapBtn.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === ' ' && event.target === tapBtn) {
        event.preventDefault();
        taps.push(Date.now());
        showTapCount();
      }
    });

    tapBtn.addEventListener('click', function () {
      taps.push(Date.now());
      showTapCount();
      error.textContent = '';
    });
    root.querySelector('#bc-calc').addEventListener('click', calcNow);
    root.querySelector('#bc-clear').addEventListener('click', clearAll);
    root.querySelector('#bc-example').addEventListener('click', function () {
      taps = [0, 500, 1000, 1500, 2000];
      showTapCount();
      error.textContent = '';
      status.textContent = '';
      result.textContent = bpmText(taps);
      renderChart(chart, tapIntervals(taps));
      status.textContent = 'Example: taps 0.5 seconds apart give 120 beats per minute. Tap along with a real song to try it live.';
    });
    root.querySelector('#bc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bpm-counter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
