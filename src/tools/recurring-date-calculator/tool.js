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

  function padNum(num) {
    return (num < 10 ? '0' : '') + String(num);
  }

  function formatParts(parsed) {
    return String(parsed.year) + '-' + padNum(parsed.month) + '-' + padNum(parsed.day);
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

  function addDaysParts(parsed, days) {
    var time = Date.UTC(parsed.year, parsed.month - 1, parsed.day) + days * 86400000;
    var next = new Date(time);
    return { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1, day: next.getUTCDate() };
  }

  function addStep(parsed, amount, unit) {
    if (unit === 'days') { return addDaysParts(parsed, amount); }
    if (unit === 'weeks') { return addDaysParts(parsed, amount * 7); }
    if (unit === 'months') { return addMonthsParts(parsed, amount); }
    if (unit === 'years') { return addMonthsParts(parsed, amount * 12); }
    throw new Error('Pick a repeat unit of days, weeks, months or years.');
  }

  function nextRecurringDates(startText, amount, unit, count) {
    var start = parseDateText(startText);
    if (!start) { throw new Error('Enter a valid start date.'); }
    var step = Number(amount);
    if (!isFinite(step) || Math.floor(step) !== step || step < 1 || step > 365) {
      throw new Error('Enter a repeat number from 1 to 365.');
    }
    if (unit !== 'days' && unit !== 'weeks' && unit !== 'months' && unit !== 'years') {
      throw new Error('Pick a repeat unit of days, weeks, months or years.');
    }
    var total = Number(count);
    if (!isFinite(total) || Math.floor(total) !== total || total < 1 || total > 12) {
      throw new Error('Enter how many dates to list, from 1 to 12.');
    }
    var dates = [];
    var current = start;
    for (var i = 0; i < total; i = i + 1) {
      current = addStep(current, step, unit);
      dates.push(formatParts(current));
    }
    return dates;
  }

  function recurringDatesText(startText, amount, unit, count) {
    var dates = nextRecurringDates(startText, amount, unit, count);
    return 'Next dates after ' + startText.trim() + ', every ' + amount + ' ' + unit + ': ' + dates.join(', ') + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateText: parseDateText, addStep: addStep, nextRecurringDates: nextRecurringDates, recurringDatesText: recurringDatesText };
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
    var root = document.querySelector('[data-tool-shell="recurring-date-calculator"]');
    if (!root) { return; }
    var startInput = root.querySelector('#rc-start');
    var everyInput = root.querySelector('#rc-every');
    var unitInput = root.querySelector('#rc-unit');
    var countInput = root.querySelector('#rc-count');
    var result = root.querySelector('#rc-result');
    var error = root.querySelector('#rc-error');
    var status = root.querySelector('#rc-status');
    if (!startInput || !everyInput || !unitInput || !countInput || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        if (startInput.value.trim() === '') {
          throw new Error('Pick a start date first.');
        }
        if (everyInput.value.trim() === '' || countInput.value.trim() === '') {
          throw new Error('Enter the repeat number and how many dates to list.');
        }
        result.textContent = recurringDatesText(startInput.value, everyInput.value, unitInput.value, countInput.value);
        status.textContent = 'Next dates listed.';
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    function clearAll() {
      startInput.value = '';
      everyInput.value = '';
      unitInput.value = 'weeks';
      countInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      startInput.focus();
    }

    startInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rc-calc').addEventListener('click', calcNow);
    root.querySelector('#rc-clear').addEventListener('click', clearAll);
    root.querySelector('#rc-example').addEventListener('click', function () {
      startInput.value = '2026-12-06';
      everyInput.value = '2';
      unitInput.value = 'weeks';
      countInput.value = '5';
      calcNow();
    });
    root.querySelector('#rc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'recurring-date-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
