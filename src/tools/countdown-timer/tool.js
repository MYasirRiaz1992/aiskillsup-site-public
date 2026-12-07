(function () {
  'use strict';

  function parseTarget(value) {
    if (typeof value !== 'string') { return null; }
    var parts = value.split('T');
    if (parts.length !== 2) { return null; }
    var dateParts = parts[0].split('-');
    var timeParts = parts[1].split(':');
    if (dateParts.length !== 3 || timeParts.length < 2) { return null; }
    if (dateParts[0].length !== 4 || dateParts[1].length !== 2 || dateParts[2].length !== 2) { return null; }
    var year = Number(dateParts[0]);
    var month = Number(dateParts[1]);
    var day = Number(dateParts[2]);
    var hour = Number(timeParts[0]);
    var minute = Number(timeParts[1]);
    if (isNaN(year) || isNaN(month) || isNaN(day) || isNaN(hour) || isNaN(minute)) { return null; }
    if (year !== Math.floor(year) || month !== Math.floor(month) || day !== Math.floor(day) || hour !== Math.floor(hour) || minute !== Math.floor(minute)) { return null; }
    if (month < 1 || month > 12 || day < 1 || day > 31 || hour < 0 || hour > 23 || minute < 0 || minute > 59) { return null; }
    var ms = Date.UTC(year, month - 1, day, hour, minute);
    var check = new Date(ms);
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day || check.getUTCHours() !== hour || check.getUTCMinutes() !== minute) { return null; }
    return ms;
  }

  function countdownParts(targetMs, nowMs) {
    if (typeof targetMs !== 'number' || isNaN(targetMs) || !isFinite(targetMs)) {
      throw new Error('Enter a real target date and time.');
    }
    if (typeof nowMs !== 'number' || isNaN(nowMs) || !isFinite(nowMs)) {
      throw new Error('The current time is not valid.');
    }
    var diff = targetMs - nowMs;
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
    }
    var totalSeconds = Math.floor(diff / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;
    return { days: days, hours: hours, minutes: minutes, seconds: seconds, done: false };
  }

  function formatCountdown(parts) {
    return parts.days + ' days, ' + parts.hours + ' hours, ' + parts.minutes + ' minutes, ' + parts.seconds + ' seconds';
  }

  function resultText(targetMs, nowMs) {
    var parts = countdownParts(targetMs, nowMs);
    if (parts.done) {
      return 'The target time has arrived.';
    }
    return formatCountdown(parts) + ' left.';
  }

  function toolVisual(targetMs, nowMs) {
    var text;
    try { text = resultText(targetMs, nowMs); } catch (e) { return null; }
    return { text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseTarget: parseTarget, countdownParts: countdownParts, formatCountdown: formatCountdown, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="countdown-timer"]');
    if (!root) { return; }
    var targetInput = root.querySelector('#cd-target');
    var display = root.querySelector('#cd-display');
    var result = root.querySelector('#cd-result');
    var error = root.querySelector('#cd-error');
    var status = root.querySelector('#cd-status');
    var visualEmpty = root.querySelector('#cd-visual-empty');
    var visualContent = root.querySelector('#cd-visual-content');
    var visualText = root.querySelector('#cd-visual-text');
    if (!targetInput || !display || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }
    var timerId = null;
    var targetMs = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
    }

    function stopTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function tick() {
      if (targetMs === null) { return; }
      var text = resultText(targetMs, Date.now());
      display.textContent = text;
      result.textContent = text;
      renderVisual(toolVisual(targetMs, Date.now()));
      var parts = countdownParts(targetMs, Date.now());
      if (parts.done) {
        stopTimer();
        status.textContent = 'The target time has arrived.';
      }
    }

    function startNow() {
      error.textContent = '';
      status.textContent = '';
      if (targetInput.value.trim() === '') {
        error.textContent = 'Enter a target date and time first.';
        result.textContent = '';
        display.textContent = '';
        renderVisual(null);
        return;
      }
      var parsed = parseTarget(targetInput.value);
      if (parsed === null) {
        error.textContent = 'That target date and time is not valid. Enter a real date and time.';
        result.textContent = '';
        display.textContent = '';
        renderVisual(null);
        return;
      }
      stopTimer();
      targetMs = parsed;
      tick();
      if (!countdownParts(targetMs, Date.now()).done) {
        timerId = setInterval(tick, 1000);
      }
    }

    function clearAll() {
      stopTimer();
      targetMs = null;
      targetInput.value = '';
      display.textContent = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      targetInput.focus();
    }

    targetInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); startNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cd-start').addEventListener('click', startNow);
    root.querySelector('#cd-clear').addEventListener('click', clearAll);
    root.querySelector('#cd-example').addEventListener('click', function () {
      targetInput.value = '2027-01-01T00:00';
      startNow();
    });
    root.querySelector('#cd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'countdown-timer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
