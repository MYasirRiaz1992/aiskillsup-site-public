(function () {
  'use strict';

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function isInteger(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
  }

  function pad2(value) {
    return value < 10 ? '0' + value : String(value);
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
    return { year: year, month: month, day: day, weekday: check.getUTCDay() };
  }

  function formatDate(dateStr) {
    var parsed = parseDate(dateStr);
    if (!parsed) {
      throw new Error('Enter a real date, for example 2026-12-06.');
    }
    var iso = parsed.year + '-' + pad2(parsed.month) + '-' + pad2(parsed.day);
    var ddmmyyyy = pad2(parsed.day) + '/' + pad2(parsed.month) + '/' + parsed.year;
    var mmddyyyy = pad2(parsed.month) + '/' + pad2(parsed.day) + '/' + parsed.year;
    var longForm = MONTH_NAMES[parsed.month - 1] + ' ' + parsed.day + ', ' + parsed.year;
    var shortForm = pad2(parsed.day) + ' ' + MONTH_SHORT[parsed.month - 1] + ' ' + parsed.year;
    var dayAndDate = WEEKDAY_NAMES[parsed.weekday] + ', ' + longForm;
    return { iso: iso, ddmmyyyy: ddmmyyyy, mmddyyyy: mmddyyyy, longForm: longForm, shortForm: shortForm, dayAndDate: dayAndDate };
  }

  function resultText(dateStr) {
    var formats = formatDate(dateStr);
    return 'ISO: ' + formats.iso + '. DD/MM/YYYY: ' + formats.ddmmyyyy + '. MM/DD/YYYY: ' + formats.mmddyyyy + '. Long form: ' + formats.longForm + '. Short form: ' + formats.shortForm + '. Day and date: ' + formats.dayAndDate + '.';
  }

  function toolVisual(dateStr) {
    var formats;
    try { formats = formatDate(dateStr); } catch (e) { return null; }
    var items = [
      { label: 'ISO: ' + formats.iso, value: formats.iso.length },
      { label: 'DD/MM/YYYY: ' + formats.ddmmyyyy, value: formats.ddmmyyyy.length },
      { label: 'MM/DD/YYYY: ' + formats.mmddyyyy, value: formats.mmddyyyy.length },
      { label: 'Long form: ' + formats.longForm, value: formats.longForm.length },
      { label: 'Short form: ' + formats.shortForm, value: formats.shortForm.length },
      { label: 'Day and date: ' + formats.dayAndDate, value: formats.dayAndDate.length }
    ];
    var max = 0;
    items.forEach(function (item) { if (item.value > max) { max = item.value; } });
    var bars = items.map(function (item) {
      return { label: item.label, value: item.value, width: item.value / max * 100 };
    });
    return { bars: bars, text: resultText(dateStr) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatDate: formatDate, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="date-format-converter"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#df-date');
    var result = root.querySelector('#df-result');
    var error = root.querySelector('#df-error');
    var status = root.querySelector('#df-status');
    var visualEmpty = root.querySelector('#df-visual-empty');
    var visualContent = root.querySelector('#df-visual-content');
    var visualText = root.querySelector('#df-visual-text');
    var visualBars = root.querySelector('#df-visual-bars');
    if (!dateInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'df-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'df-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (dateInput.value === '') {
        error.textContent = 'Enter a date first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(dateInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(dateInput.value));
    }

    function clearAll() {
      dateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      dateInput.focus();
    }

    dateInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#df-calculate').addEventListener('click', calculateNow);
    root.querySelector('#df-clear').addEventListener('click', clearAll);
    root.querySelector('#df-example').addEventListener('click', function () {
      dateInput.value = '2026-12-06';
      calculateNow();
    });
    root.querySelector('#df-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#df-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'date-format-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
