(function () {
  'use strict';

  function readNonNegative(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      return 0;
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num) || num < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return num;
  }

  function readShiftHours(value) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter the shift length in hours.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num) || num <= 0) {
      throw new Error('The shift length must be a number above zero.');
    }
    if (num > 24) {
      throw new Error('The shift length must be 24 hours or less.');
    }
    return num;
  }

  // Work time in minutes: shift minus lunch minus all the other breaks.
  // An 8 hour shift with a 30 minute lunch and two 15 minute breaks is 420 minutes.
  function workTimeMinutes(shiftHours, lunchMinutes, breakCount, eachBreakMinutes) {
    var shift = Math.round(shiftHours * 60);
    var total = shift - lunchMinutes - (breakCount * eachBreakMinutes);
    return total < 0 ? 0 : total;
  }

  function formatWorkTime(totalMinutes) {
    var mins = Math.round(totalMinutes);
    var hours = Math.floor(mins / 60);
    var rest = mins % 60;
    if (hours === 0) {
      return rest + ' minutes';
    }
    if (rest === 0) {
      return hours + (hours === 1 ? ' hour' : ' hours');
    }
    return hours + (hours === 1 ? ' hour' : ' hours') + ' ' + rest + ' minutes';
  }

  function breakTimeText(shiftValue, lunchValue, countValue, eachValue) {
    var shift = readShiftHours(shiftValue);
    var lunch = readNonNegative(lunchValue, 'Lunch');
    var count = Math.floor(readNonNegative(countValue, 'The number of breaks'));
    var each = readNonNegative(eachValue, 'Each break');
    var work = workTimeMinutes(shift, lunch, count, each);
    var breakTotal = Math.round(lunch + (count * each));
    var text = 'Your shift is ' + formatWorkTime(Math.round(shift * 60)) + '. ';
    text = text + 'Your breaks add up to ' + formatWorkTime(breakTotal) + '. ';
    text = text + 'Your real work time is ' + formatWorkTime(work) + '.';
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { workTimeMinutes: workTimeMinutes, formatWorkTime: formatWorkTime, breakTimeText: breakTimeText };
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
    var root = document.querySelector('[data-tool-shell="break-time-calculator"]');
    if (!root) { return; }
    var shiftInput = root.querySelector('#btc-shift');
    var lunchInput = root.querySelector('#btc-lunch');
    var countInput = root.querySelector('#btc-count');
    var eachInput = root.querySelector('#btc-each');
    var result = root.querySelector('#btc-result');
    var error = root.querySelector('#btc-error');
    var status = root.querySelector('#btc-status');
    var visualEmpty = root.querySelector('#btc-visual-empty');
    var visualContent = root.querySelector('#btc-visual-content');
    var visualText = root.querySelector('#btc-visual-text');
    var visualBar = root.querySelector('#btc-visual-bar');
    if (!shiftInput || !lunchInput || !countInput || !eachInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBar) { return; }

    function renderVisual(text, pct) {
      if (!text) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = text;
      visualBar.style.width = pct + '%';
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = breakTimeText(shiftInput.value, lunchInput.value, countInput.value, eachInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null, 0);
        return;
      }
      result.textContent = text;
      var shift = Number(shiftInput.value);
      var work = workTimeMinutes(shift, Number(lunchInput.value || 0), Math.floor(Number(countInput.value || 0)), Number(eachInput.value || 0));
      var pct = Math.round((work / (shift * 60)) * 100);
      renderVisual('Work time is ' + pct + ' percent of your shift. The rest of the shift is breaks.', pct);
    }

    function clearAll() {
      shiftInput.value = '';
      lunchInput.value = '';
      countInput.value = '';
      eachInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null, 0);
      shiftInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [shiftInput, lunchInput, countInput, eachInput].forEach(bindKeys);

    root.querySelector('#btc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#btc-clear').addEventListener('click', clearAll);
    root.querySelector('#btc-example').addEventListener('click', function () {
      shiftInput.value = '8';
      lunchInput.value = '30';
      countInput.value = '2';
      eachInput.value = '15';
      calculateNow();
    });
    root.querySelector('#btc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#btc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'break-time-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
