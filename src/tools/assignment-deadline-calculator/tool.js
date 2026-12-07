(function () {
  'use strict';

  var DAY_MS = 24 * 60 * 60 * 1000;

  function parseDateText(value) {
    if (typeof value !== 'string') { return null; }
    var parts = value.split('-');
    if (parts.length !== 3) { return null; }
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (isNaN(year) || isNaN(month) || isNaN(day)) { return null; }
    if (month < 1 || month > 12 || day < 1 || day > 31) { return null; }
    var time = Date.UTC(year, month - 1, day);
    var check = new Date(time);
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
      return null;
    }
    return time;
  }

  function daysBetween(startMs, endMs) {
    return Math.round((endMs - startMs) / DAY_MS);
  }

  function deadlineCalc(startText, endText) {
    var startMs = parseDateText(startText);
    var endMs = parseDateText(endText);
    if (startMs === null) { throw new Error('Enter a valid start date.'); }
    if (endMs === null) { throw new Error('Enter a valid deadline date.'); }
    var days = daysBetween(startMs, endMs);
    if (days < 0) { throw new Error('The deadline date must be on or after the start date.'); }
    var weeks = Math.floor(days / 7);
    var extraDays = days % 7;
    return { days: days, weeks: weeks, extraDays: extraDays, startText: startText, endText: endText };
  }

  function resultText(startText, endText) {
    var calc = deadlineCalc(startText, endText);
    var text = 'There are ' + calc.days + ' days from ' + calc.startText + ' to the deadline on ' + calc.endText + '.';
    if (calc.days === 0) {
      text = 'The deadline is today, ' + calc.endText + '. There are 0 days left.';
    } else if (calc.days === 1) {
      text = 'There is 1 day from ' + calc.startText + ' to the deadline on ' + calc.endText + '.';
    } else if (calc.weeks > 0) {
      text += ' That is ' + calc.weeks + ' week' + (calc.weeks === 1 ? '' : 's');
      if (calc.extraDays > 0) {
        text += ' and ' + calc.extraDays + ' day' + (calc.extraDays === 1 ? '' : 's');
      }
      text += '.';
    }
    return text;
  }

  function deadlineVisual(startText, endText) {
    var calc;
    try { calc = deadlineCalc(startText, endText); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Days to the deadline: ' + calc.days, value: calc.days, width: 100 });
    bars.push({ label: 'Whole weeks: ' + calc.weeks, value: calc.weeks, width: calc.days === 0 ? 0 : calc.weeks * 7 / calc.days * 100 });
    bars.push({ label: 'Extra days after whole weeks: ' + calc.extraDays, value: calc.extraDays, width: calc.days === 0 ? 0 : calc.extraDays / calc.days * 100 });
    return {
      bars: bars,
      text: 'There are ' + calc.days + ' days from ' + calc.startText + ' to the deadline on ' + calc.endText + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseDateText: parseDateText, daysBetween: daysBetween, deadlineCalc: deadlineCalc, resultText: resultText, deadlineVisual: deadlineVisual };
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
    var root = document.querySelector('[data-tool-shell="assignment-deadline-calculator"]');
    if (!root) { return; }
    var startInput = root.querySelector('#adc-start');
    var deadlineInput = root.querySelector('#adc-deadline');
    var result = root.querySelector('#adc-result');
    var error = root.querySelector('#adc-error');
    var status = root.querySelector('#adc-status');
    var visualEmpty = root.querySelector('#adc-visual-empty');
    var visualContent = root.querySelector('#adc-visual-content');
    var visualText = root.querySelector('#adc-visual-text');
    var visualBars = root.querySelector('#adc-visual-bars');
    if (!startInput || !deadlineInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'adc-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'adc-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (startInput.value.trim() === '' || deadlineInput.value.trim() === '') {
        error.textContent = 'Enter the start date and the deadline date first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(startInput.value, deadlineInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(deadlineVisual(startInput.value, deadlineInput.value));
    }

    function clearAll() {
      startInput.value = '';
      deadlineInput.value = '';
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
    bindKeys(deadlineInput);

    root.querySelector('#adc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#adc-clear').addEventListener('click', clearAll);
    root.querySelector('#adc-example').addEventListener('click', function () {
      startInput.value = '2026-12-06';
      deadlineInput.value = '2026-12-20';
      calculateNow();
    });
    root.querySelector('#adc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#adc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'assignment-deadline-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
