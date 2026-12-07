(function () {
  'use strict';

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  var SIGNS = [
    { name: 'Capricorn', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19, element: 'earth', range: '22 December to 19 January' },
    { name: 'Aquarius', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18, element: 'air', range: '20 January to 18 February' },
    { name: 'Pisces', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20, element: 'water', range: '19 February to 20 March' },
    { name: 'Aries', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19, element: 'fire', range: '21 March to 19 April' },
    { name: 'Taurus', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20, element: 'earth', range: '20 April to 20 May' },
    { name: 'Gemini', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20, element: 'air', range: '21 May to 20 June' },
    { name: 'Cancer', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22, element: 'water', range: '21 June to 22 July' },
    { name: 'Leo', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22, element: 'fire', range: '23 July to 22 August' },
    { name: 'Virgo', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22, element: 'earth', range: '23 August to 22 September' },
    { name: 'Libra', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22, element: 'air', range: '23 September to 22 October' },
    { name: 'Scorpio', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21, element: 'water', range: '23 October to 21 November' },
    { name: 'Sagittarius', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21, element: 'fire', range: '22 November to 21 December' }
  ];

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

  function daysInMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
  }

  function onOrAfter(month, day, sm, sd) {
    return month > sm || (month === sm && day >= sd);
  }

  function onOrBefore(month, day, em, ed) {
    return month < em || (month === em && day <= ed);
  }

  // Finds the sign for a month and day. Capricorn wraps across the new year,
  // so it matches either side of its range.
  function zodiacSign(month, day) {
    if (typeof month !== 'number' || typeof day !== 'number' || isNaN(month) || isNaN(day) || month < 1 || month > 12 || day < 1 || day > 31) {
      throw new Error('Enter a valid month and day.');
    }
    if (day > daysInMonth(2024, month)) { throw new Error('Enter a valid month and day.'); }
    for (var i = 0; i < SIGNS.length; i++) {
      var s = SIGNS[i];
      var wraps = s.startMonth > s.endMonth;
      var inside = false;
      if (wraps) {
        inside = onOrAfter(month, day, s.startMonth, s.startDay) || onOrBefore(month, day, s.endMonth, s.endDay);
      } else {
        inside = onOrAfter(month, day, s.startMonth, s.startDay) && onOrBefore(month, day, s.endMonth, s.endDay);
      }
      if (inside) {
        var startMs = Date.UTC(2024, s.startMonth - 1, s.startDay);
        var endMs = Date.UTC(wraps ? 2025 : 2024, s.endMonth - 1, s.endDay);
        var thisMs = Date.UTC(2024, month - 1, day);
        var dayNum = Math.round((thisMs - startMs) / 86400000) + 1;
        if (dayNum < 1) { dayNum = dayNum + 366; }
        var signLength = Math.round((endMs - startMs) / 86400000) + 1;
        return { name: s.name, element: s.element, range: s.range, dayNum: dayNum, signLength: signLength };
      }
    }
    throw new Error('Enter a valid month and day.');
  }

  function zodiacForDate(dateText) {
    var parts = parseDateText(dateText);
    if (!parts) { throw new Error('Enter a valid date.'); }
    var found = zodiacSign(parts.month, parts.day);
    return { dateText: parts.day + ' ' + MONTH_NAMES[parts.month - 1], sign: found.name, element: found.element, range: found.range, dayNum: found.dayNum, signLength: found.signLength };
  }

  function resultText(dateText) {
    var found = zodiacForDate(dateText);
    return found.dateText + ' is ' + found.sign + ', a ' + found.element + ' sign. ' + found.sign + ' runs from ' + found.range + '.';
  }

  function zodiacVisual(dateText) {
    var found;
    try { found = zodiacForDate(dateText); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Days into ' + found.sign + ': ' + found.dayNum + ' of ' + found.signLength, value: found.dayNum, width: found.dayNum / found.signLength * 100 });
    bars.push({ label: 'Days left in ' + found.sign + ': ' + (found.signLength - found.dayNum), value: found.signLength - found.dayNum, width: (found.signLength - found.dayNum) / found.signLength * 100 });
    return {
      bars: bars,
      text: found.dateText + ' is ' + found.sign + ', day ' + found.dayNum + ' of ' + found.signLength + ' in the sign.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateText: parseDateText, zodiacSign: zodiacSign, zodiacForDate: zodiacForDate, resultText: resultText, zodiacVisual: zodiacVisual };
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
    var root = document.querySelector('[data-tool-shell="zodiac-sign-finder"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#zs-date');
    var result = root.querySelector('#zs-result');
    var error = root.querySelector('#zs-error');
    var status = root.querySelector('#zs-status');
    var visualEmpty = root.querySelector('#zs-visual-empty');
    var visualContent = root.querySelector('#zs-visual-content');
    var visualText = root.querySelector('#zs-visual-text');
    var visualBars = root.querySelector('#zs-visual-bars');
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
        track.setAttribute('class', 'zs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'zs-visual-fill');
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
      renderVisual(zodiacVisual(dateInput.value));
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

    root.querySelector('#zs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#zs-clear').addEventListener('click', clearAll);
    root.querySelector('#zs-example').addEventListener('click', function () {
      dateInput.value = '2026-12-06';
      calculateNow();
    });
    root.querySelector('#zs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#zs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'zodiac-sign-finder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
