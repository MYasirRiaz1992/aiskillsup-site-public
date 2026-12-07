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

  function parseTimeText(text) {
    if (typeof text !== 'string' || text === '') { return { hour: 12, minute: 0 }; }
    var parts = text.split(':');
    if (parts.length < 2) { return null; }
    var hour = Number(parts[0]);
    var minute = Number(parts[1]);
    if (isNaN(hour) || isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) { return null; }
    return { hour: hour, minute: minute };
  }

  function padTwo(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function formatLongDate(parts) {
    return parts.day + ' ' + MONTH_NAMES[parts.month - 1] + ' ' + parts.year;
  }

  // The Julian date counts days from noon on 1 January 4713 BC. A Unix day
  // count starts at 1 January 1970, which is Julian date 2440587.5, so the
  // Julian date is the Unix day count plus 2440587.5.
  function toJulianDate(dateText, timeText) {
    var dateParts = parseDateText(dateText);
    if (!dateParts) { throw new Error('Enter a valid date.'); }
    var timeParts = parseTimeText(timeText);
    if (!timeParts) { throw new Error('Enter a valid time.'); }
    var ms = Date.UTC(dateParts.year, dateParts.month - 1, dateParts.day, timeParts.hour, timeParts.minute);
    return ms / 86400000 + 2440587.5;
  }

  function fromJulianDate(jd) {
    if (typeof jd !== 'number' || isNaN(jd) || !isFinite(jd)) { throw new Error('Enter a valid Julian date.'); }
    var ms = (jd - 2440587.5) * 86400000;
    var built = new Date(ms);
    return { year: built.getUTCFullYear(), month: built.getUTCMonth() + 1, day: built.getUTCDate(), hour: built.getUTCHours(), minute: built.getUTCMinutes() };
  }

  function formatJd(n) {
    var s = n.toFixed(4);
    while (s.indexOf('.') !== -1 && s.charAt(s.length - 1) === '0') { s = s.slice(0, -1); }
    if (s.charAt(s.length - 1) === '.') { s = s + '0'; }
    return s;
  }

  function resultText(dateText, timeText) {
    var jd = toJulianDate(dateText, timeText);
    var mjd = jd - 2400000.5;
    var dateParts = parseDateText(dateText);
    var timeParts = parseTimeText(timeText);
    return padTwo(timeParts.hour) + ':' + padTwo(timeParts.minute) + ' UTC on ' + formatLongDate(dateParts) + ' is Julian date ' + formatJd(jd) + '. The Modified Julian Date is ' + formatJd(mjd) + '.';
  }

  function julianVisual(dateText, timeText) {
    var jd;
    try { jd = toJulianDate(dateText, timeText); } catch (e) { return null; }
    var mjd = jd - 2400000.5;
    var unixDays = jd - 2440587.5;
    var bars = [];
    bars.push({ label: 'Julian date: ' + formatJd(jd), value: jd, width: 100 });
    bars.push({ label: 'Modified Julian Date: ' + formatJd(mjd), value: mjd, width: mjd / jd * 100 });
    bars.push({ label: 'Days since 1 January 1970: ' + formatJd(unixDays), value: unixDays, width: unixDays / jd * 100 });
    return {
      bars: bars,
      text: 'The Julian date is ' + formatJd(jd) + ' and the Modified Julian Date is ' + formatJd(mjd) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateText: parseDateText, parseTimeText: parseTimeText, toJulianDate: toJulianDate, fromJulianDate: fromJulianDate, resultText: resultText, julianVisual: julianVisual };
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
    var root = document.querySelector('[data-tool-shell="julian-date-converter"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#jd-date');
    var timeInput = root.querySelector('#jd-time');
    var result = root.querySelector('#jd-result');
    var error = root.querySelector('#jd-error');
    var status = root.querySelector('#jd-status');
    var visualEmpty = root.querySelector('#jd-visual-empty');
    var visualContent = root.querySelector('#jd-visual-content');
    var visualText = root.querySelector('#jd-visual-text');
    var visualBars = root.querySelector('#jd-visual-bars');
    if (!dateInput || !timeInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'jd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'jd-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (dateInput.value.trim() === '') {
        error.textContent = 'Enter a date first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(dateInput.value, timeInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(julianVisual(dateInput.value, timeInput.value));
    }

    function clearAll() {
      dateInput.value = '';
      timeInput.value = '12:00';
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
    bindKeys(timeInput);

    root.querySelector('#jd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#jd-clear').addEventListener('click', clearAll);
    root.querySelector('#jd-example').addEventListener('click', function () {
      dateInput.value = '2026-12-06';
      timeInput.value = '12:00';
      calculateNow();
    });
    root.querySelector('#jd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#jd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'julian-date-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
