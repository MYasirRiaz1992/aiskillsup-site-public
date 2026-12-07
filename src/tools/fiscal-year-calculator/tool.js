(function () {
  'use strict';

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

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

  function padNum(num) {
    return (num < 10 ? '0' : '') + String(num);
  }

  function formatDateParts(year, month, day) {
    return String(year) + '-' + padNum(month) + '-' + padNum(day);
  }

  function lastDayOfMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
  }

  function fiscalYear(dateText, startMonth) {
    var parsed = parseDateText(dateText);
    if (!parsed) { throw new Error('Enter a valid date.'); }
    var start = Number(startMonth);
    if (!isFinite(start) || start < 1 || start > 12 || Math.floor(start) !== start) {
      throw new Error('Pick a start month from 1 to 12.');
    }
    if (start === 1) { return parsed.year; }
    if (parsed.month >= start) { return parsed.year + 1; }
    return parsed.year;
  }

  function fiscalYearStart(dateText, startMonth) {
    var fy = fiscalYear(dateText, startMonth);
    var start = Number(startMonth);
    var startYear = start === 1 ? fy : fy - 1;
    return formatDateParts(startYear, start, 1);
  }

  function fiscalYearEnd(dateText, startMonth) {
    var fy = fiscalYear(dateText, startMonth);
    var start = Number(startMonth);
    var startYear = start === 1 ? fy : fy - 1;
    var endYear = start === 1 ? fy : startYear + 1;
    var endMonth = start === 1 ? 12 : start - 1;
    var endDay = lastDayOfMonth(endYear, endMonth);
    return formatDateParts(endYear, endMonth, endDay);
  }

  function fiscalYearText(dateText, startMonth) {
    var parsed = parseDateText(dateText);
    if (!parsed) { throw new Error('Enter a valid date.'); }
    var fy = fiscalYear(dateText, startMonth);
    var start = Number(startMonth);
    var startName = MONTH_NAMES[start - 1];
    var startText = fiscalYearStart(dateText, startMonth);
    var endText = fiscalYearEnd(dateText, startMonth);
    return dateText.trim() + ' falls in fiscal year ' + fy + ', with a fiscal year starting in ' + startName + '. The fiscal year runs from ' + startText + ' to ' + endText + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateText: parseDateText, fiscalYear: fiscalYear, fiscalYearStart: fiscalYearStart, fiscalYearEnd: fiscalYearEnd, fiscalYearText: fiscalYearText };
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
    var root = document.querySelector('[data-tool-shell="fiscal-year-calculator"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#fy-date');
    var startInput = root.querySelector('#fy-start');
    var result = root.querySelector('#fy-result');
    var error = root.querySelector('#fy-error');
    var status = root.querySelector('#fy-status');
    if (!dateInput || !startInput || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        if (dateInput.value.trim() === '') {
          throw new Error('Pick a date first.');
        }
        result.textContent = fiscalYearText(dateInput.value, startInput.value);
        status.textContent = 'Fiscal year found.';
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    function clearAll() {
      dateInput.value = '';
      startInput.value = '10';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      dateInput.focus();
    }

    dateInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fy-calc').addEventListener('click', calcNow);
    root.querySelector('#fy-clear').addEventListener('click', clearAll);
    root.querySelector('#fy-example').addEventListener('click', function () {
      dateInput.value = '2026-12-06';
      startInput.value = '10';
      calcNow();
    });
    root.querySelector('#fy-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fy-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'fiscal-year-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
