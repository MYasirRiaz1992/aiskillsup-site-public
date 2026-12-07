(function () {
  'use strict';

  var SECOND_MS = 1000;
  var MINUTE_MS = 60 * SECOND_MS;
  var HOUR_MS = 60 * MINUTE_MS;
  var DAY_MS = 24 * HOUR_MS;

  function countdownParts(nowMs, targetMs) {
    var diff = targetMs - nowMs;
    if (typeof nowMs !== 'number' || typeof targetMs !== 'number' || isNaN(nowMs) || isNaN(targetMs)) {
      throw new Error('Enter a valid deadline date and time.');
    }
    if (diff <= 0) {
      return { past: true, days: 0, hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 };
    }
    var days = Math.floor(diff / DAY_MS);
    var hours = Math.floor(diff % DAY_MS / HOUR_MS);
    var minutes = Math.floor(diff % HOUR_MS / MINUTE_MS);
    var seconds = Math.floor(diff % MINUTE_MS / SECOND_MS);
    return { past: false, days: days, hours: hours, minutes: minutes, seconds: seconds, totalSeconds: Math.floor(diff / SECOND_MS) };
  }

  function countdownText(nowMs, targetMs, name) {
    var parts = countdownParts(nowMs, targetMs);
    var label = name && name.trim() !== '' ? name.trim() : 'The assignment';
    if (parts.past) {
      return label + ' is due. The deadline has passed.';
    }
    return label + ' is due in ' + parts.days + ' days, ' + parts.hours + ' hours, ' + parts.minutes + ' minutes and ' + parts.seconds + ' seconds.';
  }

  function countdownVisual(nowMs, targetMs) {
    var parts;
    try { parts = countdownParts(nowMs, targetMs); } catch (e) { return null; }
    if (parts.past) { return null; }
    var bars = [];
    bars.push({ label: 'Days: ' + parts.days, value: parts.days, width: Math.min(100, parts.days / 30 * 100) });
    bars.push({ label: 'Hours: ' + parts.hours, value: parts.hours, width: parts.hours / 24 * 100 });
    bars.push({ label: 'Minutes: ' + parts.minutes, value: parts.minutes, width: parts.minutes / 60 * 100 });
    bars.push({ label: 'Seconds: ' + parts.seconds, value: parts.seconds, width: parts.seconds / 60 * 100 });
    return {
      bars: bars,
      text: parts.days + ' days, ' + parts.hours + ' hours, ' + parts.minutes + ' minutes and ' + parts.seconds + ' seconds left.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countdownParts: countdownParts, countdownText: countdownText, countdownVisual: countdownVisual };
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

  function formatLocalInput(date) {
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + 'T' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="assignment-countdown"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#acd-name');
    var targetInput = root.querySelector('#acd-target');
    var result = root.querySelector('#acd-result');
    var error = root.querySelector('#acd-error');
    var status = root.querySelector('#acd-status');
    var visualEmpty = root.querySelector('#acd-visual-empty');
    var visualContent = root.querySelector('#acd-visual-content');
    var visualText = root.querySelector('#acd-visual-text');
    var visualBars = root.querySelector('#acd-visual-bars');
    if (!nameInput || !targetInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    var timerId = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'acd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'acd-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function stopTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function tick() {
      var targetMs = new Date(targetInput.value).getTime();
      if (isNaN(targetMs)) { return; }
      var nowMs = Date.now();
      result.textContent = countdownText(nowMs, targetMs, nameInput.value);
      renderVisual(countdownVisual(nowMs, targetMs));
      if (targetMs - nowMs <= 0) { stopTimer(); }
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      stopTimer();
      if (targetInput.value.trim() === '') {
        error.textContent = 'Enter the deadline date and time first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var targetMs = new Date(targetInput.value).getTime();
      if (isNaN(targetMs)) {
        error.textContent = 'Enter a valid deadline date and time.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (targetMs - Date.now() <= 0) {
        error.textContent = 'The deadline date and time must be in the future.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      tick();
      timerId = setInterval(tick, 1000);
    }

    function clearAll() {
      stopTimer();
      nameInput.value = '';
      targetInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      targetInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(nameInput);
    bindKeys(targetInput);

    root.querySelector('#acd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#acd-clear').addEventListener('click', clearAll);
    root.querySelector('#acd-example').addEventListener('click', function () {
      var target = new Date(Date.now() + 2 * DAY_MS + 3 * HOUR_MS + 30 * MINUTE_MS);
      nameInput.value = 'History essay';
      targetInput.value = formatLocalInput(target);
      calculateNow();
    });
    root.querySelector('#acd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#acd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'assignment-countdown-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
