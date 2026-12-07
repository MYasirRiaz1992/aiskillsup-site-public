(function () {
  'use strict';

  function checkPositive(num, label) {
    if (typeof num !== 'number' || isNaN(num) || num <= 0) {
      throw new Error(label + ' must be a number above zero.');
    }
    return num;
  }

  function outputDuration(duration, speed) {
    checkPositive(duration, 'Video length');
    checkPositive(speed, 'Speed');
    return duration / speed;
  }

  function speedOutcome(duration, speed) {
    checkPositive(duration, 'Video length');
    checkPositive(speed, 'Speed');
    var out = duration / speed;
    return { origDuration: duration, speed: speed, outDuration: out };
  }

  function speedText(outcome) {
    var lines = [];
    lines.push('Video Speed Changer');
    lines.push('Original length: ' + outcome.origDuration + ' seconds');
    lines.push('Speed: ' + outcome.speed + ' times');
    lines.push('New length: ' + outcome.outDuration + ' seconds');
    lines.push('The output is a WebM file, not the original format.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { checkPositive: checkPositive, outputDuration: outputDuration, speedOutcome: speedOutcome, speedText: speedText };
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
    var rows = [
      { label: 'Original length in seconds', num: outcome.origDuration },
      { label: 'New length in seconds', num: outcome.outDuration }
    ];
    var maxAmount = outcome.origDuration;
    if (outcome.outDuration > maxAmount) { maxAmount = outcome.outDuration; }
    if (maxAmount <= 0) { maxAmount = 1; }
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'vs-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vs-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vs-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="video-speed-changer"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#vs-file');
    var speedInput = root.querySelector('#vs-speed');
    var durationInput = root.querySelector('#vs-duration');
    var result = root.querySelector('#vs-result');
    var error = root.querySelector('#vs-error');
    var status = root.querySelector('#vs-status');
    var chart = root.querySelector('#vs-chart');
    var preview = root.querySelector('#vs-preview');
    if (!fileInput || !speedInput || !durationInput || !result || !error || !status || !chart || !preview) { return; }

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
          var trueOutcome = speedOutcome(video.duration, outcome.speed);
          result.textContent = speedText(trueOutcome);
          renderChart(chart, trueOutcome);
          durationInput.value = String(Math.round(video.duration * 10) / 10);
          var canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          var ctx = canvas.getContext('2d');
          var stream = canvas.captureStream();
          var recorder = null;
          var chunks = [];
          try {
            recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
          } catch (e) {
            status.textContent = 'This browser cannot record a WebM video.';
            return;
          }
          recorder.ondataavailable = function (evt) {
            if (evt.data && evt.data.size > 0) { chunks.push(evt.data); }
          };
          recorder.onstop = function () {
            var blob = new Blob(chunks, { type: 'video/webm' });
            var url = URL.createObjectURL(blob);
            var link = document.createElement('a');
            link.setAttribute('href', url);
            link.setAttribute('download', 'video-speed-changer-output.webm');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            status.textContent = 'Speed changed video downloaded as a WebM file.';
          };
          video.playbackRate = outcome.speed;
          video.play();
          recorder.start();
          var drawFrame = function () {
            if (video.ended || video.paused) {
              if (recorder.state !== 'inactive') { recorder.stop(); }
              return;
            }
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            requestAnimationFrame(drawFrame);
          };
          drawFrame();
          video.addEventListener('ended', function () {
            if (recorder.state !== 'inactive') { recorder.stop(); }
          });
        });
      };
      reader.readAsDataURL(file);
    }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        var speedNum = Number(speedInput.value);
        var durationNum = Number(durationInput.value);
        if (durationInput.value === '') { durationNum = 10; }
        outcome = speedOutcome(durationNum, speedNum);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = speedText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Example uses a 10 second video. Choose a video file to change your own video speed.';
      var chosen = fileInput.files && fileInput.files[0];
      if (chosen) {
        status.textContent = 'Changing the video speed. The WebM download will start when it finishes.';
        processVideo(chosen, outcome);
      }
    }

    function clearAll() {
      fileInput.value = '';
      speedInput.value = '2';
      durationInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      preview.textContent = '';
      speedInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#vs-calc').addEventListener('click', calcNow);
    root.querySelector('#vs-clear').addEventListener('click', clearAll);
    root.querySelector('#vs-example').addEventListener('click', function () {
      speedInput.value = '2';
      durationInput.value = '10';
      calcNow();
    });
    root.querySelector('#vs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'video-speed-changer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
