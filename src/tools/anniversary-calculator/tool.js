(function () {
  'use strict';

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function parseDateText(text) {
    if (typeof text !== 'string') { return null; }
    var parts = text.split('-');
    if (parts.length !== 3 || parts[0].length !== 4) { return null; }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (isNaN(year) || isNaN(month) || isNaN(day)) { return null; }
    if (month < 1 || month > 12 || day < 1 || day > 31) { return null; }
    var built = new Date(Date.UTC(year, month - 1, day));
    if (built.getUTCFullYear() !== year || built.getUTCMonth() !== month - 1 || built.getUTCDate() !== day) { return null; }
    return { year: year, month: month, day: day };
  }

  function daysInMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
  }

  function ordinal(n) {
    var lastTwo = n % 100;
    if (lastTwo >= 11 && lastTwo <= 13) { return n + 'th'; }
    var lastOne = n % 10;
    if (lastOne === 1) { return n + 'st'; }
    if (lastOne === 2) { return n + 'nd'; }
    if (lastOne === 3) { return n + 'rd'; }
    return n + 'th';
  }

  function formatLongDate(parts) {
    return parts.day + ' ' + MONTH_NAMES[parts.month - 1] + ' ' + parts.year;
  }

  // Counts full calendar years, then full months, then the days left over.
  // Borrows days from the month before the end month when the end day is
  // smaller than the start day, and borrows months when the count goes low.
  function anniversaryBetween(startText, endText) {
    var start = parseDateText(startText);
    var end = parseDateText(endText);
    if (!start) { throw new Error('Enter a valid start date.'); }
    if (!end) { throw new Error('Enter a valid end date.'); }
    var startMs = Date.UTC(start.year, start.month - 1, start.day);
    var endMs = Date.UTC(end.year, end.month - 1, end.day);
    if (endMs < startMs) { throw new Error('The end date must be on or after the start date.'); }
    var years = end.year - start.year;
    var months = end.month - start.month;
    var days = end.day - start.day;
    if (days < 0) {
      months = months - 1;
      var prevMonth = end.month - 1;
      var prevYear = end.year;
      if (prevMonth < 1) { prevMonth = 12; prevYear = prevYear - 1; }
      days = days + daysInMonth(prevYear, prevMonth);
    }
    if (months < 0) { months = months + 12; years = years - 1; }
    var totalDays = Math.round((endMs - startMs) / 86400000);
    var nextNumber = years + 1;
    var nextYear = start.year + nextNumber;
    var nextDay = start.day;
    var dim = daysInMonth(nextYear, start.month);
    if (nextDay > dim) { nextDay = dim; }
    var nextParts = { year: nextYear, month: start.month, day: nextDay };
    var nextMs = Date.UTC(nextYear, start.month - 1, nextDay);
    var daysToNext = Math.round((nextMs - endMs) / 86400000);
    return { years: years, months: months, days: days, totalDays: totalDays, nextNumber: nextNumber, nextDateText: formatLongDate(nextParts), daysToNext: daysToNext };
  }

  function resultText(startText, endText) {
    var found = anniversaryBetween(startText, endText);
    var start = parseDateText(startText);
    var end = parseDateText(endText);
    return 'From ' + formatLongDate(start) + ' to ' + formatLongDate(end) + ' is ' + found.years + ' years, ' + found.months + ' months and ' + found.days + ' days. That is ' + found.totalDays + ' days in total. The ' + ordinal(found.nextNumber) + ' anniversary falls on ' + found.nextDateText + ', in ' + found.daysToNext + ' days.';
  }

  function anniversaryVisual(startText, endText) {
    var found;
    try { found = anniversaryBetween(startText, endText); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Full years: ' + found.years + ' of ' + found.nextNumber, value: found.years, width: found.years / found.nextNumber * 100 });
    bars.push({ label: 'Total days: ' + found.totalDays, value: found.totalDays, width: 100 });
    bars.push({ label: 'Days until the next anniversary: ' + found.daysToNext, value: found.daysToNext, width: found.daysToNext > 365 ? 100 : found.daysToNext / 365 * 100 });
    return {
      bars: bars,
      text: 'From the start date to the end date is ' + found.years + ' years, ' + found.months + ' months and ' + found.days + ' days. The ' + ordinal(found.nextNumber) + ' anniversary falls on ' + found.nextDateText + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateText: parseDateText, anniversaryBetween: anniversaryBetween, resultText: resultText, anniversaryVisual: anniversaryVisual };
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
    var root = document.querySelector('[data-tool-shell="anniversary-calculator"]');
    if (!root) { return; }
    var startInput = root.querySelector('#ac-start');
    var endInput = root.querySelector('#ac-end');
    var result = root.querySelector('#ac-result');
    var error = root.querySelector('#ac-error');
    var status = root.querySelector('#ac-status');
    var visualEmpty = root.querySelector('#ac-visual-empty');
    var visualContent = root.querySelector('#ac-visual-content');
    var visualText = root.querySelector('#ac-visual-text');
    var visualBars = root.querySelector('#ac-visual-bars');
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
        track.setAttribute('class', 'ac-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ac-visual-fill');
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
        error.textContent = 'Enter the start date and the end date first.';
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
      renderVisual(anniversaryVisual(startInput.value, endInput.value));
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

    root.querySelector('#ac-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ac-clear').addEventListener('click', clearAll);
    root.querySelector('#ac-example').addEventListener('click', function () {
      startInput.value = '2020-06-15';
      endInput.value = '2026-12-06';
      calculateNow();
    });
    root.querySelector('#ac-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ac-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'anniversary-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
