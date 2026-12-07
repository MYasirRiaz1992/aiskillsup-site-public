(function () {
  'use strict';

  function parsePositiveWhole(text, label) {
    var num = Number(String(text || '').trim());
    if (isNaN(num) || num <= 0 || Math.floor(num) !== num) {
      throw new Error(label + ' must be a whole number above zero.');
    }
    return num;
  }

  function checkSize(num, label) {
    if (typeof num !== 'number' || isNaN(num) || num <= 0 || Math.floor(num) !== num) {
      throw new Error(label + ' must be a whole number above zero.');
    }
    return num;
  }

  function resizeDimensions(origWidth, origHeight, newWidth, newHeight) {
    checkSize(origWidth, 'Original width');
    checkSize(origHeight, 'Original height');
    checkSize(newWidth, 'New width');
    checkSize(newHeight, 'New height');
    return { origWidth: origWidth, origHeight: origHeight, width: newWidth, height: newHeight };
  }

  function resizeByWidth(origWidth, origHeight, targetWidth) {
    checkSize(origWidth, 'Original width');
    checkSize(origHeight, 'Original height');
    checkSize(targetWidth, 'Target width');
    var newHeight = Math.round(origHeight * targetWidth / origWidth);
    if (newHeight <= 0) { newHeight = 1; }
    return { origWidth: origWidth, origHeight: origHeight, width: targetWidth, height: newHeight };
  }

  function resizeByPercent(origWidth, origHeight, percent) {
    checkSize(origWidth, 'Original width');
    checkSize(origHeight, 'Original height');
    if (typeof percent !== 'number' || isNaN(percent) || percent <= 0) {
      throw new Error('Percent must be a number above zero.');
    }
    var newWidth = Math.round(origWidth * percent / 100);
    var newHeight = Math.round(origHeight * percent / 100);
    if (newWidth <= 0) { newWidth = 1; }
    if (newHeight <= 0) { newHeight = 1; }
    return { origWidth: origWidth, origHeight: origHeight, width: newWidth, height: newHeight };
  }

  function resizeText(outcome) {
    var lines = [];
    lines.push('Video Resizer');
    lines.push('Original size: ' + outcome.origWidth + ' by ' + outcome.origHeight);
    lines.push('New size: ' + outcome.width + ' by ' + outcome.height);
    lines.push('The output is a WebM file, not the original format.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parsePositiveWhole: parsePositiveWhole, checkSize: checkSize, resizeDimensions: resizeDimensions, resizeByWidth: resizeByWidth, resizeByPercent: resizeByPercent, resizeText: resizeText };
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
      row.setAttribute('class', 'vr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="video-resizer"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#vr-file');
    var widthInput = root.querySelector('#vr-width');
    var heightInput = root.querySelector('#vr-height');
    var result = root.querySelector('#vr-result');
    var error = root.querySelector('#vr-error');
    var status = root.querySelector('#vr-status');
    var chart = root.querySelector('#vr-chart');
    var preview = root.querySelector('#vr-preview');
    if (!fileInput || !widthInput || !heightInput || !result || !error || !status || !chart || !preview) { return; }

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
          var trueOutcome = resizeDimensions(video.videoWidth, video.videoHeight, outcome.width, outcome.height);
          result.textContent = resizeText(trueOutcome);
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
            link.setAttribute('download', 'video-resizer-output.webm');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            status.textContent = 'Resized video downloaded as a WebM file.';
          };
          video.play();
          recorder.start();
          var drawFrame = function () {
            if (video.ended || video.paused) {
              if (recorder.state !== 'inactive') { recorder.stop(); }
              return;
            }
            ctx.drawImage(video, 0, 0, trueOutcome.width, trueOutcome.height);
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
        var newWidth = parsePositiveWhole(widthInput.value, 'New width');
        var newHeight = parsePositiveWhole(heightInput.value, 'New height');
        var file = fileInput.files && fileInput.files[0];
        if (file) {
          outcome = resizeDimensions(640, 480, newWidth, newHeight);
          outcome.origWidth = 640;
          outcome.origHeight = 480;
          outcome.width = newWidth;
          outcome.height = newHeight;
        } else {
          outcome = resizeDimensions(640, 480, newWidth, newHeight);
        }
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resizeText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Example uses a 640 by 480 video. Choose a video file to resize your own video.';
      var chosen = fileInput.files && fileInput.files[0];
      if (chosen) {
        status.textContent = 'Resizing the video. The WebM download will start when it finishes.';
        processVideo(chosen, outcome);
      }
    }

    function clearAll() {
      fileInput.value = '';
      widthInput.value = '';
      heightInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      preview.textContent = '';
      widthInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#vr-calc').addEventListener('click', calcNow);
    root.querySelector('#vr-clear').addEventListener('click', clearAll);
    root.querySelector('#vr-example').addEventListener('click', function () {
      widthInput.value = '320';
      heightInput.value = '240';
      calcNow();
    });
    root.querySelector('#vr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'video-resizer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
