(function () {
  'use strict';

  function isInteger(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
  }

  function isLeapYear(year) {
    if (!isInteger(year) || year < 1 || year > 9999) {
      throw new Error('Enter a whole year between 1 and 9999.');
    }
    if (year % 400 === 0) { return true; }
    if (year % 100 === 0) { return false; }
    return year % 4 === 0;
  }

  function resultText(year) {
    var leap = isLeapYear(year);
    if (leap) {
      return year + ' is a leap year. It has 366 days, and February has 29 days.';
    }
    return year + ' is not a leap year. It has 365 days, and February has 28 days.';
  }

  function toolVisual(year) {
    var leap;
    try { leap = isLeapYear(year); } catch (e) { return null; }
    var days = leap ? 366 : 365;
    var bars = [];
    bars.push({ label: year + ' has ' + days + ' days', value: days, width: 100 });
    bars.push({ label: 'A common year has 365 days', value: 365, width: 365 / days * 100 });
    return {
      bars: bars,
      text: resultText(year)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isLeapYear: isLeapYear, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="leap-year-checker"]');
    if (!root) { return; }
    var yearInput = root.querySelector('#ly-year');
    var result = root.querySelector('#ly-result');
    var error = root.querySelector('#ly-error');
    var status = root.querySelector('#ly-status');
    var visualEmpty = root.querySelector('#ly-visual-empty');
    var visualContent = root.querySelector('#ly-visual-content');
    var visualText = root.querySelector('#ly-visual-text');
    var visualBars = root.querySelector('#ly-visual-bars');
    if (!yearInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ly-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ly-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (yearInput.value.trim() === '') {
        error.textContent = 'Enter a year first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var year = Number(yearInput.value);
      var text;
      try { text = resultText(year); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(year));
    }

    function clearAll() {
      yearInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      yearInput.focus();
    }

    yearInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ly-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ly-clear').addEventListener('click', clearAll);
    root.querySelector('#ly-example').addEventListener('click', function () {
      yearInput.value = '2024';
      calculateNow();
    });
    root.querySelector('#ly-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ly-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'leap-year-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
