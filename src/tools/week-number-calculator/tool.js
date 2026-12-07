(function () {
  'use strict';

  function parseDateString(value) {
    if (typeof value !== 'string') { return null; }
    var parts = value.split('-');
    if (parts.length !== 3) { return null; }
    if (parts[0].length !== 4 || parts[1].length !== 2 || parts[2].length !== 2) { return null; }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (isNaN(year) || isNaN(month) || isNaN(day)) { return null; }
    if (year !== Math.floor(year) || month !== Math.floor(month) || day !== Math.floor(day)) { return null; }
    if (month < 1 || month > 12 || day < 1 || day > 31) { return null; }
    var ms = Date.UTC(year, month - 1, day);
    var check = new Date(ms);
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) { return null; }
    return { year: year, month: month, day: day, ms: ms };
  }

  // ISO week 1 is the week with the first Thursday of the year.
  // Weeks start on Monday, and a date near the year end can belong
  // to week 1 of the next ISO year.
  function isoWeek(dateStr) {
    var parsed = parseDateString(dateStr);
    if (!parsed) {
      throw new Error('Enter a real date.');
    }
    var date = new Date(parsed.ms);
    var dayOfWeek = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() + 4 - dayOfWeek);
    var isoYear = date.getUTCFullYear();
    var yearStart = Date.UTC(isoYear, 0, 1);
    var week = Math.ceil((((date.getTime() - yearStart) / 86400000) + 1) / 7);
    var weeksInYear = isoWeekCount(isoYear);
    return { week: week, year: isoYear, weeksInYear: weeksInYear };
  }

  function isoWeekCount(isoYear) {
    var dec28 = new Date(Date.UTC(isoYear, 11, 28));
    var dayOfWeek = dec28.getUTCDay() || 7;
    dec28.setUTCDate(dec28.getUTCDate() + 4 - dayOfWeek);
    var yearStart = Date.UTC(dec28.getUTCFullYear(), 0, 1);
    return Math.ceil((((dec28.getTime() - yearStart) / 86400000) + 1) / 7);
  }

  function resultText(dateStr) {
    var out = isoWeek(dateStr);
    return dateStr + ' is in ISO week ' + out.week + ' of ' + out.year + '.';
  }

  function toolVisual(dateStr) {
    var out;
    try { out = isoWeek(dateStr); } catch (e) { return null; }
    var weeksLeft = out.weeksInYear - out.week;
    var bars = [];
    bars.push({ label: 'Week ' + out.week + ' of ' + out.weeksInYear, value: out.week, width: out.week / out.weeksInYear * 100 });
    bars.push({ label: 'Weeks left in the year: ' + weeksLeft, value: weeksLeft, width: weeksLeft / out.weeksInYear * 100 });
    bars.push({ label: 'Weeks in the year: ' + out.weeksInYear, value: out.weeksInYear, width: 100 });
    return {
      bars: bars,
      text: dateStr + ' is in ISO week ' + out.week + ' of ' + out.year + ', with ' + weeksLeft + ' weeks left in the year.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateString: parseDateString, isoWeek: isoWeek, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="week-number-calculator"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#wn-date');
    var result = root.querySelector('#wn-result');
    var error = root.querySelector('#wn-error');
    var status = root.querySelector('#wn-status');
    var visualEmpty = root.querySelector('#wn-visual-empty');
    var visualContent = root.querySelector('#wn-visual-content');
    var visualText = root.querySelector('#wn-visual-text');
    var visualBars = root.querySelector('#wn-visual-bars');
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
        track.setAttribute('class', 'wn-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'wn-visual-fill');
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

    root.querySelector('#wn-calculate').addEventListener('click', calculateNow);
    root.querySelector('#wn-clear').addEventListener('click', clearAll);
    root.querySelector('#wn-example').addEventListener('click', function () {
      dateInput.value = '2026-01-05';
      calculateNow();
    });
    root.querySelector('#wn-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wn-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'week-number-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
