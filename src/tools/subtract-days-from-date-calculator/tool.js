(function () {
  'use strict';

  function isInteger(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
  }

  function padTwo(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function formatDate(year, month, day) {
    var yearText = String(year);
    while (yearText.length < 4) { yearText = '0' + yearText; }
    return yearText + '-' + padTwo(month) + '-' + padTwo(day);
  }

  function parseDate(dateStr) {
    if (typeof dateStr !== 'string') { return null; }
    var parts = dateStr.split('-');
    if (parts.length !== 3) { return null; }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (!isInteger(year) || !isInteger(month) || !isInteger(day)) { return null; }
    if (year < 1900 || year > 2100) { return null; }
    if (month < 1 || month > 12) { return null; }
    if (day < 1 || day > 31) { return null; }
    var ms = Date.UTC(year, month - 1, day);
    var check = new Date(ms);
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) { return null; }
    return { year: year, month: month, day: day, ms: ms };
  }

  function subtractDays(dateStr, days) {
    if (!isInteger(days) || days < 0) {
      throw new Error('Days to subtract must be a whole number of zero or more.');
    }
    var parsed = parseDate(dateStr);
    if (!parsed) {
      throw new Error('Enter a real date first.');
    }
    var result = new Date(parsed.ms - days * 86400000);
    return formatDate(result.getUTCFullYear(), result.getUTCMonth() + 1, result.getUTCDate());
  }

  function resultText(dateStr, days) {
    var out = subtractDays(dateStr, days);
    return dateStr + ' minus ' + days + ' days is ' + out + '.';
  }

  function toolVisual(dateStr, days) {
    var parsed = parseDate(dateStr);
    if (!parsed) { return null; }
    if (!isInteger(days) || days < 0) { return null; }
    var out;
    try { out = subtractDays(dateStr, days); } catch (e) { return null; }
    var outParts = out.split('-');
    var outDay = Number(outParts[2]);
    var bars = [];
    bars.push({ label: 'Days subtracted: ' + days, value: days, width: days === 0 ? 0 : 100 });
    bars.push({ label: 'Day of the month at the start: ' + parsed.day, value: parsed.day, width: parsed.day / 31 * 100 });
    bars.push({ label: 'Day of the month at the result: ' + outDay, value: outDay, width: outDay / 31 * 100 });
    return {
      bars: bars,
      text: dateStr + ' minus ' + days + ' days is ' + out + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDate: parseDate, subtractDays: subtractDays, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="subtract-days-from-date-calculator"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#sd-date');
    var daysInput = root.querySelector('#sd-days');
    var result = root.querySelector('#sd-result');
    var error = root.querySelector('#sd-error');
    var status = root.querySelector('#sd-status');
    var visualEmpty = root.querySelector('#sd-visual-empty');
    var visualContent = root.querySelector('#sd-visual-content');
    var visualText = root.querySelector('#sd-visual-text');
    var visualBars = root.querySelector('#sd-visual-bars');
    if (!dateInput || !daysInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'sd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'sd-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (dateInput.value === '' || daysInput.value.trim() === '') {
        error.textContent = 'Enter a date and the days to subtract first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var days = Number(daysInput.value);
      var text;
      try { text = resultText(dateInput.value, days); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(dateInput.value, days));
    }

    function clearAll() {
      dateInput.value = '';
      daysInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      dateInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(dateInput);
    bindKeys(daysInput);

    root.querySelector('#sd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sd-clear').addEventListener('click', clearAll);
    root.querySelector('#sd-example').addEventListener('click', function () {
      dateInput.value = '2026-01-31';
      daysInput.value = '30';
      calculateNow();
    });
    root.querySelector('#sd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'subtract-days-from-date-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
