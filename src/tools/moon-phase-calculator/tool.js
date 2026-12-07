(function () {
  'use strict';

  var SYNODIC = 29.530588853;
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

  function formatLongDate(parts) {
    return parts.day + ' ' + MONTH_NAMES[parts.month - 1] + ' ' + parts.year;
  }

  // Days since the known new moon of 6 January 2000 at 18:14 UTC, wrapped
  // into one cycle of 29.530588853 days. The result is the moon age in days.
  function moonAge(dateText) {
    var parts = parseDateText(dateText);
    if (!parts) { throw new Error('Enter a valid date.'); }
    var jd = Date.UTC(parts.year, parts.month - 1, parts.day, 12, 0, 0) / 86400000 + 2440587.5;
    var ref = Date.UTC(2000, 0, 6, 18, 14, 0) / 86400000 + 2440587.5;
    var age = (jd - ref) % SYNODIC;
    if (age < 0) { age = age + SYNODIC; }
    return age;
  }

  // The cycle is split into 8 phases of about 3.69 days each.
  function phaseName(age) {
    if (age < 1.84566) { return 'New moon'; }
    if (age < 5.53699) { return 'Waxing crescent'; }
    if (age < 9.22831) { return 'First quarter'; }
    if (age < 12.91963) { return 'Waxing gibbous'; }
    if (age < 16.61096) { return 'Full moon'; }
    if (age < 20.30228) { return 'Waning gibbous'; }
    if (age < 23.99361) { return 'Last quarter'; }
    if (age < 27.68493) { return 'Waning crescent'; }
    return 'New moon';
  }

  function illumination(age) {
    return (1 - Math.cos(2 * Math.PI * age / SYNODIC)) / 2 * 100;
  }

  function addDays(parts, count) {
    var ms = Date.UTC(parts.year, parts.month - 1, parts.day, 12, 0, 0) + count * 86400000;
    var built = new Date(ms);
    return { year: built.getUTCFullYear(), month: built.getUTCMonth() + 1, day: built.getUTCDate() };
  }

  function moonDetails(dateText) {
    var parts = parseDateText(dateText);
    if (!parts) { throw new Error('Enter a valid date.'); }
    var age = moonAge(dateText);
    var lit = illumination(age);
    var daysToNew = SYNODIC - age;
    var daysToFull = (14.765294 - age + SYNODIC) % SYNODIC;
    var newParts = addDays(parts, daysToNew);
    var fullParts = addDays(parts, daysToFull);
    return { age: age, phase: phaseName(age), lit: lit, nextNew: formatLongDate(newParts), nextFull: formatLongDate(fullParts) };
  }

  function resultText(dateText) {
    var found = moonDetails(dateText);
    var parts = parseDateText(dateText);
    return 'On ' + formatLongDate(parts) + ' the moon is a ' + found.phase.toLowerCase() + ', ' + found.age.toFixed(1) + ' days into its 29.5 day cycle and about ' + Math.round(found.lit) + ' percent lit. The next new moon is on ' + found.nextNew + ' and the next full moon is on ' + found.nextFull + '.';
  }

  function moonVisual(dateText) {
    var found;
    try { found = moonDetails(dateText); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Moon age: ' + found.age.toFixed(1) + ' days of 29.5', value: found.age, width: found.age / SYNODIC * 100 });
    bars.push({ label: 'Lit share: ' + Math.round(found.lit) + ' percent', value: found.lit, width: found.lit });
    return {
      bars: bars,
      text: 'The moon is a ' + found.phase.toLowerCase() + ', ' + found.age.toFixed(1) + ' days old and about ' + Math.round(found.lit) + ' percent lit.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateText: parseDateText, moonAge: moonAge, phaseName: phaseName, illumination: illumination, moonDetails: moonDetails, resultText: resultText, moonVisual: moonVisual };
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
    var root = document.querySelector('[data-tool-shell="moon-phase-calculator"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#mp-date');
    var result = root.querySelector('#mp-result');
    var error = root.querySelector('#mp-error');
    var status = root.querySelector('#mp-status');
    var visualEmpty = root.querySelector('#mp-visual-empty');
    var visualContent = root.querySelector('#mp-visual-content');
    var visualText = root.querySelector('#mp-visual-text');
    var visualBars = root.querySelector('#mp-visual-bars');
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
        track.setAttribute('class', 'mp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'mp-visual-fill');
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
      try { text = resultText(dateInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(moonVisual(dateInput.value));
    }

    function clearAll() {
      dateInput.value = '';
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

    root.querySelector('#mp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#mp-clear').addEventListener('click', clearAll);
    root.querySelector('#mp-example').addEventListener('click', function () {
      dateInput.value = '2026-12-06';
      calculateNow();
    });
    root.querySelector('#mp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'moon-phase-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
