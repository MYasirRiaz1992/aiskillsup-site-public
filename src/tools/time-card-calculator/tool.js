(function () {
  'use strict';

  var DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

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

  function dayDuration(startStr, endStr, lunchMinutes) {
    if (typeof lunchMinutes !== 'number' || isNaN(lunchMinutes) || !isFinite(lunchMinutes) || lunchMinutes < 0 || Math.floor(lunchMinutes) !== lunchMinutes) {
      throw new Error('Lunch break must be a whole number of zero or more minutes.');
    }
    var start = parseTime(startStr);
    var end = parseTime(endStr);
    var nextDay = false;
    if (end < start) {
      end = end + 1440;
      nextDay = true;
    }
    var span = end - start;
    if (lunchMinutes > span) {
      throw new Error('Lunch break cannot be longer than the work day.');
    }
    return { minutes: span - lunchMinutes, nextDay: nextDay };
  }

  function timeCardTotal(days) {
    if (!days || days.length !== 5) {
      throw new Error('Enter five days, Monday to Friday.');
    }
    var dayMinutes = [];
    var anyNextDay = false;
    var total = 0;
    var i;
    for (i = 0; i < days.length; i++) {
      var day = dayDuration(days[i].start, days[i].end, days[i].lunch);
      dayMinutes.push(day.minutes);
      if (day.nextDay) { anyNextDay = true; }
      total = total + day.minutes;
    }
    return { hours: Math.floor(total / 60), minutes: total % 60, totalMinutes: total, dayMinutes: dayMinutes, nextDay: anyNextDay };
  }

  function resultText(days) {
    var out = timeCardTotal(days);
    var text = 'Total for the week is ' + fmtDuration(out.hours, out.minutes) + '.';
    if (out.nextDay) {
      text = text + ' At least one end time is on the next day.';
    }
    return text;
  }

  function toolVisual(days) {
    var out;
    try { out = timeCardTotal(days); } catch (e) { return null; }
    var maxDay = 0;
    var i;
    for (i = 0; i < out.dayMinutes.length; i++) {
      if (out.dayMinutes[i] > maxDay) { maxDay = out.dayMinutes[i]; }
    }
    var bars = [];
    for (i = 0; i < out.dayMinutes.length; i++) {
      bars.push({ label: DAY_NAMES[i] + ': ' + fmtDuration(Math.floor(out.dayMinutes[i] / 60), out.dayMinutes[i] % 60), value: out.dayMinutes[i], width: maxDay === 0 ? 0 : out.dayMinutes[i] / maxDay * 100 });
    }
    return {
      bars: bars,
      text: 'Total for the week is ' + fmtDuration(out.hours, out.minutes) + '.' + (out.nextDay ? ' At least one end time is on the next day.' : '')
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseTime: parseTime, dayDuration: dayDuration, timeCardTotal: timeCardTotal, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="time-card-calculator"]');
    if (!root) { return; }
    var prefixes = ['mon', 'tue', 'wed', 'thu', 'fri'];
    var starts = [];
    var ends = [];
    var lunches = [];
    var i;
    for (i = 0; i < prefixes.length; i++) {
      starts.push(root.querySelector('#tc-' + prefixes[i] + '-start'));
      ends.push(root.querySelector('#tc-' + prefixes[i] + '-end'));
      lunches.push(root.querySelector('#tc-' + prefixes[i] + '-lunch'));
    }
    var result = root.querySelector('#tc-result');
    var error = root.querySelector('#tc-error');
    var status = root.querySelector('#tc-status');
    var visualEmpty = root.querySelector('#tc-visual-empty');
    var visualContent = root.querySelector('#tc-visual-content');
    var visualText = root.querySelector('#tc-visual-text');
    var visualBars = root.querySelector('#tc-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    for (i = 0; i < prefixes.length; i++) {
      if (!starts[i] || !ends[i] || !lunches[i]) { return; }
    }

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
        track.setAttribute('class', 'tc-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'tc-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readDays() {
      var days = [];
      var j;
      for (j = 0; j < prefixes.length; j++) {
        days.push({ start: starts[j].value, end: ends[j].value, lunch: Number(lunches[j].value) });
      }
      return days;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var j;
      for (j = 0; j < prefixes.length; j++) {
        if (starts[j].value.trim() === '' || ends[j].value.trim() === '' || lunches[j].value.trim() === '') {
          error.textContent = 'Enter the start time, the end time and the lunch break for every day, Monday to Friday.';
          result.textContent = '';
          renderVisual(null);
          return;
        }
      }
      var days = readDays();
      var text;
      try { text = resultText(days); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(days));
    }

    function clearAll() {
      var j;
      for (j = 0; j < prefixes.length; j++) {
        starts[j].value = '';
        ends[j].value = '';
        lunches[j].value = '';
      }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      starts[0].focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    var k;
    for (k = 0; k < prefixes.length; k++) {
      bindKeys(starts[k]);
      bindKeys(ends[k]);
      bindKeys(lunches[k]);
    }

    root.querySelector('#tc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#tc-clear').addEventListener('click', clearAll);
    root.querySelector('#tc-example').addEventListener('click', function () {
      var j;
      for (j = 0; j < prefixes.length; j++) {
        starts[j].value = '09:00';
        ends[j].value = '17:30';
        lunches[j].value = '30';
      }
      calculateNow();
    });
    root.querySelector('#tc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'time-card-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
