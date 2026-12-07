(function () {
  'use strict';

  function wrapHour(hour) {
    var h = hour % 24;
    if (h < 0) { h = h + 24; }
    return h;
  }

  function toUtcWindow(start, end, offset) {
    var s = Number(start);
    var e = Number(end);
    var off = Number(offset);
    if (!isFinite(s) || !isFinite(e) || !isFinite(off)) {
      throw new Error('Enter hours and offsets as numbers.');
    }
    if (s < 0 || s > 23 || e < 1 || e > 24 || e <= s) {
      throw new Error('Enter a start hour from 0 to 23 and an end hour after the start, up to 24.');
    }
    return { startUtc: wrapHour(s - off), endUtc: wrapHour(e - off) };
  }

  function findOverlap(first, second) {
    var start = Math.max(first.startUtc, second.startUtc);
    var end = Math.min(first.endUtc, second.endUtc);
    if (start >= end) { return null; }
    return { startUtc: start, endUtc: end };
  }

  function formatHour(hour) {
    var h = Math.floor(hour);
    var mins = Math.round((hour - h) * 60);
    if (mins === 60) { h = h + 1; mins = 0; }
    var hh = (h < 10 ? '0' : '') + String(h);
    var mm = (mins < 10 ? '0' : '') + String(mins);
    return hh + ':' + mm;
  }

  function overlapText(first, second, overlap) {
    if (!overlap) {
      return 'No overlap. The two working windows do not share a time in UTC.';
    }
    return 'Overlap: ' + formatHour(overlap.startUtc) + ' to ' + formatHour(overlap.endUtc) + ' UTC.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { toUtcWindow: toUtcWindow, findOverlap: findOverlap, formatHour: formatHour, overlapText: overlapText };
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
    var root = document.querySelector('[data-tool-shell="meeting-time-finder"]');
    if (!root) { return; }
    var placeA = root.querySelector('#mt-place-a');
    var offsetA = root.querySelector('#mt-offset-a');
    var startA = root.querySelector('#mt-start-a');
    var endA = root.querySelector('#mt-end-a');
    var placeB = root.querySelector('#mt-place-b');
    var offsetB = root.querySelector('#mt-offset-b');
    var startB = root.querySelector('#mt-start-b');
    var endB = root.querySelector('#mt-end-b');
    var result = root.querySelector('#mt-result');
    var error = root.querySelector('#mt-error');
    var status = root.querySelector('#mt-status');
    if (!placeA || !offsetA || !startA || !endA || !placeB || !offsetB || !startB || !endB || !result || !error || !status) { return; }

    function findNow() {
      error.textContent = '';
      status.textContent = '';
      var first;
      var second;
      var overlap;
      try {
        if (placeA.value.trim() === '' || placeB.value.trim() === '') {
          throw new Error('Type both place names first.');
        }
        first = toUtcWindow(startA.value, endA.value, offsetA.value);
        second = toUtcWindow(startB.value, endB.value, offsetB.value);
        overlap = findOverlap(first, second);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      var nameA = placeA.value.trim();
      var nameB = placeB.value.trim();
      var lines = [];
      lines.push(nameA + ' working hours in UTC: ' + formatHour(first.startUtc) + ' to ' + formatHour(first.endUtc) + '.');
      lines.push(nameB + ' working hours in UTC: ' + formatHour(second.startUtc) + ' to ' + formatHour(second.endUtc) + '.');
      lines.push(overlapText(first, second, overlap));
      result.textContent = lines.join('\n');
      status.textContent = overlap ? 'Overlap found.' : 'No overlap found. Try different hours.';
    }

    function clearAll() {
      placeA.value = '';
      offsetA.value = '';
      startA.value = '';
      endA.value = '';
      placeB.value = '';
      offsetB.value = '';
      startB.value = '';
      endB.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      placeA.focus();
    }

    placeA.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mt-find').addEventListener('click', findNow);
    root.querySelector('#mt-clear').addEventListener('click', clearAll);
    root.querySelector('#mt-example').addEventListener('click', function () {
      placeA.value = 'Karachi';
      offsetA.value = '5';
      startA.value = '9';
      endA.value = '17';
      placeB.value = 'London';
      offsetB.value = '0';
      startB.value = '9';
      endB.value = '17';
      findNow();
    });
    root.querySelector('#mt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'meeting-time-finder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
