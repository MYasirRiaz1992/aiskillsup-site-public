(function () {
  'use strict';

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

  function lastDayOfMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
  }

  function addMonthsParts(parsed, months) {
    var total = (parsed.year * 12 + (parsed.month - 1)) + months;
    var year = Math.floor(total / 12);
    var month = (total % 12) + 1;
    var day = Math.min(parsed.day, lastDayOfMonth(year, month));
    return { year: year, month: month, day: day };
  }

  function toTime(parsed) {
    return Date.UTC(parsed.year, parsed.month - 1, parsed.day);
  }

  function monthsBetween(startText, endText) {
    var start = parseDateText(startText);
    var end = parseDateText(endText);
    if (!start || !end) { throw new Error('Enter two valid dates.'); }
    if (toTime(end) < toTime(start)) { throw new Error('The end date must be on or after the start date.'); }
    var months = (end.year - start.year) * 12 + (end.month - start.month);
    if (end.day < start.day) { months = months - 1; }
    return months;
  }

  function monthsBetweenDetail(startText, endText) {
    var months = monthsBetween(startText, endText);
    var start = parseDateText(startText);
    var end = parseDateText(endText);
    var anchor = addMonthsParts(start, months);
    var days = Math.round((toTime(end) - toTime(anchor)) / 86400000);
    return { months: months, days: days };
  }

  function monthsBetweenText(startText, endText) {
    var detail = monthsBetweenDetail(startText, endText);
    var text = 'From ' + startText.trim() + ' to ' + endText.trim() + ' there are ' + detail.months + ' full months';
    if (detail.days > 0) {
      text = text + ' and ' + detail.days + ' extra days';
    }
    return text + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateText: parseDateText, addMonthsParts: addMonthsParts, monthsBetween: monthsBetween, monthsBetweenDetail: monthsBetweenDetail, monthsBetweenText: monthsBetweenText };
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
    var root = document.querySelector('[data-tool-shell="months-between-dates-calculator"]');
    if (!root) { return; }
    var startInput = root.querySelector('#mb-start');
    var endInput = root.querySelector('#mb-end');
    var result = root.querySelector('#mb-result');
    var error = root.querySelector('#mb-error');
    var status = root.querySelector('#mb-status');
    if (!startInput || !endInput || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        if (startInput.value.trim() === '' || endInput.value.trim() === '') {
          throw new Error('Pick both dates first.');
        }
        result.textContent = monthsBetweenText(startInput.value, endInput.value);
        status.textContent = 'Months counted.';
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    function clearAll() {
      startInput.value = '';
      endInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      startInput.focus();
    }

    startInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mb-calc').addEventListener('click', calcNow);
    root.querySelector('#mb-clear').addEventListener('click', clearAll);
    root.querySelector('#mb-example').addEventListener('click', function () {
      startInput.value = '2026-01-15';
      endInput.value = '2026-12-15';
      calcNow();
    });
    root.querySelector('#mb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'months-between-dates-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
