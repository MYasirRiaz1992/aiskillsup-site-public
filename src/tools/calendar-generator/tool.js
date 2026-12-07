(function () {
  'use strict';

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WEEKDAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  function isInteger(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
  }

  function calendarGrid(year, month) {
    if (!isInteger(year) || year < 1 || year > 9999) {
      throw new Error('Enter a whole year between 1 and 9999.');
    }
    if (!isInteger(month) || month < 1 || month > 12) {
      throw new Error('Enter a month between 1 and 12.');
    }
    var firstDay = new Date(Date.UTC(year, month - 1, 1));
    var firstWeekday = (firstDay.getUTCDay() + 6) % 7;
    var daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
    var weeks = [];
    var week = [];
    var i;
    for (i = 0; i < firstWeekday; i++) { week.push(0); }
    var day;
    for (day = 1; day <= daysInMonth; day++) {
      week.push(day);
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }
    if (week.length > 0) {
      while (week.length < 7) { week.push(0); }
      weeks.push(week);
    }
    return { firstWeekday: firstWeekday, daysInMonth: daysInMonth, weeks: weeks };
  }

  function resultText(year, month) {
    var grid = calendarGrid(year, month);
    return MONTH_NAMES[month - 1] + ' ' + year + ' has ' + grid.daysInMonth + ' days and starts on a ' + WEEKDAY_NAMES[grid.firstWeekday] + '.';
  }

  function toolVisual(year, month) {
    var text;
    try { text = resultText(year, month); } catch (e) { return null; }
    return { text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calendarGrid: calendarGrid, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="calendar-generator"]');
    if (!root) { return; }
    var monthSelect = root.querySelector('#cg-month');
    var yearInput = root.querySelector('#cg-year');
    var result = root.querySelector('#cg-result');
    var error = root.querySelector('#cg-error');
    var status = root.querySelector('#cg-status');
    var visualEmpty = root.querySelector('#cg-visual-empty');
    var visualContent = root.querySelector('#cg-visual-content');
    var visualText = root.querySelector('#cg-visual-text');
    var calendarBox = root.querySelector('#cg-calendar');
    if (!monthSelect || !yearInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !calendarBox) { return; }

    function renderVisual(year, month) {
      var grid;
      try { grid = calendarGrid(year, month); } catch (e) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = resultText(year, month);
      while (calendarBox.firstChild) { calendarBox.removeChild(calendarBox.firstChild); }
      var table = document.createElement('table');
      var head = document.createElement('thead');
      var headRow = document.createElement('tr');
      WEEKDAY_NAMES.forEach(function (name) {
        var cell = document.createElement('th');
        cell.textContent = name.slice(0, 3);
        headRow.appendChild(cell);
      });
      head.appendChild(headRow);
      table.appendChild(head);
      var body = document.createElement('tbody');
      grid.weeks.forEach(function (week) {
        var row = document.createElement('tr');
        week.forEach(function (day) {
          var cell = document.createElement('td');
          cell.textContent = day === 0 ? '' : String(day);
          row.appendChild(cell);
        });
        body.appendChild(row);
      });
      table.appendChild(body);
      calendarBox.appendChild(table);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (yearInput.value.trim() === '') {
        error.textContent = 'Enter a year first.';
        result.textContent = '';
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      var year = Number(yearInput.value);
      var month = Number(monthSelect.value);
      var text;
      try { text = resultText(year, month); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      result.textContent = text;
      renderVisual(year, month);
    }

    function clearAll() {
      monthSelect.value = '1';
      yearInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      visualEmpty.hidden = false;
      visualContent.hidden = true;
      yearInput.focus();
    }

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    monthSelect.addEventListener('keydown', onKey);
    yearInput.addEventListener('keydown', onKey);

    root.querySelector('#cg-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cg-clear').addEventListener('click', clearAll);
    root.querySelector('#cg-example').addEventListener('click', function () {
      monthSelect.value = '12';
      yearInput.value = '2026';
      calculateNow();
    });
    root.querySelector('#cg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'calendar-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
