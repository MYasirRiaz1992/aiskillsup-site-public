(function () {
  'use strict';

  function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }

  function parseDateText(text) {
    if (typeof text !== 'string') { return null; }
    var trimmed = text.trim();
    var parts = trimmed.split('-');
    if (parts.length !== 3) { return null; }
    if (parts[0].length !== 4 || parts[1].length !== 2 || parts[2].length !== 2) { return null; }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (!isFinite(year) || !isFinite(month) || !isFinite(day)) { return null; }
    if (month < 1 || month > 12 || day < 1 || day > 31) { return null; }
    var check = new Date(Date.UTC(year, month - 1, day));
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) { return null; }
    return { year: year, month: month, day: day };
  }

  function dayOfYear(dateText) {
    var parsed = parseDateText(dateText);
    if (!parsed) { throw new Error('Enter a valid date.'); }
    var start = Date.UTC(parsed.year, 0, 1);
    var given = Date.UTC(parsed.year, parsed.month - 1, parsed.day);
    return Math.round((given - start) / 86400000) + 1;
  }

  function daysInYear(year) {
    return isLeapYear(year) ? 366 : 365;
  }

  function daysLeftInYear(dateText) {
    var parsed = parseDateText(dateText);
    if (!parsed) { throw new Error('Enter a valid date.'); }
    return daysInYear(parsed.year) - dayOfYear(dateText);
  }

  function dayOfYearText(dateText) {
    var parsed = parseDateText(dateText);
    if (!parsed) { throw new Error('Enter a valid date.'); }
    var num = dayOfYear(dateText);
    var total = daysInYear(parsed.year);
    var left = total - num;
    var leapText = isLeapYear(parsed.year) ? 'a leap year' : 'not a leap year';
    return dateText.trim() + ' is day ' + num + ' of ' + total + ' in ' + parsed.year + '. ' + parsed.year + ' is ' + leapText + '. There are ' + left + ' days left in the year.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isLeapYear: isLeapYear, parseDateText: parseDateText, dayOfYear: dayOfYear, daysInYear: daysInYear, daysLeftInYear: daysLeftInYear, dayOfYearText: dayOfYearText };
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
    var root = document.querySelector('[data-tool-shell="day-of-year-calculator"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#dy-date');
    var result = root.querySelector('#dy-result');
    var error = root.querySelector('#dy-error');
    var status = root.querySelector('#dy-status');
    if (!dateInput || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        if (dateInput.value.trim() === '') {
          throw new Error('Pick a date first.');
        }
        result.textContent = dayOfYearText(dateInput.value);
        status.textContent = 'Day of year found.';
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    function clearAll() {
      dateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      dateInput.focus();
    }

    dateInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dy-calc').addEventListener('click', calcNow);
    root.querySelector('#dy-clear').addEventListener('click', clearAll);
    root.querySelector('#dy-example').addEventListener('click', function () {
      dateInput.value = '2026-12-06';
      calcNow();
    });
    root.querySelector('#dy-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dy-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'day-of-year-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
