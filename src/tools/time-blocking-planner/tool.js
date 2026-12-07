(function () {
  'use strict';

  function toStartMinutes(hour, minute) {
    if (hour === '' || minute === '') {
      throw new Error('Enter the start hour and minute first.');
    }
    var h = Number(hour);
    var m = Number(minute);
    if (!isFinite(h) || !isFinite(m)) {
      throw new Error('Enter the start hour and minute as numbers.');
    }
    if (Math.floor(h) !== h || h < 0 || h > 23) {
      throw new Error('Enter a start hour from 0 to 23 as a whole number.');
    }
    if (Math.floor(m) !== m || m < 0 || m > 59) {
      throw new Error('Enter a start minute from 0 to 59 as a whole number.');
    }
    return h * 60 + m;
  }

  function buildBlocks(startHour, startMinute, blockMinutes, count) {
    if (blockMinutes === '' || count === '') {
      throw new Error('Enter the block length and the number of blocks first.');
    }
    var start = toStartMinutes(startHour, startMinute);
    var len = Number(blockMinutes);
    var n = Number(count);
    if (!isFinite(len) || !isFinite(n)) {
      throw new Error('Enter the block length and the number of blocks as numbers.');
    }
    if (Math.floor(len) !== len || len < 5 || len > 480) {
      throw new Error('Enter a block length from 5 to 480 minutes as a whole number.');
    }
    if (Math.floor(n) !== n || n < 1 || n > 24) {
      throw new Error('Enter a number of blocks from 1 to 24 as a whole number.');
    }
    var blocks = [];
    var i;
    for (i = 0; i < n; i++) {
      var s = start + i * len;
      blocks.push({ start: s, end: s + len });
    }
    return blocks;
  }

  function formatTime(totalMinutes) {
    var day = Math.floor(totalMinutes / 1440);
    var rest = totalMinutes % 1440;
    var h = Math.floor(rest / 60);
    var m = rest % 60;
    var hh = (h < 10 ? '0' : '') + String(h);
    var mm = (m < 10 ? '0' : '') + String(m);
    var text = hh + ':' + mm;
    if (day === 1) { text = text + ' (next day)'; }
    if (day > 1) { text = text + ' (day ' + (day + 1) + ')'; }
    return text;
  }

  function blocksText(blocks) {
    var lines = [];
    var i;
    for (i = 0; i < blocks.length; i++) {
      lines.push('Block ' + (i + 1) + ': ' + formatTime(blocks[i].start) + ' to ' + formatTime(blocks[i].end) + '.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildBlocks: buildBlocks, formatTime: formatTime, blocksText: blocksText };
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
    var root = document.querySelector('[data-tool-shell="time-blocking-planner"]');
    if (!root) { return; }
    var startHour = root.querySelector('#tb-start-hour');
    var startMinute = root.querySelector('#tb-start-minute');
    var blockMinutes = root.querySelector('#tb-block-minutes');
    var blockCount = root.querySelector('#tb-block-count');
    var result = root.querySelector('#tb-result');
    var error = root.querySelector('#tb-error');
    var status = root.querySelector('#tb-status');
    if (!startHour || !startMinute || !blockMinutes || !blockCount || !result || !error || !status) { return; }

    function planNow() {
      error.textContent = '';
      status.textContent = '';
      var blocks;
      try {
        if (startHour.value.trim() === '' || startMinute.value.trim() === '' || blockMinutes.value.trim() === '' || blockCount.value.trim() === '') {
          throw new Error('Fill in all four fields first.');
        }
        blocks = buildBlocks(startHour.value, startMinute.value, blockMinutes.value, blockCount.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = blocksText(blocks);
      status.textContent = 'Your plan is ready.';
    }

    function clearAll() {
      startHour.value = '';
      startMinute.value = '';
      blockMinutes.value = '';
      blockCount.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      startHour.focus();
    }

    startHour.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tb-plan').addEventListener('click', planNow);
    root.querySelector('#tb-clear').addEventListener('click', clearAll);
    root.querySelector('#tb-example').addEventListener('click', function () {
      startHour.value = '9';
      startMinute.value = '0';
      blockMinutes.value = '90';
      blockCount.value = '3';
      planNow();
    });
    root.querySelector('#tb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'time-blocking-planner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
