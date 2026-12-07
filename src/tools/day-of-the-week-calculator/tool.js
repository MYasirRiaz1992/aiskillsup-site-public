(function () {
  'use strict';

  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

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

  function dayOfWeek(dateStr) {
    var parsed = parseDateString(dateStr);
    if (!parsed) {
      throw new Error('Enter a real date.');
    }
    var index = new Date(parsed.ms).getUTCDay();
    return { name: DAY_NAMES[index], index: index };
  }

  function resultText(dateStr) {
    var out = dayOfWeek(dateStr);
    return dateStr + ' is a ' + out.name + '.';
  }

  function toolVisual(dateStr) {
    var out;
    try { out = dayOfWeek(dateStr); } catch (e) { return null; }
    var position = out.index + 1;
    var daysLeft = 6 - out.index;
    var bars = [];
    bars.push({ label: out.name + ', day ' + position + ' of the week', value: position, width: position / 7 * 100 });
    bars.push({ label: 'Days left in the week: ' + daysLeft, value: daysLeft, width: daysLeft / 7 * 100 });
    bars.push({ label: 'Days in the week: 7', value: 7, width: 100 });
    return {
      bars: bars,
      text: dateStr + ' is a ' + out.name + ', day ' + position + ' of the week.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateString: parseDateString, dayOfWeek: dayOfWeek, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="day-of-the-week-calculator"]');
    if (!root) { return; }
    var dateInput = root.querySelector('#dw-date');
    var result = root.querySelector('#dw-result');
    var error = root.querySelector('#dw-error');
    var status = root.querySelector('#dw-status');
    var visualEmpty = root.querySelector('#dw-visual-empty');
    var visualContent = root.querySelector('#dw-visual-content');
    var visualText = root.querySelector('#dw-visual-text');
    var visualBars = root.querySelector('#dw-visual-bars');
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
        track.setAttribute('class', 'dw-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'dw-visual-fill');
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

    root.querySelector('#dw-calculate').addEventListener('click', calculateNow);
    root.querySelector('#dw-clear').addEventListener('click', clearAll);
    root.querySelector('#dw-example').addEventListener('click', function () {
      dateInput.value = '2026-12-06';
      calculateNow();
    });
    root.querySelector('#dw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'day-of-the-week-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
