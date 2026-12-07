(function () {
  'use strict';

  function parseCount(raw, label) {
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
    if (Math.floor(num) !== num) {
      throw new Error(label + ' must be a whole number. Type a whole number.');
    }
    return num;
  }

  function formatTime(totalSeconds) {
    var mins = Math.floor(totalSeconds / 60);
    var secs = totalSeconds % 60;
    var minText = String(mins);
    if (minText.length < 2) { minText = '0' + minText; }
    var secText = String(secs);
    if (secText.length < 2) { secText = '0' + secText; }
    return minText + ':' + secText;
  }

  function toSeconds(minutesText, secondsText) {
    var outcome = calcTimer(minutesText, secondsText);
    return outcome.totalSeconds;
  }

  function calcTimer(minutesText, secondsText) {
    var minutes = parseCount(minutesText, 'Minutes');
    var seconds = parseCount(secondsText, 'Seconds');
    var total = minutes * 60 + seconds;
    if (total <= 0) {
      throw new Error('Total time must be above 0. Set minutes or seconds above 0.');
    }
    return { minutes: minutes, seconds: seconds, totalSeconds: total, display: formatTime(total) };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Kitchen timer set for ' + outcome.minutes + ' minutes and ' + outcome.seconds + ' seconds');
    lines.push('Total seconds: ' + outcome.totalSeconds);
    lines.push('Display: ' + outcome.display);
    lines.push('Press Start to begin the countdown. Press Pause to stop it for a while, and Reset to go back to the set time.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Total seconds', num: outcome.totalSeconds },
      { label: 'Minutes', num: outcome.minutes }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcTimer: calcTimer, toSeconds: toSeconds, formatTime: formatTime, resultText: resultText, chartRows: chartRows, parseCount: parseCount };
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
      row.setAttribute('class', 'kt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'kt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'kt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="kitchen-timer"]');
    if (!root) { return; }
    var minutesInput = root.querySelector('#kt-minutes');
    var secondsInput = root.querySelector('#kt-seconds');
    var display = root.querySelector('#kt-display');
    var result = root.querySelector('#kt-result');
    var error = root.querySelector('#kt-error');
    var status = root.querySelector('#kt-status');
    var chart = root.querySelector('#kt-chart');
    if (!result || !error || !status || !chart || !display) { return; }
    var remaining = 0;
    var setTotal = 0;
    var intervalId = null;

    function stopTicking() {
      if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
      }
    }

    function showDisplay() {
      display.textContent = formatTime(remaining);
    }

    function startTimer() {
      error.textContent = '';
      status.textContent = '';
      if (intervalId !== null) { return; }
      if (remaining <= 0) {
        var outcome;
        try {
          outcome = calcTimer(minutesInput.value, secondsInput.value);
        } catch (e) {
          error.textContent = e.message;
          result.textContent = '';
          chart.textContent = '';
          return;
        }
        setTotal = outcome.totalSeconds;
        remaining = setTotal;
        result.textContent = resultText(outcome);
        renderChart(chart, outcome);
      }
      showDisplay();
      status.textContent = 'Timer running.';
      intervalId = setInterval(function () {
        remaining = remaining - 1;
        if (remaining <= 0) {
          remaining = 0;
          showDisplay();
          stopTicking();
          status.textContent = 'Time is up.';
          return;
        }
        showDisplay();
      }, 1000);
    }

    function pauseTimer() {
      stopTicking();
      status.textContent = 'Timer paused.';
    }

    function resetTimer() {
      stopTicking();
      remaining = setTotal;
      showDisplay();
      status.textContent = 'Timer reset.';
    }

    function clearAll() {
      stopTicking();
      minutesInput.value = '';
      secondsInput.value = '';
      remaining = 0;
      setTotal = 0;
      display.textContent = '00:00';
      minutesInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { startTimer(); }
    });

    root.querySelector('#kt-start').addEventListener('click', startTimer);
    root.querySelector('#kt-pause').addEventListener('click', pauseTimer);
    root.querySelector('#kt-reset').addEventListener('click', resetTimer);
    root.querySelector('#kt-example').addEventListener('click', function () {
      stopTicking();
      minutesInput.value = '5';
      secondsInput.value = '0';
      remaining = 0;
      setTotal = 0;
      var outcome = calcTimer('5', '0');
      setTotal = outcome.totalSeconds;
      remaining = setTotal;
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      showDisplay();
      status.textContent = 'Example set for 5 minutes. Press Start.';
    });
    root.querySelector('#kt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#kt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'kitchen-timer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
