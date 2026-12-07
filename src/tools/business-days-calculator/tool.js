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

  function businessDays(startStr, endStr) {
    var start = parseDateString(startStr);
    var end = parseDateString(endStr);
    if (!start || !end) {
      throw new Error('Enter two real dates.');
    }
    if (end.ms < start.ms) {
      throw new Error('The end date must not be before the start date.');
    }
    var count = 0;
    var weekend = 0;
    var current = start.ms;
    while (current <= end.ms) {
      var dayOfWeek = new Date(current).getUTCDay();
      if (dayOfWeek >= 1 && dayOfWeek <= 5) { count = count + 1; } else { weekend = weekend + 1; }
      current = current + 86400000;
    }
    var total = Math.round((end.ms - start.ms) / 86400000) + 1;
    return { businessDays: count, weekendDays: weekend, totalDays: total };
  }

  function resultText(startStr, endStr) {
    var out = businessDays(startStr, endStr);
    return 'From ' + startStr + ' to ' + endStr + ' there are ' + out.businessDays + ' business days and ' + out.weekendDays + ' weekend days, out of ' + out.totalDays + ' days in total.';
  }

  function toolVisual(startStr, endStr) {
    var out;
    try { out = businessDays(startStr, endStr); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Business days: ' + out.businessDays, value: out.businessDays, width: out.totalDays === 0 ? 0 : out.businessDays / out.totalDays * 100 });
    bars.push({ label: 'Weekend days: ' + out.weekendDays, value: out.weekendDays, width: out.totalDays === 0 ? 0 : out.weekendDays / out.totalDays * 100 });
    bars.push({ label: 'Total days: ' + out.totalDays, value: out.totalDays, width: 100 });
    return {
      bars: bars,
      text: 'There are ' + out.businessDays + ' business days and ' + out.weekendDays + ' weekend days in ' + out.totalDays + ' days in total.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateString: parseDateString, businessDays: businessDays, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="business-days-calculator"]');
    if (!root) { return; }
    var startInput = root.querySelector('#bd-start');
    var endInput = root.querySelector('#bd-end');
    var result = root.querySelector('#bd-result');
    var error = root.querySelector('#bd-error');
    var status = root.querySelector('#bd-status');
    var visualEmpty = root.querySelector('#bd-visual-empty');
    var visualContent = root.querySelector('#bd-visual-content');
    var visualText = root.querySelector('#bd-visual-text');
    var visualBars = root.querySelector('#bd-visual-bars');
    if (!startInput || !endInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'bd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bd-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (startInput.value.trim() === '' || endInput.value.trim() === '') {
        error.textContent = 'Enter the start date and the end date first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(startInput.value, endInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(startInput.value, endInput.value));
    }

    function clearAll() {
      startInput.value = '';
      endInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      startInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(startInput);
    bindKeys(endInput);

    root.querySelector('#bd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bd-clear').addEventListener('click', clearAll);
    root.querySelector('#bd-example').addEventListener('click', function () {
      startInput.value = '2026-01-01';
      endInput.value = '2026-01-10';
      calculateNow();
    });
    root.querySelector('#bd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'business-days-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
