(function () {
  'use strict';

  function isInteger(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
  }

  function parseDateTime(dateStr, timeStr) {
    if (typeof dateStr !== 'string' || typeof timeStr !== 'string') { return null; }
    var dateParts = dateStr.split('-');
    var timeParts = timeStr.split(':');
    if (dateParts.length !== 3 || timeParts.length < 2) { return null; }
    var year = Number(dateParts[0]);
    var month = Number(dateParts[1]);
    var day = Number(dateParts[2]);
    var hour = Number(timeParts[0]);
    var minute = Number(timeParts[1]);
    if (!isInteger(year) || !isInteger(month) || !isInteger(day) || !isInteger(hour) || !isInteger(minute)) { return null; }
    if (year < 1970 || year > 2100) { return null; }
    if (month < 1 || month > 12) { return null; }
    if (day < 1 || day > 31) { return null; }
    if (hour < 0 || hour > 23) { return null; }
    if (minute < 0 || minute > 59) { return null; }
    var wallMs = Date.UTC(year, month - 1, day, hour, minute);
    var check = new Date(wallMs);
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) { return null; }
    return { year: year, month: month, day: day, hour: hour, minute: minute, wallMs: wallMs };
  }

  function zoneOffsetMs(zone, utcMs) {
    var dtf = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23'
    });
    var parts = dtf.formatToParts(new Date(utcMs));
    var values = {};
    var i;
    for (i = 0; i < parts.length; i++) {
      values[parts[i].type] = parts[i].value;
    }
    var wallMs = Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day), Number(values.hour), Number(values.minute), Number(values.second));
    var offset = wallMs - utcMs;
    return Math.round(offset / 60000) * 60000;
  }

  function wallTimeToUtcMs(parsed, zone) {
    var guess = parsed.wallMs - zoneOffsetMs(zone, parsed.wallMs);
    var corrected = parsed.wallMs - zoneOffsetMs(zone, guess);
    return corrected;
  }

  function formatInZone(utcMs, zone) {
    var dtf = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    });
    var parts = dtf.formatToParts(new Date(utcMs));
    var values = {};
    var i;
    for (i = 0; i < parts.length; i++) {
      values[parts[i].type] = parts[i].value;
    }
    return values.hour + ':' + values.minute + ', ' + values.day + ' ' + values.month + ' ' + values.year;
  }

  function formatHours(value) {
    var rounded = Math.round(value * 100) / 100;
    if (rounded === Math.floor(rounded)) { return String(rounded); }
    return String(rounded);
  }

  function convertTimeZone(dateStr, timeStr, fromZone, toZone) {
    if (typeof fromZone !== 'string' || typeof toZone !== 'string') { return null; }
    if (fromZone === '' || toZone === '') { return null; }
    var parsed = parseDateTime(dateStr, timeStr);
    if (!parsed) { return null; }
    var utcMs;
    var fromOffset;
    var toOffset;
    try {
      fromOffset = zoneOffsetMs(fromZone, parsed.wallMs);
      utcMs = wallTimeToUtcMs(parsed, fromZone);
      toOffset = zoneOffsetMs(toZone, utcMs);
    } catch (e) {
      return null;
    }
    var hoursDiff = Math.abs((toOffset - fromOffset) / 3600000);
    return {
      fromText: formatInZone(utcMs, fromZone) + ' in ' + fromZone,
      toText: formatInZone(utcMs, toZone) + ' in ' + toZone,
      hoursDiff: Math.round(hoursDiff * 100) / 100,
      hoursDiffText: formatHours(hoursDiff) + ' hours difference',
      fromZone: fromZone,
      toZone: toZone
    };
  }

  function timeZoneVisual(data) {
    if (!data) { return null; }
    return {
      fromText: data.fromText,
      toText: data.toText,
      text: data.hoursDiffText
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertTimeZone: convertTimeZone, timeZoneVisual: timeZoneVisual, zoneOffsetMs: zoneOffsetMs, formatInZone: formatInZone };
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
    var root = document.querySelector('[data-tool-shell="time-zone-converter"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#tzc-date');
    var timeInput = root.querySelector('#tzc-time');
    var fromSelect = root.querySelector('#tzc-from');
    var toSelect = root.querySelector('#tzc-to');
    var result = root.querySelector('#tzc-result');
    var error = root.querySelector('#tzc-error');
    var status = root.querySelector('#tzc-status');
    var visualEmpty = root.querySelector('#tzc-visual-empty');
    var visualContent = root.querySelector('#tzc-visual-content');
    var visualText = root.querySelector('#tzc-visual-text');
    var visualFrom = root.querySelector('#tzc-visual-from');
    var visualTo = root.querySelector('#tzc-visual-to');
    if (!dateInput || !timeInput || !fromSelect || !toSelect || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualFrom || !visualTo) { return; }
    var lastData = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        visualFrom.textContent = '';
        visualTo.textContent = '';
        return;
      }
      var visual = timeZoneVisual(data);
      if (!visual) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = visual.text;
      visualFrom.textContent = visual.fromText;
      visualTo.textContent = visual.toText;
    }

    function convert() {
      error.textContent = '';
      status.textContent = '';
      if (dateInput.value === '' || timeInput.value === '') {
        error.textContent = 'Enter a date and a time first.';
        result.textContent = '';
        lastData = null;
        renderVisual(null);
        return;
      }
      var data = convertTimeZone(dateInput.value, timeInput.value, fromSelect.value, toSelect.value);
      if (!data) {
        error.textContent = 'That date or time is not valid. Enter a real date and time.';
        result.textContent = '';
        lastData = null;
        renderVisual(null);
        return;
      }
      lastData = data;
      result.textContent = data.fromText + ' is the same moment as ' + data.toText + '. ' + data.hoursDiffText + '.';
      renderVisual(data);
    }
    root.querySelector('#tzc-convert').addEventListener('click', convert);

    function clearAll() {
      dateInput.value = '';
      timeInput.value = '';
      fromSelect.value = 'UTC';
      toSelect.value = 'Asia/Karachi';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastData = null;
      renderVisual(null);
      dateInput.focus();
    }
    root.querySelector('#tzc-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); convert(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    dateInput.addEventListener('keydown', onKey);
    timeInput.addEventListener('keydown', onKey);
    fromSelect.addEventListener('keydown', onKey);
    toSelect.addEventListener('keydown', onKey);

    root.querySelector('#tzc-example').addEventListener('click', function () {
      dateInput.value = '2026-12-06';
      timeInput.value = '12:00';
      fromSelect.value = 'Asia/Karachi';
      toSelect.value = 'UTC';
      convert();
    });
    root.querySelector('#tzc-copy').addEventListener('click', function () {
      if (!lastData) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastData.fromText + ' is the same moment as ' + lastData.toText + '. ' + lastData.hoursDiffText + '.', status, 'Result copied.');
    });
    root.querySelector('#tzc-download').addEventListener('click', function () {
      if (!lastData) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastData.fromText + ' is the same moment as ' + lastData.toText + '. ' + lastData.hoursDiffText + '.\n', 'time-zone-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
