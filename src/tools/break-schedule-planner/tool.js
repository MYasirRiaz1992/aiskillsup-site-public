(function () {
  'use strict';

  function pad2(num) {
    return (num < 10 ? '0' : '') + num;
  }

  // Parse a time like 9:00 or 17:30 into minutes from midnight.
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

  // Plan breaks from the start time, one every intervalMinutes, until the end
  // time. A break is only added when at least 60 minutes of work remain after
  // it, so the last hour of the day stays free for finishing work.
  // A day from 9:00 to 17:00 with a break every 90 minutes gives breaks at
  // 10:30, 12:00, 13:30 and 15:00.
  function planBreaks(startMinutes, endMinutes, intervalMinutes) {
    if (intervalMinutes <= 0) {
      throw new Error('The break interval must be a number above zero.');
    }
    if (endMinutes <= startMinutes) {
      throw new Error('The end time must be after the start time.');
    }
    var breaks = [];
    var next = startMinutes + intervalMinutes;
    while (next + 60 <= endMinutes) {
      breaks.push(next);
      next = next + intervalMinutes;
    }
    return breaks;
  }

  function planBreaksText(startValue, endValue, intervalValue) {
    var start = parseTimeToMinutes(startValue);
    var end = parseTimeToMinutes(endValue);
    if (intervalValue === null || intervalValue === undefined || String(intervalValue).trim() === '') {
      throw new Error('Enter how often you want a break, in minutes.');
    }
    var interval = Number(intervalValue);
    if (isNaN(interval) || !isFinite(interval) || interval <= 0) {
      throw new Error('The break interval must be a number above zero.');
    }
    var breaks = planBreaks(start, end, Math.floor(interval));
    if (breaks.length === 0) {
      return 'No breaks fit in this work day with a break every ' + Math.floor(interval) + ' minutes. Try a shorter interval or a longer day.';
    }
    var list = breaks.map(formatMinutesToTime).join(', ');
    return 'Your breaks are at ' + list + '. That is ' + breaks.length + (breaks.length === 1 ? ' break' : ' breaks') + ' in a day from ' + formatMinutesToTime(start) + ' to ' + formatMinutesToTime(end) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseTimeToMinutes: parseTimeToMinutes, formatMinutesToTime: formatMinutesToTime, planBreaks: planBreaks, planBreaksText: planBreaksText };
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
    var root = document.querySelector('[data-tool-shell="break-schedule-planner"]');
    if (!root) { return; }
    var startInput = root.querySelector('#bsp-start');
    var endInput = root.querySelector('#bsp-end');
    var intervalInput = root.querySelector('#bsp-interval');
    var result = root.querySelector('#bsp-result');
    var error = root.querySelector('#bsp-error');
    var status = root.querySelector('#bsp-status');
    var visualEmpty = root.querySelector('#bsp-visual-empty');
    var visualContent = root.querySelector('#bsp-visual-content');
    var visualText = root.querySelector('#bsp-visual-text');
    if (!startInput || !endInput || !intervalInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var breaks;
      try {
        text = planBreaksText(startInput.value, endInput.value, intervalInput.value);
        breaks = planBreaks(parseTimeToMinutes(startInput.value), parseTimeToMinutes(endInput.value), Math.floor(Number(intervalInput.value)));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      if (breaks.length === 0) {
        renderVisual('No breaks fit in this day. Try a shorter interval or a longer work day.');
      } else {
        var lines = breaks.map(function (b, i) {
          return 'Break ' + (i + 1) + ': ' + formatMinutesToTime(b);
        }).join('. ');
        renderVisual('Your day in order. Work starts at ' + formatMinutesToTime(parseTimeToMinutes(startInput.value)) + '. ' + lines + '. Work ends at ' + formatMinutesToTime(parseTimeToMinutes(endInput.value)) + '.');
      }
    }

    function clearAll() {
      startInput.value = '';
      endInput.value = '';
      intervalInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      startInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [startInput, endInput, intervalInput].forEach(bindKeys);

    root.querySelector('#bsp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bsp-clear').addEventListener('click', clearAll);
    root.querySelector('#bsp-example').addEventListener('click', function () {
      startInput.value = '9:00';
      endInput.value = '17:00';
      intervalInput.value = '90';
      calculateNow();
    });
    root.querySelector('#bsp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bsp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'break-schedule-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
