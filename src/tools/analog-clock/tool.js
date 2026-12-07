(function () {
  'use strict';

  function clockAngles(hours, minutes, seconds) {
    if (typeof hours !== 'number' || isNaN(hours) || !isFinite(hours) || hours < 0 || hours > 23) {
      throw new Error('Hours must be a number from 0 to 23.');
    }
    if (typeof minutes !== 'number' || isNaN(minutes) || !isFinite(minutes) || minutes < 0 || minutes > 59) {
      throw new Error('Minutes must be a number from 0 to 59.');
    }
    if (typeof seconds !== 'number' || isNaN(seconds) || !isFinite(seconds) || seconds < 0 || seconds > 59) {
      throw new Error('Seconds must be a number from 0 to 59.');
    }
    var hourAngle = ((hours % 12) + minutes / 60) * 30;
    var minuteAngle = (minutes + seconds / 60) * 6;
    var secondAngle = seconds * 6;
    return { hourAngle: hourAngle, minuteAngle: minuteAngle, secondAngle: secondAngle };
  }

  function padTwo(num) {
    return num < 10 ? '0' + num : String(num);
  }

  function timeLabel(hours, minutes, seconds) {
    return padTwo(hours) + ':' + padTwo(minutes) + ':' + padTwo(seconds);
  }

  function clockText(hours, minutes, seconds) {
    var angles = clockAngles(hours, minutes, seconds);
    var hourText = String(Math.round(angles.hourAngle * 10) / 10);
    var minuteText = String(Math.round(angles.minuteAngle * 10) / 10);
    var secondText = String(Math.round(angles.secondAngle * 10) / 10);
    return 'The time is ' + timeLabel(hours, minutes, seconds) + '. Hour hand ' + hourText + ' degrees, minute hand ' + minuteText + ' degrees, second hand ' + secondText + ' degrees.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clockAngles: clockAngles, timeLabel: timeLabel, clockText: clockText };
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
    var root = document.querySelector('[data-tool-shell="analog-clock"]');
    if (!root) { return; }
    var timeInput = root.querySelector('#ac-time');
    var result = root.querySelector('#ac-result');
    var error = root.querySelector('#ac-error');
    var status = root.querySelector('#ac-status');
    var visualEmpty = root.querySelector('#ac-visual-empty');
    var visualContent = root.querySelector('#ac-visual-content');
    var visualText = root.querySelector('#ac-visual-text');
    var hourHand = root.querySelector('#ac-hour-hand');
    var minuteHand = root.querySelector('#ac-minute-hand');
    var secondHand = root.querySelector('#ac-second-hand');
    if (!timeInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !hourHand || !minuteHand || !secondHand) { return; }
    var timerId = null;
    var fixedTime = null;

    function renderClock(hours, minutes, seconds) {
      var angles;
      try { angles = clockAngles(hours, minutes, seconds); } catch (e) { return; }
      hourHand.style.transform = 'rotate(' + angles.hourAngle + 'deg)';
      minuteHand.style.transform = 'rotate(' + angles.minuteAngle + 'deg)';
      secondHand.style.transform = 'rotate(' + angles.secondAngle + 'deg)';
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = clockText(hours, minutes, seconds);
      result.textContent = clockText(hours, minutes, seconds);
    }

    function stopTicking() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startTicking() {
      stopTicking();
      fixedTime = null;
      timerId = window.setInterval(function () {
        var now = new Date();
        renderClock(now.getHours(), now.getMinutes(), now.getSeconds());
      }, 1000);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var raw = timeInput.value.trim();
      if (raw === '') {
        var now = new Date();
        renderClock(now.getHours(), now.getMinutes(), now.getSeconds());
        startTicking();
        status.textContent = 'The clock is ticking with the current time.';
        return;
      }
      var parts = raw.split(':');
      var hours = Number(parts[0]);
      var minutes = Number(parts[1] || '0');
      var seconds = Number(parts[2] || '0');
      try {
        clockAngles(hours, minutes, seconds);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      stopTicking();
      fixedTime = { hours: hours, minutes: minutes, seconds: seconds };
      renderClock(hours, minutes, seconds);
      status.textContent = 'Showing the time you typed.';
    }

    function clearAll() {
      stopTicking();
      fixedTime = null;
      timeInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      visualEmpty.hidden = false;
      visualContent.hidden = true;
      timeInput.focus();
    }

    timeInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ac-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ac-clear').addEventListener('click', clearAll);
    root.querySelector('#ac-example').addEventListener('click', function () {
      stopTicking();
      timeInput.value = '15:00';
      renderClock(15, 0, 0);
      status.textContent = 'Example: 3:00:00, hour hand at 90 degrees.';
    });
    root.querySelector('#ac-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ac-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'analog-clock-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
