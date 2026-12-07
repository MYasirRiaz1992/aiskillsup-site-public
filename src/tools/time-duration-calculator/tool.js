(function () {
  'use strict';

  function parseTime(timeStr) {
    if (typeof timeStr !== 'string') { throw new Error('Enter a time in hours and minutes.'); }
    var parts = timeStr.split(':');
    if (parts.length !== 2) { throw new Error('Enter a time in hours and minutes.'); }
    var hours = Number(parts[0]);
    var minutes = Number(parts[1]);
    if (parts[0] === '' || parts[1] === '' || isNaN(hours) || isNaN(minutes) || Math.floor(hours) !== hours || Math.floor(minutes) !== minutes) {
      throw new Error('Enter a time in hours and minutes.');
    }
    if (hours < 0 || hours > 23) { throw new Error('Hours must be from 0 to 23.'); }
    if (minutes < 0 || minutes > 59) { throw new Error('Minutes must be from 0 to 59.'); }
    return hours * 60 + minutes;
  }

  function fmtDuration(hours, minutes) {
    var h = hours === 1 ? '1 hour' : hours + ' hours';
    var m = minutes === 1 ? '1 minute' : minutes + ' minutes';
    return h + ' ' + m;
  }

  function durationBetween(startStr, endStr) {
    var start = parseTime(startStr);
    var end = parseTime(endStr);
    var nextDay = false;
    if (end < start) {
      end = end + 1440;
      nextDay = true;
    }
    var totalMinutes = end - start;
    return { hours: Math.floor(totalMinutes / 60), minutes: totalMinutes % 60, totalMinutes: totalMinutes, nextDay: nextDay };
  }

  function resultText(startStr, endStr) {
    var out = durationBetween(startStr, endStr);
    var text = 'From ' + startStr + ' to ' + endStr + ' is ' + fmtDuration(out.hours, out.minutes) + '.';
    if (out.nextDay) {
      text = text + ' The end time is on the next day.';
    }
    return text;
  }

  function toolVisual(startStr, endStr) {
    var out;
    try { out = durationBetween(startStr, endStr); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Duration: ' + fmtDuration(out.hours, out.minutes), value: out.totalMinutes, width: out.totalMinutes / 1440 * 100 });
    bars.push({ label: 'Rest of the day: ' + (1440 - out.totalMinutes) + ' minutes', value: 1440 - out.totalMinutes, width: (1440 - out.totalMinutes) / 1440 * 100 });
    return {
      bars: bars,
      text: 'The duration is ' + fmtDuration(out.hours, out.minutes) + '.' + (out.nextDay ? ' The end time is on the next day.' : '')
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseTime: parseTime, durationBetween: durationBetween, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="time-duration-calculator"]');
    if (!root) { return; }
    var startInput = root.querySelector('#td-start');
    var endInput = root.querySelector('#td-end');
    var result = root.querySelector('#td-result');
    var error = root.querySelector('#td-error');
    var status = root.querySelector('#td-status');
    var visualEmpty = root.querySelector('#td-visual-empty');
    var visualContent = root.querySelector('#td-visual-content');
    var visualText = root.querySelector('#td-visual-text');
    var visualBars = root.querySelector('#td-visual-bars');
    if (!startInput || !endInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'td-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'td-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (startInput.value.trim() === '' || endInput.value.trim() === '') {
        error.textContent = 'Enter the start time and the end time first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(startInput.value, endInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(startInput.value, endInput.value));
    }

    function clearAll() {
      startInput.value = '';
      endInput.value = '';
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
    bindKeys(startInput);
    bindKeys(endInput);

    root.querySelector('#td-calculate').addEventListener('click', calculateNow);
    root.querySelector('#td-clear').addEventListener('click', clearAll);
    root.querySelector('#td-example').addEventListener('click', function () {
      startInput.value = '09:00';
      endInput.value = '17:30';
      calculateNow();
    });
    root.querySelector('#td-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#td-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'time-duration-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
