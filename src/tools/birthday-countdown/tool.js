(function () {
  'use strict';

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  function isInteger(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
  }

  function pad2(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function isLeapYear(year) {
    if (year % 400 === 0) { return true; }
    if (year % 100 === 0) { return false; }
    return year % 4 === 0;
  }

  function parseDate(dateStr) {
    if (typeof dateStr !== 'string') { return null; }
    var parts = dateStr.split('-');
    if (parts.length !== 3) { return null; }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (!isInteger(year) || !isInteger(month) || !isInteger(day)) { return null; }
    if (year < 1 || year > 9999) { return null; }
    if (month < 1 || month > 12) { return null; }
    if (day < 1 || day > 31) { return null; }
    var check = new Date(Date.UTC(year, month - 1, day));
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) { return null; }
    return { year: year, month: month, day: day };
  }

  function todayString() {
    var now = new Date();
    return now.getUTCFullYear() + '-' + pad2(now.getUTCMonth() + 1) + '-' + pad2(now.getUTCDate());
  }

  function birthdayMsForYear(year, month, day) {
    if (month === 2 && day === 29 && !isLeapYear(year)) {
      return Date.UTC(year, 1, 28);
    }
    return Date.UTC(year, month - 1, day);
  }

  function daysUntilBirthday(month, day, fromDateStr) {
    if (!isInteger(month) || month < 1 || month > 12) {
      throw new Error('Enter a birth month between 1 and 12.');
    }
    if (!isInteger(day) || day < 1 || day > DAYS_IN_MONTH[month - 1]) {
      throw new Error('Enter a real day for that month.');
    }
    var fromStr = fromDateStr === undefined || fromDateStr === null || fromDateStr === '' ? todayString() : fromDateStr;
    var from = parseDate(fromStr);
    if (!from) {
      throw new Error('Enter a real date for today, for example 2026-12-06.');
    }
    var fromMs = Date.UTC(from.year, from.month - 1, from.day);
    var year = from.year;
    var nextMs = birthdayMsForYear(year, month, day);
    if (nextMs < fromMs) {
      year = year + 1;
      nextMs = birthdayMsForYear(year, month, day);
    }
    var days = Math.round((nextMs - fromMs) / 86400000);
    var nextDate = new Date(nextMs);
    var nextDateStr = nextDate.getUTCFullYear() + '-' + pad2(nextDate.getUTCMonth() + 1) + '-' + pad2(nextDate.getUTCDate());
    return { days: days, nextDate: nextDateStr };
  }

  function formatLong(dateStr) {
    var parsed = parseDate(dateStr);
    return parsed.day + ' ' + MONTH_NAMES[parsed.month - 1] + ' ' + parsed.year;
  }

  function resultText(month, day, fromDateStr) {
    var out = daysUntilBirthday(month, day, fromDateStr);
    var nextLong = formatLong(out.nextDate);
    if (out.days === 0) {
      return 'Today is your birthday. Happy birthday. Your next birthday is today, ' + nextLong + '.';
    }
    if (out.days === 1) {
      return 'Your next birthday is in 1 day, on ' + nextLong + '.';
    }
    return 'Your next birthday is in ' + out.days + ' days, on ' + nextLong + '.';
  }

  function toolVisual(month, day, fromDateStr) {
    var out;
    try { out = daysUntilBirthday(month, day, fromDateStr); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Days until your next birthday: ' + out.days, value: out.days, width: out.days === 0 ? 0 : out.days / 365 * 100 });
    bars.push({ label: 'Days in a full year: 365', value: 365, width: 100 });
    return { bars: bars, text: resultText(month, day, fromDateStr) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { daysUntilBirthday: daysUntilBirthday, resultText: resultText, toolVisual: toolVisual };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="birthday-countdown"]');
    if (!root) { return; }
    var monthSelect = root.querySelector('#bc-month');
    var dayInput = root.querySelector('#bc-day');
    var todayInput = root.querySelector('#bc-today');
    var result = root.querySelector('#bc-result');
    var error = root.querySelector('#bc-error');
    var status = root.querySelector('#bc-status');
    var visualEmpty = root.querySelector('#bc-visual-empty');
    var visualContent = root.querySelector('#bc-visual-content');
    var visualText = root.querySelector('#bc-visual-text');
    var visualBars = root.querySelector('#bc-visual-bars');
    if (!monthSelect || !dayInput || !todayInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'bc-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bc-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (dayInput.value.trim() === '') {
        error.textContent = 'Enter the day of the month first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var month = Number(monthSelect.value);
      var day = Number(dayInput.value);
      var fromStr = todayInput.value === '' ? undefined : todayInput.value;
      var text;
      try { text = resultText(month, day, fromStr); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(month, day, fromStr));
    }

    function clearAll() {
      monthSelect.value = '1';
      dayInput.value = '';
      todayInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      dayInput.focus();
    }

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    monthSelect.addEventListener('keydown', onKey);
    dayInput.addEventListener('keydown', onKey);
    todayInput.addEventListener('keydown', onKey);

    root.querySelector('#bc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bc-clear').addEventListener('click', clearAll);
    root.querySelector('#bc-example').addEventListener('click', function () {
      monthSelect.value = '1';
      dayInput.value = '1';
      todayInput.value = '2026-12-06';
      calculateNow();
    });
    root.querySelector('#bc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'birthday-countdown-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
