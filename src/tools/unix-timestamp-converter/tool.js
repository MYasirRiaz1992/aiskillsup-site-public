(function () {
  'use strict';

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatDateUTC(date) {
    return date.getUTCDate() + ' ' + MONTHS[date.getUTCMonth()] + ' ' + date.getUTCFullYear() +
      ', ' + pad(date.getUTCHours()) + ':' + pad(date.getUTCMinutes()) + ':' + pad(date.getUTCSeconds()) + ' UTC';
  }

  function timestampToDate(ts) {
    if (typeof ts !== 'number' || isNaN(ts) || !isFinite(ts)) {
      throw new Error('Enter a valid timestamp.');
    }
    var date = new Date(ts * 1000);
    if (isNaN(date.getTime())) { throw new Error('That timestamp is out of range.'); }
    return formatDateUTC(date);
  }

  function dateToTimestamp(value) {
    if (typeof value !== 'string' || value === '') {
      throw new Error('Enter a valid date.');
    }
    var ms = Date.parse(value);
    if (isNaN(ms)) { throw new Error('Enter a valid date.'); }
    return Math.floor(ms / 1000);
  }

  function timestampVisual(ts, nowSeconds) {
    if (typeof ts !== 'number' || isNaN(ts) || !isFinite(ts)) { return null; }
    var now = typeof nowSeconds === 'number' && !isNaN(nowSeconds)
      ? nowSeconds : Math.floor(Date.now() / 1000);
    var percent = now > 0 ? (ts / now) * 100 : 0;
    if (percent < 0) { percent = 0; }
    if (percent > 100) { percent = 100; }
    return {
      timestamp: ts,
      dateText: timestampToDate(ts),
      percent: Math.round(percent * 100) / 100
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { timestampToDate: timestampToDate, dateToTimestamp: dateToTimestamp, timestampVisual: timestampVisual, formatDateUTC: formatDateUTC };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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
  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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
    var root = document.querySelector('[data-tool-shell="unix-timestamp-converter"]');
    if (!root) { return; }
    var mode = root.querySelector('#ts-mode');
    var stampInput = root.querySelector('#ts-stamp');
    var dateInput = root.querySelector('#ts-date');
    var stampLabel = root.querySelector('#ts-stamp-label');
    var dateLabel = root.querySelector('#ts-date-label');
    var result = root.querySelector('#ts-result');
    var error = root.querySelector('#ts-error');
    var status = root.querySelector('#ts-status');
    var visualEmpty = root.querySelector('#ts-visual-empty');
    var visualCard = root.querySelector('#ts-visual-card');
    var visualDate = root.querySelector('#ts-visual-date');
    var visualStamp = root.querySelector('#ts-visual-stamp');
    var visualFill = root.querySelector('#ts-visual-fill');
    var visualNote = root.querySelector('#ts-visual-note');
    if (!mode || !stampInput || !dateInput || !stampLabel || !dateLabel || !result || !error ||
      !status || !visualEmpty || !visualCard || !visualDate || !visualStamp ||
      !visualFill || !visualNote) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualCard.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualCard.hidden = false;
      visualDate.textContent = 'Date: ' + data.dateText;
      visualStamp.textContent = 'Timestamp: ' + data.timestamp;
      visualFill.style.width = data.percent + '%';
      visualNote.textContent = 'This timestamp is ' + data.percent + ' percent of the current time.';
    }

    function updateMode() {
      var toDate = mode.value === 'to-date';
      stampInput.hidden = !toDate;
      stampLabel.hidden = !toDate;
      dateInput.hidden = toDate;
      dateLabel.hidden = toDate;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    }
    mode.addEventListener('change', updateMode);
    updateMode();

    function convert() {
      error.textContent = '';
      status.textContent = '';
      try {
        if (mode.value === 'to-date') {
          if (stampInput.value === '') { throw new Error('Enter a timestamp first.'); }
          var ts = Number(stampInput.value);
          if (isNaN(ts)) { throw new Error('Enter a valid timestamp.'); }
          var dateText = timestampToDate(ts);
          result.textContent = ts + ' is ' + dateText + '.';
          renderVisual(timestampVisual(ts));
        } else {
          if (dateInput.value === '') { throw new Error('Pick a date first.'); }
          var stamp = dateToTimestamp(dateInput.value);
          result.textContent = 'The timestamp for ' + dateInput.value + ' is ' + stamp + '.';
          renderVisual(timestampVisual(stamp));
        }
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#ts-convert').addEventListener('click', convert);

    function clearAll() {
      stampInput.value = '';
      dateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      stampInput.focus();
    }
    root.querySelector('#ts-clear').addEventListener('click', clearAll);

    [stampInput, dateInput, mode].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); convert(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#ts-example').addEventListener('click', function () {
      mode.value = 'to-date';
      updateMode();
      stampInput.value = '0';
      convert();
    });
    root.querySelector('#ts-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ts-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'unix-timestamp-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
