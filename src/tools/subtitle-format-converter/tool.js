(function () {
  'use strict';

  var SRT_TIME = /^\d{2}:\d{2}:\d{2},\d{3}$/;
  var VTT_TIME = /^\d{2}:\d{2}:\d{2}\.\d{3}$/;

  function srtTimestampToVtt(ts) {
    var stamp = String(ts || '').trim();
    if (!SRT_TIME.test(stamp)) {
      throw new Error('SRT timestamp must look like 00:00:01,000.');
    }
    return stamp.replace(',', '.');
  }

  function vttTimestampToSrt(ts) {
    var stamp = String(ts || '').trim();
    if (!VTT_TIME.test(stamp)) {
      throw new Error('VTT timestamp must look like 00:00:01.000.');
    }
    return stamp.replace('.', ',');
  }

  function timestampToSeconds(ts) {
    var stamp = String(ts || '').trim();
    var parts = stamp.split(':');
    if (parts.length !== 3) {
      throw new Error('Timestamp must look like 00:00:01,000 or 00:00:01.000.');
    }
    var secPart = parts[2].replace(',', '.');
    var hours = Number(parts[0]);
    var minutes = Number(parts[1]);
    var seconds = Number(secPart);
    if (isNaN(hours) || isNaN(minutes) || isNaN(seconds)) {
      throw new Error('Timestamp must look like 00:00:01,000 or 00:00:01.000.');
    }
    return hours * 3600 + minutes * 60 + seconds;
  }

  function splitBlocks(text) {
    var clean = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    if (clean === '') {
      throw new Error('Paste some subtitles first.');
    }
    return clean.split(/\n\s*\n/);
  }

  function srtToVtt(text) {
    var blocks = splitBlocks(text);
    var out = [];
    var i;
    var lines;
    var timeLine;
    var timeParts;
    var start;
    var end;
    var j;
    for (i = 0; i < blocks.length; i++) {
      lines = blocks[i].split('\n');
      if (lines.length < 2) {
        throw new Error('Each subtitle block needs a number, a timestamp line and text.');
      }
      timeLine = lines[1].trim();
      if (timeLine.indexOf(' --> ') < 0) {
        throw new Error('Each subtitle block needs a timestamp line with an arrow, for example 00:00:01,000 --> 00:00:04,000.');
      }
      timeParts = timeLine.split(' --> ');
      start = srtTimestampToVtt(timeParts[0]);
      end = srtTimestampToVtt(timeParts[1]);
      out.push(start + ' --> ' + end);
      for (j = 2; j < lines.length; j++) {
        out.push(lines[j]);
      }
      if (i < blocks.length - 1) { out.push(''); }
    }
    return 'WEBVTT\n\n' + out.join('\n');
  }

  function vttToSrt(text) {
    var raw = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    if (raw === '') {
      throw new Error('Paste some subtitles first.');
    }
    var lines = raw.split('\n');
    var startAt = 0;
    if (lines[0].trim() === 'WEBVTT') {
      startAt = 1;
      while (startAt < lines.length && lines[startAt].trim() !== '') {
        startAt = startAt + 1;
      }
      while (startAt < lines.length && lines[startAt].trim() === '') {
        startAt = startAt + 1;
      }
    }
    var body = lines.slice(startAt).join('\n').trim();
    if (body === '') {
      throw new Error('Paste some subtitles first.');
    }
    var blocks = body.split(/\n\s*\n/);
    var out = [];
    var i;
    var blockLines;
    var timeIdx;
    var timeLine;
    var timeParts;
    var start;
    var end;
    var j;
    for (i = 0; i < blocks.length; i++) {
      blockLines = blocks[i].split('\n');
      timeIdx = 0;
      if (blockLines.length > 1 && blockLines[1].indexOf('-->') >= 0) {
        timeIdx = 1;
      }
      if (blockLines[timeIdx].indexOf('-->') < 0) {
        throw new Error('Each subtitle block needs a timestamp line with an arrow, for example 00:00:01.000 --> 00:00:04.000.');
      }
      timeLine = blockLines[timeIdx].trim();
      timeParts = timeLine.split(' --> ');
      if (timeParts.length !== 2) {
        throw new Error('Each timestamp line needs a start and an end time with an arrow between them.');
      }
      start = vttTimestampToSrt(timeParts[0]);
      end = vttTimestampToSrt(timeParts[1]);
      out.push(String(i + 1));
      out.push(start + ' --> ' + end);
      for (j = timeIdx + 1; j < blockLines.length; j++) {
        out.push(blockLines[j]);
      }
      if (i < blocks.length - 1) { out.push(''); }
    }
    return out.join('\n');
  }

  function convertSubtitles(text, direction) {
    if (direction === 'srt-to-vtt') {
      return srtToVtt(text);
    }
    if (direction === 'vtt-to-srt') {
      return vttToSrt(text);
    }
    throw new Error('Pick a direction: SRT to VTT or VTT to SRT.');
  }

  function cueDurations(text, direction) {
    var converted = convertSubtitles(text, direction);
    var lines = converted.split('\n');
    var durations = [];
    var i;
    var parts;
    for (i = 0; i < lines.length; i++) {
      if (lines[i].indexOf(' --> ') >= 0) {
        parts = lines[i].split(' --> ');
        durations.push(timestampToSeconds(parts[1].trim()) - timestampToSeconds(parts[0].trim()));
      }
    }
    return durations;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { srtTimestampToVtt: srtTimestampToVtt, vttTimestampToSrt: vttTimestampToSrt, timestampToSeconds: timestampToSeconds, srtToVtt: srtToVtt, vttToSrt: vttToSrt, convertSubtitles: convertSubtitles, cueDurations: cueDurations };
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

  function renderChart(chartEl, durations) {
    var maxDur = 0;
    var i;
    for (i = 0; i < durations.length; i++) {
      if (durations[i] > maxDur) { maxDur = durations[i]; }
    }
    if (maxDur <= 0) { maxDur = 1; }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < durations.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'sf-chart-row');
      label = document.createElement('span');
      label.textContent = 'Cue ' + (i + 1);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sf-chart-bar');
      pct = Math.round(durations[i] / maxDur * 100);
      if (pct < 4 && durations[i] > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = durations[i].toFixed(1) + ' seconds';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="subtitle-format-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#sf-input');
    var direction = root.querySelector('#sf-direction');
    var result = root.querySelector('#sf-result');
    var error = root.querySelector('#sf-error');
    var status = root.querySelector('#sf-status');
    var chart = root.querySelector('#sf-chart');
    if (!input || !direction || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      var durations;
      try {
        out = convertSubtitles(input.value, direction.value);
        durations = cueDurations(input.value, direction.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = out;
      renderChart(chart, durations);
      status.textContent = 'Converted ' + durations.length + ' subtitle cues.';
    }

    function clearAll() {
      input.value = '';
      direction.value = 'srt-to-vtt';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      input.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sf-calc').addEventListener('click', calcNow);
    root.querySelector('#sf-clear').addEventListener('click', clearAll);
    root.querySelector('#sf-example').addEventListener('click', function () {
      input.value = '1\n00:00:01,000 --> 00:00:04,000\nHello and welcome.';
      direction.value = 'srt-to-vtt';
      error.textContent = '';
      status.textContent = '';
      result.textContent = srtToVtt(input.value);
      renderChart(chart, cueDurations(input.value, 'srt-to-vtt'));
      status.textContent = 'Example: the SRT timestamp 00:00:01,000 becomes 00:00:01.000 in VTT. Press Convert subtitles to try it.';
    });
    root.querySelector('#sf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      var ext = direction.value === 'srt-to-vtt' ? '.vtt' : '.srt';
      downloadFile(result.textContent + '\n', 'subtitles' + ext);
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
