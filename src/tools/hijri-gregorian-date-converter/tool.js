(function () {
  'use strict';

  var GREGORIAN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var HIJRI_MONTHS = ['Muharram', 'Safar', 'Rabi al-awwal', 'Rabi al-thani', 'Jumada al-ula', 'Jumada al-akhirah', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhul-Qadah', 'Dhul-Hijjah'];

  function isInteger(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
  }

  function islamicToJD(year, month, day) {
    return day + Math.ceil(29.5 * (month - 1)) + (year - 1) * 354 + Math.floor((3 + 11 * year) / 30) + 1948439.5 - 1;
  }

  function jdToGregorian(jd) {
    var z = Math.floor(jd + 0.5);
    var a = z;
    if (z >= 2299161) {
      var alpha = Math.floor((z - 1867216.25) / 36524.25);
      a = z + 1 + alpha - Math.floor(alpha / 4);
    }
    var b = a + 1524;
    var c = Math.floor((b - 122.1) / 365.25);
    var d = Math.floor(365.25 * c);
    var e = Math.floor((b - d) / 30.6001);
    var day = b - d - Math.floor(30.6001 * e);
    var month = e < 14 ? e - 1 : e - 13;
    var year = month > 2 ? c - 4716 : c - 4715;
    return { year: year, month: month, day: day };
  }

  function gregorianToJD(year, month, day) {
    return Date.UTC(year, month - 1, day) / 86400000 + 2440587.5;
  }

  function hijriMonthLength(year, month) {
    if (month === 12) {
      return Math.round(islamicToJD(year + 1, 1, 1) - islamicToJD(year, month, 1));
    }
    return Math.round(islamicToJD(year, month + 1, 1) - islamicToJD(year, month, 1));
  }

  function hijriToGregorian(hYear, hMonth, hDay) {
    if (!isInteger(hYear) || hYear < 1 || hYear > 2000) {
      throw new Error('Enter a whole Hijri year between 1 and 2000.');
    }
    if (!isInteger(hMonth) || hMonth < 1 || hMonth > 12) {
      throw new Error('Enter a Hijri month between 1 and 12.');
    }
    if (!isInteger(hDay) || hDay < 1 || hDay > 30) {
      throw new Error('Enter a Hijri day between 1 and 30.');
    }
    if (hDay > hijriMonthLength(hYear, hMonth)) {
      throw new Error('That Hijri month has only ' + hijriMonthLength(hYear, hMonth) + ' days.');
    }
    return jdToGregorian(islamicToJD(hYear, hMonth, hDay));
  }

  function parseGregorianDate(dateStr) {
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
    var check = new Date(Date.UTC(year, month - 1, day));
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) { return null; }
    return { year: year, month: month, day: day };
  }

  function gregorianToHijri(gYear, gMonth, gDay) {
    var parsed = parseGregorianDate(gYear + '-' + gMonth + '-' + gDay);
    if (!parsed) {
      throw new Error('Enter a real Gregorian date between 1900 and 2100.');
    }
    var jd = gregorianToJD(parsed.year, parsed.month, parsed.day);
    var year = Math.floor((30 * (jd - 1948439.5) + 10646) / 10631);
    var month = Math.min(12, Math.ceil((jd - (29 + islamicToJD(year, 1, 1))) / 29.5) + 1);
    var day = Math.floor(jd - islamicToJD(year, month, 1) + 1);
    return { year: year, month: month, day: day };
  }

  function gregorianToHijriFromString(dateStr) {
    var parsed = parseGregorianDate(dateStr);
    if (!parsed) {
      throw new Error('Enter a real Gregorian date between 1900 and 2100.');
    }
    return gregorianToHijri(parsed.year, parsed.month, parsed.day);
  }

  function formatGregorian(date) {
    return date.day + ' ' + GREGORIAN_MONTHS[date.month - 1] + ' ' + date.year;
  }

  function formatHijri(date) {
    return date.day + ' ' + HIJRI_MONTHS[date.month - 1] + ' ' + date.year;
  }

  var TABULAR_NOTE = ' This uses the tabular calendar, so the real start of a Hijri month may differ by a day.';

  function resultText(direction, first, second, third) {
    if (direction === 'hijri-to-gregorian') {
      var greg = hijriToGregorian(first, second, third);
      return formatHijri({ year: first, month: second, day: third }) + ' is ' + formatGregorian(greg) + ' in the Gregorian calendar.' + TABULAR_NOTE;
    }
    if (direction === 'gregorian-to-hijri') {
      var hijri = gregorianToHijriFromString(first);
      var parsed = parseGregorianDate(first);
      return formatGregorian(parsed) + ' is ' + formatHijri(hijri) + ' in the Hijri calendar.' + TABULAR_NOTE;
    }
    throw new Error('Pick a conversion direction first.');
  }

  function toolVisual(direction, first, second, third) {
    var text;
    try { text = resultText(direction, first, second, third); } catch (e) { return null; }
    var bars = [];
    if (direction === 'hijri-to-gregorian') {
      var greg = hijriToGregorian(first, second, third);
      bars.push({ label: 'Hijri day: ' + third, value: third, width: third / 30 * 100 });
      bars.push({ label: 'Gregorian day: ' + greg.day, value: greg.day, width: greg.day / 31 * 100 });
    } else {
      var hijri = gregorianToHijriFromString(first);
      var parsed = parseGregorianDate(first);
      bars.push({ label: 'Gregorian day: ' + parsed.day, value: parsed.day, width: parsed.day / 31 * 100 });
      bars.push({ label: 'Hijri day: ' + hijri.day, value: hijri.day, width: hijri.day / 30 * 100 });
    }
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { islamicToJD: islamicToJD, hijriToGregorian: hijriToGregorian, gregorianToHijri: gregorianToHijri, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="hijri-gregorian-date-converter"]');
    if (!root) { return; }
    var directionSelect = root.querySelector('#hg-direction');
    var dateInput = root.querySelector('#hg-date');
    var yearInput = root.querySelector('#hg-year');
    var monthInput = root.querySelector('#hg-month');
    var dayInput = root.querySelector('#hg-day');
    var result = root.querySelector('#hg-result');
    var error = root.querySelector('#hg-error');
    var status = root.querySelector('#hg-status');
    var visualEmpty = root.querySelector('#hg-visual-empty');
    var visualContent = root.querySelector('#hg-visual-content');
    var visualText = root.querySelector('#hg-visual-text');
    var visualBars = root.querySelector('#hg-visual-bars');
    if (!directionSelect || !dateInput || !yearInput || !monthInput || !dayInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'hg-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'hg-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var direction = directionSelect.value;
      var text;
      var visual;
      try {
        if (direction === 'hijri-to-gregorian') {
          if (yearInput.value.trim() === '' || monthInput.value.trim() === '' || dayInput.value.trim() === '') {
            error.textContent = 'Enter a Hijri year, month and day first.';
            result.textContent = '';
            renderVisual(null);
            return;
          }
          text = resultText(direction, Number(yearInput.value), Number(monthInput.value), Number(dayInput.value));
          visual = toolVisual(direction, Number(yearInput.value), Number(monthInput.value), Number(dayInput.value));
        } else {
          if (dateInput.value === '') {
            error.textContent = 'Enter a Gregorian date first.';
            result.textContent = '';
            renderVisual(null);
            return;
          }
          text = resultText(direction, dateInput.value);
          visual = toolVisual(direction, dateInput.value);
        }
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(visual);
    }

    function clearAll() {
      directionSelect.value = 'gregorian-to-hijri';
      dateInput.value = '';
      yearInput.value = '';
      monthInput.value = '';
      dayInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      dateInput.focus();
    }

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    directionSelect.addEventListener('keydown', onKey);
    dateInput.addEventListener('keydown', onKey);
    yearInput.addEventListener('keydown', onKey);
    monthInput.addEventListener('keydown', onKey);
    dayInput.addEventListener('keydown', onKey);

    root.querySelector('#hg-calculate').addEventListener('click', calculateNow);
    root.querySelector('#hg-clear').addEventListener('click', clearAll);
    root.querySelector('#hg-example').addEventListener('click', function () {
      directionSelect.value = 'hijri-to-gregorian';
      yearInput.value = '1447';
      monthInput.value = '9';
      dayInput.value = '1';
      calculateNow();
    });
    root.querySelector('#hg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#hg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'hijri-gregorian-date-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
