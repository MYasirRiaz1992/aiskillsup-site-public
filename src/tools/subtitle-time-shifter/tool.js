(function () {
  'use strict';

  function parseTimestamp(text) {
    var m = /^(\d{2}):(\d{2}):(\d{2}),(\d{3})$/.exec(String(text || '').trim());
    if (!m) {
      throw new Error('Each timestamp must look like 00:00:01,000.');
    }
    var hours = Number(m[1]);
    var minutes = Number(m[2]);
    var secondsPart = Number(m[3]);
    var millis = Number(m[4]);
    if (minutes > 59 || secondsPart > 59) {
      throw new Error('Minutes and seconds in a timestamp must be 59 or less.');
    }
    return ((hours * 60 + minutes) * 60 + secondsPart) * 1000 + millis;
  }

  function padNum(n, len) {
    var s = String(n);
    while (s.length < len) { s = '0' + s; }
    return s;
  }

  function formatTimestamp(totalMs) {
    var ms = totalMs;
    if (ms < 0) { ms = 0; }
    var hours = Math.floor(ms / 3600000);
    var rest = ms - hours * 3600000;
    var minutes = Math.floor(rest / 60000);
    rest = rest - minutes * 60000;
    var secondsPart = Math.floor(rest / 1000);
    var millis = rest - secondsPart * 1000;
    return padNum(hours, 2) + ':' + padNum(minutes, 2) + ':' + padNum(secondsPart, 2) + ',' + padNum(millis, 3);
  }

  function shiftTimestamp(text, seconds) {
    var shift = Number(seconds);
    if (isNaN(shift) || !isFinite(shift)) {
      throw new Error('The shift must be a number of seconds.');
    }
    var base = parseTimestamp(text);
    return formatTimestamp(base + Math.round(shift * 1000));
  }

  function shiftSrt(text, seconds) {
    var shift = Number(seconds);
    if (isNaN(shift) || !isFinite(shift)) {
      throw new Error('The shift must be a number of seconds.');
    }
    var inputText = String(text || '');
    if (inputText.trim() === '') {
      throw new Error('Paste your subtitle text first.');
    }
    var pattern = /\d{2}:\d{2}:\d{2},\d{3}/g;
    var count = 0;
    var shifted = inputText.replace(pattern, function (match) {
      count = count + 1;
      return shiftTimestamp(match, shift);
    });
    if (count === 0) {
      throw new Error('No subtitle timestamps were found. Check that the text uses the form 00:00:01,000.');
    }
    return { text: shifted, count: count, shiftSeconds: shift };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { shiftTimestamp: shiftTimestamp, shiftSrt: shiftSrt, parseTimestamp: parseTimestamp, formatTimestamp: formatTimestamp };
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

  function renderChart(chartEl, rows) {
    var maxAmount = 0;
    var i;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'st-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].text;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'st-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'st-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].text;
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="subtitle-time-shifter"]');
    if (!root) { return; }
    var srt = root.querySelector('#st-srt');
    var seconds = root.querySelector('#st-seconds');
    var result = root.querySelector('#st-result');
    var error = root.querySelector('#st-error');
    var status = root.querySelector('#st-status');
    var chart = root.querySelector('#st-chart');
    if (!srt || !seconds || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = shiftSrt(srt.value, seconds.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = outcome.text;
      renderChart(chart, [
        { label: 'Timestamps shifted', num: outcome.count, text: String(outcome.count) },
        { label: 'Shift in seconds', num: Math.abs(outcome.shiftSeconds), text: String(Math.abs(outcome.shiftSeconds)) + ' seconds' }
      ]);
      status.textContent = 'Shifted ' + outcome.count + ' timestamps by ' + outcome.shiftSeconds + ' seconds.';
    }

    function clearAll() {
      srt.value = '';
      seconds.value = '1';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      srt.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#st-calc').addEventListener('click', calcNow);
    root.querySelector('#st-clear').addEventListener('click', clearAll);
    root.querySelector('#st-example').addEventListener('click', function () {
      srt.value = '1\n00:00:01,000 --> 00:00:04,000\nHello and welcome.\n\n2\n00:00:05,500 --> 00:00:08,000\nThis is the second line.';
      seconds.value = '1';
      calcNow();
    });
    root.querySelector('#st-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#st-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'subtitle-time-shifter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
