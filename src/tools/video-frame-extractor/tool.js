(function () {
  'use strict';

  function parseTimes(text) {
    var lines = String(text || '').split('\n');
    var times = [];
    var i;
    var line;
    var num;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      num = Number(line);
      if (isNaN(num)) {
        throw new Error('Each frame time must be a number, in seconds.');
      }
      times.push(num);
    }
    return times;
  }

  function checkDuration(duration) {
    if (typeof duration !== 'number' || isNaN(duration) || duration <= 0) {
      throw new Error('Video length must be a number above zero.');
    }
    return duration;
  }

  function planFrameTimes(duration, times) {
    checkDuration(duration);
    if (!times || times.length === 0) {
      throw new Error('Type at least one frame time.');
    }
    var i;
    var t;
    for (i = 0; i < times.length; i++) {
      t = times[i];
      if (typeof t !== 'number' || isNaN(t) || t < 0 || t > duration) {
        throw new Error('Each frame time must be between 0 and the video length.');
      }
    }
    return { duration: duration, times: times.slice(), frameCount: times.length };
  }

  function framesAtInterval(duration, interval) {
    checkDuration(duration);
    if (typeof interval !== 'number' || isNaN(interval) || interval <= 0) {
      throw new Error('Interval must be a number above zero.');
    }
    var times = [];
    var t = 0;
    while (t <= duration) {
      times.push(Math.round(t * 100) / 100);
      t = t + interval;
    }
    return { duration: duration, times: times, frameCount: times.length };
  }

  function frameText(outcome) {
    var lines = [];
    var i;
    lines.push('Video Frame Extractor');
    lines.push('Video length: ' + outcome.duration + ' seconds');
    lines.push('Frames: ' + outcome.frameCount);
    for (i = 0; i < outcome.times.length; i++) {
      lines.push('Frame ' + (i + 1) + ' at ' + outcome.times[i] + ' seconds, saved as PNG.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseTimes: parseTimes, checkDuration: checkDuration, planFrameTimes: planFrameTimes, framesAtInterval: framesAtInterval, frameText: frameText };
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

  function renderChart(chartEl, outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.times.length; i++) {
      rows.push({ label: 'Frame ' + (i + 1) + ' at ' + outcome.times[i] + ' seconds', num: outcome.times[i] });
    }
    var maxAmount = outcome.duration;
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
      row.setAttribute('class', 'vf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vf-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num) + ' seconds';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="video-frame-extractor"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#vf-file');
    var timesInput = root.querySelector('#vf-times');
    var durationInput = root.querySelector('#vf-duration');
    var result = root.querySelector('#vf-result');
    var error = root.querySelector('#vf-error');
    var status = root.querySelector('#vf-status');
    var chart = root.querySelector('#vf-chart');
    var preview = root.querySelector('#vf-preview');
    if (!fileInput || !timesInput || !durationInput || !result || !error || !status || !chart || !preview) { return; }

    function processVideo(file, outcome) {
      var reader = new FileReader();
      reader.onload = function () {
        var video = document.createElement('video');
        video.setAttribute('controls', '');
        video.setAttribute('preload', 'metadata');
        video.setAttribute('src', reader.result);
        preview.textContent = '';
        preview.appendChild(video);
        video.addEventListener('loadedmetadata', function () {
          var trueOutcome = planFrameTimes(video.duration, outcome.times);
          result.textContent = frameText(trueOutcome);
          renderChart(chart, trueOutcome);
          durationInput.value = String(Math.round(video.duration * 10) / 10);
          var canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          var ctx = canvas.getContext('2d');
          var idx = 0;
          var grabNext = function () {
            if (idx >= trueOutcome.times.length) {
              status.textContent = 'All frames downloaded as PNG images.';
              return;
            }
            var at = trueOutcome.times[idx];
            var onSeek = function () {
              video.removeEventListener('seeked', onSeek);
              ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
              var dataUrl = canvas.toDataURL('image/png');
              var link = document.createElement('a');
              link.setAttribute('href', dataUrl);
              link.setAttribute('download', 'video-frame-' + (idx + 1) + '-at-' + at + '-seconds.png');
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              idx = idx + 1;
              grabNext();
            };
            video.addEventListener('seeked', onSeek);
            video.currentTime = at;
          };
          grabNext();
        });
      };
      reader.readAsDataURL(file);
    }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        var times = parseTimes(timesInput.value);
        var durationNum = Number(durationInput.value);
        if (durationInput.value === '') { durationNum = 3; }
        outcome = planFrameTimes(durationNum, times);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = frameText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Example uses a 3 second video. Choose a video file to pull frames from your own video.';
      var chosen = fileInput.files && fileInput.files[0];
      if (chosen) {
        status.textContent = 'Pulling frames. Each frame downloads as a PNG image.';
        processVideo(chosen, outcome);
      }
    }

    function clearAll() {
      fileInput.value = '';
      timesInput.value = '';
      durationInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      preview.textContent = '';
      timesInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#vf-calc').addEventListener('click', calcNow);
    root.querySelector('#vf-clear').addEventListener('click', clearAll);
    root.querySelector('#vf-example').addEventListener('click', function () {
      timesInput.value = '0\n1\n2';
      durationInput.value = '3';
      calcNow();
    });
    root.querySelector('#vf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'video-frame-extractor-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
