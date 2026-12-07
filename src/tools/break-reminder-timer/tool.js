(function () {
  'use strict';

  function pad2(num) {
    return (num < 10 ? '0' : '') + num;
  }

  // Format a duration in seconds as mm:ss. 300 seconds formats to 05:00.
  function formatTime(totalSeconds) {
    var secs = Math.max(0, Math.floor(totalSeconds));
    var minutes = Math.floor(secs / 60);
    var rest = secs % 60;
    return pad2(minutes) + ':' + pad2(rest);
  }

  function parseTimeToMinutes(value) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a time like 9:00.');
    }
    var parts = String(value).trim().split(':');
    if (parts.length !== 2) {
      throw new Error('Enter a time in hours and minutes, like 9:00.');
    }
    var hours = Number(parts[0]);
    var minutes = Number(parts[1]);
    if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      throw new Error('Enter a real time between 0:00 and 23:59.');
    }
    return (Math.floor(hours) * 60) + Math.floor(minutes);
  }

  function formatMinutesToTime(totalMinutes) {
    var mins = Math.floor(totalMinutes) % (24 * 60);
    var hours = Math.floor(mins / 60);
    var rest = mins % 60;
    return hours + ':' + pad2(rest);
  }

  // The next break time after nowMinutes, starting from startMinutes and
  // repeating every intervalMinutes. A start of 9:00 with a 60 minute
  // interval gives a next break of 10:00 when the time is 9:25.
  function nextBreakMinutes(startMinutes, intervalMinutes, nowMinutes) {
    if (intervalMinutes <= 0) {
      throw new Error('The break interval must be a number above zero.');
    }
    var first = startMinutes + intervalMinutes;
    if (nowMinutes < first) {
      return first;
    }
    var steps = Math.floor((nowMinutes - startMinutes) / intervalMinutes) + 1;
    return startMinutes + (steps * intervalMinutes);
  }

  function readInterval(value) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter how often you want a break, in minutes.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num) || num <= 0) {
      throw new Error('The break interval must be a number above zero.');
    }
    if (num > 240) {
      throw new Error('The break interval must be 240 minutes or less.');
    }
    return Math.floor(num);
  }

  function reminderText(startValue, intervalValue, nowMinutes) {
    var start = parseTimeToMinutes(startValue);
    var interval = readInterval(intervalValue);
    var next = nextBreakMinutes(start, interval, nowMinutes);
    return 'Your next break is at ' + formatMinutesToTime(next) + '. That is a break every ' + interval + ' minutes from a start of ' + formatMinutesToTime(start) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatTime: formatTime, parseTimeToMinutes: parseTimeToMinutes, formatMinutesToTime: formatMinutesToTime, nextBreakMinutes: nextBreakMinutes, reminderText: reminderText };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="break-reminder-timer"]');
    if (!root) { return; }
    var startInput = root.querySelector('#brt-start');
    var intervalInput = root.querySelector('#brt-interval');
    var result = root.querySelector('#brt-result');
    var error = root.querySelector('#brt-error');
    var status = root.querySelector('#brt-status');
    var visualEmpty = root.querySelector('#brt-visual-empty');
    var visualContent = root.querySelector('#brt-visual-content');
    var visualText = root.querySelector('#brt-visual-text');
    var visualBar = root.querySelector('#brt-visual-bar');
    var startBtn = root.querySelector('#brt-start-btn');
    var pauseBtn = root.querySelector('#brt-pause');
    var resetBtn = root.querySelector('#brt-reset');
    if (!startInput || !intervalInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBar || !startBtn || !pauseBtn || !resetBtn) { return; }

    var startMinutes = 0;
    var intervalMinutes = 0;
    var nextBreak = 0;
    var timerId = null;

    function nowMinutes() {
      var now = new Date();
      return (now.getHours() * 60) + now.getMinutes();
    }

    function secondsToNextBreak() {
      var now = new Date();
      var target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Math.floor(nextBreak / 60), nextBreak % 60, 0, 0);
      var diff = Math.floor((target.getTime() - now.getTime()) / 1000);
      return diff < 0 ? 0 : diff;
    }

    function renderVisual() {
      if (intervalMinutes <= 0) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      var left = secondsToNextBreak();
      var total = intervalMinutes * 60;
      var done = total - left;
      var pct = total > 0 ? Math.round((done / total) * 100) : 0;
      if (pct < 0) { pct = 0; }
      if (pct > 100) { pct = 100; }
      visualText.textContent = 'Next break at ' + formatMinutesToTime(nextBreak) + '. Time left: ' + formatTime(left) + '. You are ' + pct + ' percent through this work stretch.';
      visualBar.style.width = pct + '%';
    }

    function stopTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function tick() {
      var left = secondsToNextBreak();
      if (left <= 0) {
        result.textContent = 'Time for a break. Step away from your work, stretch and rest your eyes.';
        nextBreak = nextBreakMinutes(startMinutes, intervalMinutes, nextBreak);
        renderVisual();
        return;
      }
      result.textContent = 'Your next break is at ' + formatMinutesToTime(nextBreak) + '. Time left: ' + formatTime(left) + '.';
      renderVisual();
    }

    function startTimer() {
      error.textContent = '';
      status.textContent = '';
      if (timerId !== null) { return; }
      try {
        startMinutes = parseTimeToMinutes(startInput.value);
        intervalMinutes = readInterval(intervalInput.value);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      nextBreak = nextBreakMinutes(startMinutes, intervalMinutes, nowMinutes());
      result.textContent = 'Your next break is at ' + formatMinutesToTime(nextBreak) + '. The timer is running.';
      renderVisual();
      timerId = setInterval(tick, 1000);
    }

    function pauseTimer() {
      stopTimer();
      if (intervalMinutes > 0) {
        status.textContent = 'Paused. Your next break is still set for ' + formatMinutesToTime(nextBreak) + '. Press Start to carry on.';
      }
    }

    function resetAll() {
      stopTimer();
      startMinutes = 0;
      intervalMinutes = 0;
      nextBreak = 0;
      startInput.value = '';
      intervalInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual();
      startInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); startTimer(); }
        if (event.key === 'Escape') { resetAll(); }
      });
    }
    [startInput, intervalInput].forEach(bindKeys);

    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetAll);
    root.querySelector('#brt-example').addEventListener('click', function () {
      stopTimer();
      startInput.value = '9:00';
      intervalInput.value = '60';
      startTimer();
    });
    root.querySelector('#brt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#brt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'break-reminder-timer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
