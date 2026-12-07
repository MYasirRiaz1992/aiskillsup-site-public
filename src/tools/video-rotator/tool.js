(function () {
  'use strict';

  function checkSize(num, label) {
    if (typeof num !== 'number' || isNaN(num) || num <= 0 || Math.floor(num) !== num) {
      throw new Error(label + ' must be a whole number above zero.');
    }
    return num;
  }

  function normalizeAngle(angle) {
    if (typeof angle !== 'number' || isNaN(angle)) {
      throw new Error('Rotation angle must be a number.');
    }
    var norm = angle % 360;
    if (norm < 0) { norm = norm + 360; }
    if (norm !== 0 && norm !== 90 && norm !== 180 && norm !== 270) {
      throw new Error('Rotation angle must be 0, 90, 180 or 270 degrees.');
    }
    return norm;
  }

  function rotateDimensions(width, height, angle) {
    checkSize(width, 'Original width');
    checkSize(height, 'Original height');
    var norm = normalizeAngle(angle);
    if (norm === 90 || norm === 270) {
      return { origWidth: width, origHeight: height, width: height, height: width, angle: norm };
    }
    return { origWidth: width, origHeight: height, width: width, height: height, angle: norm };
  }

  function rotateText(outcome) {
    var lines = [];
    lines.push('Video Rotator');
    lines.push('Original size: ' + outcome.origWidth + ' by ' + outcome.origHeight);
    lines.push('Rotation: ' + outcome.angle + ' degrees');
    lines.push('New size: ' + outcome.width + ' by ' + outcome.height);
    lines.push('The output is a WebM file, not the original format.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { checkSize: checkSize, normalizeAngle: normalizeAngle, rotateDimensions: rotateDimensions, rotateText: rotateText };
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
      { label: 'Original width', num: outcome.origWidth },
      { label: 'New width', num: outcome.width },
      { label: 'Original height', num: outcome.origHeight },
      { label: 'New height', num: outcome.height }
    ];
    var maxAmount = outcome.origWidth;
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
      row.setAttribute('class', 'vt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="video-rotator"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#vt-file');
    var angleInput = root.querySelector('#vt-angle');
    var result = root.querySelector('#vt-result');
    var error = root.querySelector('#vt-error');
    var status = root.querySelector('#vt-status');
    var chart = root.querySelector('#vt-chart');
    var preview = root.querySelector('#vt-preview');
    if (!fileInput || !angleInput || !result || !error || !status || !chart || !preview) { return; }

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
          var trueOutcome = rotateDimensions(video.videoWidth, video.videoHeight, outcome.angle);
          result.textContent = rotateText(trueOutcome);
          renderChart(chart, trueOutcome);
          var canvas = document.createElement('canvas');
          canvas.width = trueOutcome.width;
          canvas.height = trueOutcome.height;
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
            link.setAttribute('download', 'video-rotator-output.webm');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            status.textContent = 'Rotated video downloaded as a WebM file.';
          };
          video.play();
          recorder.start();
          var drawFrame = function () {
            if (video.ended || video.paused) {
              if (recorder.state !== 'inactive') { recorder.stop(); }
              return;
            }
            ctx.save();
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(trueOutcome.angle * Math.PI / 180);
            ctx.drawImage(video, 0 - video.videoWidth / 2, 0 - video.videoHeight / 2);
            ctx.restore();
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
        var angleNum = Number(angleInput.value);
        outcome = rotateDimensions(640, 480, angleNum);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = rotateText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Example uses a 640 by 480 video. Choose a video file to rotate your own video.';
      var chosen = fileInput.files && fileInput.files[0];
      if (chosen) {
        status.textContent = 'Rotating the video. The WebM download will start when it finishes.';
        processVideo(chosen, outcome);
      }
    }

    function clearAll() {
      fileInput.value = '';
      angleInput.value = '90';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      preview.textContent = '';
      angleInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#vt-calc').addEventListener('click', calcNow);
    root.querySelector('#vt-clear').addEventListener('click', clearAll);
    root.querySelector('#vt-example').addEventListener('click', function () {
      angleInput.value = '90';
      calcNow();
    });
    root.querySelector('#vt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'video-rotator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
