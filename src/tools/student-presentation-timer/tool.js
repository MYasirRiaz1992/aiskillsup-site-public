(function () {
  'use strict';

  function minutesToSeconds(minutes) {
    var m = Number(minutes);
    if (!isFinite(m)) {
      throw new Error('Enter the minutes as a number.');
    }
    if (m < 0) {
      throw new Error('Minutes cannot be less than zero.');
    }
    return Math.floor(m * 60);
  }

  function formatTime(totalSeconds) {
    var s = Number(totalSeconds);
    if (!isFinite(s) || s < 0) {
      throw new Error('Seconds must be zero or more.');
    }
    var whole = Math.floor(s);
    var mins = Math.floor(whole / 60);
    var secs = whole % 60;
    var mm = (mins < 10 ? '0' : '') + String(mins);
    var ss = (secs < 10 ? '0' : '') + String(secs);
    return mm + ':' + ss;
  }

  function countdownStep(totalSeconds) {
    var s = Number(totalSeconds);
    if (!isFinite(s) || s < 0) {
      throw new Error('Seconds must be zero or more.');
    }
    if (s === 0) { return 0; }
    return s - 1;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { minutesToSeconds: minutesToSeconds, formatTime: formatTime, countdownStep: countdownStep };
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
    var root = document.querySelector('[data-tool-shell="student-presentation-timer"]');
    if (!root) { return; }
    var minutesInput = root.querySelector('#pt-minutes');
    var display = root.querySelector('#pt-display');
    var result = root.querySelector('#pt-result');
    var error = root.querySelector('#pt-error');
    var status = root.querySelector('#pt-status');
    if (!minutesInput || !display || !result || !error || !status) { return; }
    var remaining = 0;
    var timerId = null;

    function showTime() {
      display.textContent = formatTime(remaining);
    }

    function stopTicking() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startNow() {
      error.textContent = '';
      status.textContent = '';
      if (timerId !== null) { return; }
      try {
        if (remaining <= 0) {
          remaining = minutesToSeconds(minutesInput.value);
        }
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      if (remaining <= 0) {
        error.textContent = 'Set more than 0 minutes to start the timer.';
        return;
      }
      showTime();
      result.textContent = 'Timer set for ' + formatTime(remaining) + '.';
      status.textContent = 'Timer running.';
      timerId = setInterval(function () {
        remaining = countdownStep(remaining);
        showTime();
        if (remaining === 0) {
          stopTicking();
          status.textContent = 'Time is up. Good job, wrap up now.';
          result.textContent = 'Timer finished at 00:00.';
        }
      }, 1000);
    }

    function pauseNow() {
      stopTicking();
      status.textContent = 'Timer paused at ' + formatTime(remaining) + '.';
    }

    function resetNow() {
      stopTicking();
      try {
        remaining = minutesToSeconds(minutesInput.value);
      } catch (e) {
        remaining = 0;
      }
      showTime();
      status.textContent = 'Timer reset.';
    }

    function clearAll() {
      stopTicking();
      remaining = 0;
      minutesInput.value = '';
      display.textContent = '00:00';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      minutesInput.focus();
    }

    minutesInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pt-start').addEventListener('click', startNow);
    root.querySelector('#pt-pause').addEventListener('click', pauseNow);
    root.querySelector('#pt-reset').addEventListener('click', resetNow);
    root.querySelector('#pt-clear').addEventListener('click', clearAll);
    root.querySelector('#pt-example').addEventListener('click', function () {
      stopTicking();
      minutesInput.value = '5';
      remaining = minutesToSeconds(5);
      showTime();
      result.textContent = 'Timer set for 05:00. That is 300 seconds.';
      status.textContent = 'Example ready. Press Start timer.';
    });
    root.querySelector('#pt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-presentation-timer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
