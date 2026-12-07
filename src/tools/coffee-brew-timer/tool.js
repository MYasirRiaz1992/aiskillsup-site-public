(function () {
  'use strict';

  function readWhole(raw, label, top) {
    var clean = String(raw === undefined || raw === null ? '' : raw).trim();
    if (clean === '') { throw new Error('Type the ' + label + ' first.'); }
    var num = Number(clean);
    if (!isFinite(num) || num < 0 || Math.floor(num) !== num) { throw new Error('Type a whole number of 0 or more for the ' + label + '.'); }
    if (typeof top === 'number' && num > top) { throw new Error('Type a number of ' + top + ' or less for the ' + label + '.'); }
    return num;
  }

  function totalSeconds(minutesRaw, secondsRaw) {
    var minutes = readWhole(minutesRaw, 'brew time in minutes');
    var seconds = readWhole(secondsRaw, 'extra seconds', 59);
    var total = minutes * 60 + seconds;
    if (total <= 0) { throw new Error('Set a brew time greater than 0 seconds.'); }
    return total;
  }

  function formatTime(total) {
    var clean = Number(total);
    if (!isFinite(clean) || clean < 0 || Math.floor(clean) !== clean) { throw new Error('Type a whole number of seconds of 0 or more.'); }
    var minutes = Math.floor(clean / 60);
    var seconds = clean % 60;
    var minText = String(minutes);
    var secText = String(seconds);
    if (minText.length < 2) { minText = '0' + minText; }
    if (secText.length < 2) { secText = '0' + secText; }
    return minText + ':' + secText;
  }

  function remainingSeconds(total, elapsed) {
    var left = Number(total) - Number(elapsed);
    if (left < 0) { left = 0; }
    return left;
  }

  function timerText(minutesRaw, secondsRaw, mode) {
    var total = totalSeconds(minutesRaw, secondsRaw);
    var lines = [];
    lines.push('Brew time: ' + formatTime(total) + ' (' + total + ' seconds).');
    lines.push('Mode: ' + (mode === 'up' ? 'count up' : 'count down') + '.');
    lines.push('Press Start to begin the timer.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { totalSeconds: totalSeconds, formatTime: formatTime, remainingSeconds: remainingSeconds, timerText: timerText };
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

  function renderChart(chartEl, elapsed, total) {
    var rows = [
      { label: 'Elapsed seconds', num: elapsed, max: total },
      { label: 'Total seconds', num: total, max: total }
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
      row.setAttribute('class', 'cbt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cbt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cbt-chart-bar');
      pct = rows[i].max > 0 ? Math.round(rows[i].num / rows[i].max * 100) : 0;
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
    var root = document.querySelector('[data-tool-shell="coffee-brew-timer"]');
    if (!root) { return; }
    var minutes = root.querySelector('#cbt-minutes');
    var seconds = root.querySelector('#cbt-seconds');
    var mode = root.querySelector('#cbt-mode');
    var result = root.querySelector('#cbt-result');
    var error = root.querySelector('#cbt-error');
    var status = root.querySelector('#cbt-status');
    var chart = root.querySelector('#cbt-chart');
    if (!minutes || !seconds || !mode || !result || !error || !status || !chart) { return; }
    var timerId = null;
    var elapsed = 0;
    var total = 0;

    function showTime() {
      var shown = mode.value === 'up' ? elapsed : remainingSeconds(total, elapsed);
      result.textContent = 'Time: ' + formatTime(shown) + ' of ' + formatTime(total) + ' (' + total + ' seconds in total). Elapsed: ' + elapsed + ' seconds.';
      renderChart(chart, elapsed, total);
    }

    function stopTimer() {
      if (timerId !== null) { clearInterval(timerId); timerId = null; }
    }

    function startNow() {
      error.textContent = '';
      status.textContent = '';
      if (timerId !== null) { return; }
      try {
        if (total === 0 || elapsed >= total) {
          total = totalSeconds(minutes.value, seconds.value);
          elapsed = 0;
        }
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      showTime();
      status.textContent = 'Timer running.';
      timerId = setInterval(function () {
        elapsed += 1;
        if (elapsed >= total) {
          elapsed = total;
          showTime();
          stopTimer();
          status.textContent = 'Brew time is done.';
          return;
        }
        showTime();
      }, 1000);
    }

    function pauseNow() {
      stopTimer();
      if (total > 0) { status.textContent = 'Timer paused at ' + formatTime(mode.value === 'up' ? elapsed : remainingSeconds(total, elapsed)) + '.'; }
    }

    function resetNow() {
      stopTimer();
      elapsed = 0;
      total = 0;
      try {
        total = totalSeconds(minutes.value, seconds.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      error.textContent = '';
      showTime();
      status.textContent = 'Timer reset.';
    }

    function clearAll() {
      stopTimer();
      minutes.value = '';
      seconds.value = '';
      elapsed = 0;
      total = 0;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      minutes.focus();
    }

    minutes.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    seconds.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cbt-start').addEventListener('click', startNow);
    root.querySelector('#cbt-pause').addEventListener('click', pauseNow);
    root.querySelector('#cbt-reset').addEventListener('click', resetNow);
    root.querySelector('#cbt-clear').addEventListener('click', clearAll);
    root.querySelector('#cbt-example').addEventListener('click', function () {
      stopTimer();
      minutes.value = '4';
      seconds.value = '0';
      mode.value = 'down';
      elapsed = 0;
      total = 0;
      try {
        total = totalSeconds(minutes.value, seconds.value);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      error.textContent = '';
      result.textContent = timerText(minutes.value, seconds.value, mode.value);
      renderChart(chart, 0, total);
      status.textContent = 'Example ready. Press Start to run the 4 minute timer.';
    });
    root.querySelector('#cbt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cbt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'coffee-brew-timer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
