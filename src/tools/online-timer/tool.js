(function () {
  'use strict';

  function padTwo(value) {
    if (value < 10) { return '0' + value; }
    return String(value);
  }

  function validateSeconds(totalSeconds) {
    if (typeof totalSeconds !== 'number' || isNaN(totalSeconds) || !isFinite(totalSeconds) || totalSeconds < 0 || Math.floor(totalSeconds) !== totalSeconds) {
      throw new Error('Total seconds must be a whole number of zero or more.');
    }
  }

  function formatTime(totalSeconds) {
    validateSeconds(totalSeconds);
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return padTwo(minutes) + ':' + padTwo(seconds);
  }

  function remainingParts(totalSeconds, elapsedSeconds) {
    validateSeconds(totalSeconds);
    if (typeof elapsedSeconds !== 'number' || isNaN(elapsedSeconds) || !isFinite(elapsedSeconds) || elapsedSeconds < 0 || Math.floor(elapsedSeconds) !== elapsedSeconds) {
      throw new Error('Elapsed seconds must be a whole number of zero or more.');
    }
    var left = totalSeconds - elapsedSeconds;
    if (left <= 0) {
      return { minutes: 0, seconds: 0, done: true };
    }
    return { minutes: Math.floor(left / 60), seconds: left % 60, done: false };
  }

  function resultText(totalSeconds, elapsedSeconds) {
    var elapsed = elapsedSeconds === undefined ? 0 : elapsedSeconds;
    var parts = remainingParts(totalSeconds, elapsed);
    if (parts.done) {
      return 'Time is up. The timer for ' + formatTime(totalSeconds) + ' has finished.';
    }
    return formatTime(parts.minutes * 60 + parts.seconds) + ' left of ' + formatTime(totalSeconds) + '.';
  }

  function toolVisual(totalSeconds, elapsedSeconds) {
    var text;
    try { text = resultText(totalSeconds, elapsedSeconds); } catch (e) { return null; }
    return { text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatTime: formatTime, remainingParts: remainingParts, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="online-timer"]');
    if (!root) { return; }
    var minutesInput = root.querySelector('#ot-minutes');
    var secondsInput = root.querySelector('#ot-seconds');
    var result = root.querySelector('#ot-result');
    var error = root.querySelector('#ot-error');
    var status = root.querySelector('#ot-status');
    var visualEmpty = root.querySelector('#ot-visual-empty');
    var visualContent = root.querySelector('#ot-visual-content');
    var visualText = root.querySelector('#ot-visual-text');
    if (!minutesInput || !secondsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }
    var timerId = null;
    var totalSeconds = 0;
    var elapsedSeconds = 0;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
    }

    function showTime() {
      var text = resultText(totalSeconds, elapsedSeconds);
      result.textContent = text;
      renderVisual(toolVisual(totalSeconds, elapsedSeconds));
    }

    function stopTimer() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startNow() {
      error.textContent = '';
      status.textContent = '';
      if (minutesInput.value.trim() === '' || secondsInput.value.trim() === '') {
        error.textContent = 'Enter the minutes and the seconds first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var minutes = Number(minutesInput.value);
      var seconds = Number(secondsInput.value);
      if (isNaN(minutes) || !isFinite(minutes) || minutes < 0 || Math.floor(minutes) !== minutes) {
        error.textContent = 'Minutes must be a whole number of zero or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(seconds) || !isFinite(seconds) || seconds < 0 || seconds > 59 || Math.floor(seconds) !== seconds) {
        error.textContent = 'Seconds must be a whole number from 0 to 59.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var total = minutes * 60 + seconds;
      if (total <= 0) {
        error.textContent = 'The timer must be more than zero seconds.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      stopTimer();
      totalSeconds = total;
      elapsedSeconds = 0;
      showTime();
      timerId = window.setInterval(function () {
        elapsedSeconds = elapsedSeconds + 1;
        showTime();
        if (elapsedSeconds >= totalSeconds) {
          stopTimer();
          status.textContent = 'Time is up.';
        }
      }, 1000);
    }

    function pauseNow() {
      stopTimer();
      status.textContent = 'Timer paused.';
    }

    function resetAll() {
      stopTimer();
      minutesInput.value = '';
      secondsInput.value = '';
      totalSeconds = 0;
      elapsedSeconds = 0;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      minutesInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); startNow(); }
        if (event.key === 'Escape') { resetAll(); }
      });
    }
    bindKeys(minutesInput);
    bindKeys(secondsInput);

    root.querySelector('#ot-start').addEventListener('click', startNow);
    root.querySelector('#ot-pause').addEventListener('click', pauseNow);
    root.querySelector('#ot-reset').addEventListener('click', resetAll);
    root.querySelector('#ot-example').addEventListener('click', function () {
      minutesInput.value = '5';
      secondsInput.value = '0';
      startNow();
    });
    root.querySelector('#ot-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ot-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'online-timer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
