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

  function computeRemaining(totalSeconds, elapsedSeconds) {
    var left = totalSeconds - elapsedSeconds;
    return left < 0 ? 0 : left;
  }

  function readMinutes(value) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter the break length in minutes.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num) || num <= 0) {
      throw new Error('The break length must be a number above zero.');
    }
    if (num > 180) {
      throw new Error('The break length must be 180 minutes or less.');
    }
    return num;
  }

  function breakTimerText(minutesValue) {
    var minutes = readMinutes(minutesValue);
    var totalSeconds = Math.round(minutes * 60);
    return 'Your break is ' + minutes + ' minutes long, which is ' + formatTime(totalSeconds) + ' on the countdown. Press Start to begin.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatTime: formatTime, computeRemaining: computeRemaining, readMinutes: readMinutes, breakTimerText: breakTimerText };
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
    var root = document.querySelector('[data-tool-shell="break-timer"]');
    if (!root) { return; }
    var minutesInput = root.querySelector('#bt-minutes');
    var result = root.querySelector('#bt-result');
    var error = root.querySelector('#bt-error');
    var status = root.querySelector('#bt-status');
    var visualEmpty = root.querySelector('#bt-visual-empty');
    var visualContent = root.querySelector('#bt-visual-content');
    var visualText = root.querySelector('#bt-visual-text');
    var visualBar = root.querySelector('#bt-visual-bar');
    var startBtn = root.querySelector('#bt-start');
    var pauseBtn = root.querySelector('#bt-pause');
    var resetBtn = root.querySelector('#bt-reset');
    if (!minutesInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBar || !startBtn || !pauseBtn || !resetBtn) { return; }

    var totalSeconds = 0;
    var remainingSeconds = 0;
    var timerId = null;

    function renderVisual() {
      if (totalSeconds <= 0) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      var done = totalSeconds - remainingSeconds;
      var pct = Math.round((done / totalSeconds) * 100);
      visualText.textContent = 'Time left: ' + formatTime(remainingSeconds) + ' of ' + formatTime(totalSeconds) + '. The break is ' + pct + ' percent done.';
      visualBar.style.width = pct + '%';
    }

    function stopTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function tick() {
      remainingSeconds = computeRemaining(totalSeconds, totalSeconds - remainingSeconds + 1);
      if (remainingSeconds <= 0) {
        stopTimer();
        result.textContent = 'Your break is over. Time to get back to work.';
        renderVisual();
        return;
      }
      result.textContent = 'Time left: ' + formatTime(remainingSeconds) + '. Keep resting until the timer ends.';
      renderVisual();
    }

    function startTimer() {
      error.textContent = '';
      status.textContent = '';
      if (timerId !== null) { return; }
      if (totalSeconds <= 0 || remainingSeconds <= 0) {
        var minutes;
        try {
          minutes = readMinutes(minutesInput.value);
        } catch (e) {
          error.textContent = e.message;
          return;
        }
        totalSeconds = Math.round(minutes * 60);
        remainingSeconds = totalSeconds;
      }
      result.textContent = 'Time left: ' + formatTime(remainingSeconds) + '. Keep resting until the timer ends.';
      renderVisual();
      timerId = setInterval(tick, 1000);
    }

    function pauseTimer() {
      stopTimer();
      if (remainingSeconds > 0 && totalSeconds > 0) {
        status.textContent = 'Paused with ' + formatTime(remainingSeconds) + ' left. Press Start to carry on.';
      }
    }

    function resetAll() {
      stopTimer();
      totalSeconds = 0;
      remainingSeconds = 0;
      minutesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual();
      minutesInput.focus();
    }

    minutesInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); startTimer(); }
      if (event.key === 'Escape') { resetAll(); }
    });

    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetAll);
    root.querySelector('#bt-example').addEventListener('click', function () {
      stopTimer();
      minutesInput.value = '5';
      totalSeconds = 0;
      remainingSeconds = 0;
      startTimer();
    });
    root.querySelector('#bt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'break-timer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
