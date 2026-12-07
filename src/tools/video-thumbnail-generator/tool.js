(function () {
  'use strict';

  function clampCaptureTime(captureTime, duration) {
    var timeNum = Number(captureTime);
    var durNum = Number(duration);
    if (isNaN(timeNum) || isNaN(durNum)) {
      throw new Error('Capture time and video length must be numbers.');
    }
    if (durNum <= 0) {
      throw new Error('Video length must be more than zero.');
    }
    if (timeNum < 0) {
      throw new Error('Capture time cannot be less than zero.');
    }
    if (timeNum > durNum) { return durNum; }
    return timeNum;
  }

  function thumbSize(videoWidth, videoHeight, captureTime, duration) {
    var widthNum = Number(videoWidth);
    var heightNum = Number(videoHeight);
    if (isNaN(widthNum) || isNaN(heightNum) || widthNum <= 0 || heightNum <= 0) {
      throw new Error('Video width and height must be numbers more than zero.');
    }
    var safeTime = clampCaptureTime(captureTime, duration);
    return { width: widthNum, height: heightNum, captureTime: safeTime, duration: Number(duration) };
  }

  function thumbText(outcome) {
    return 'Thumbnail taken at ' + outcome.captureTime + ' seconds from a ' + outcome.duration + ' second video. Size: ' + outcome.width + ' by ' + outcome.height + '. PNG ready to download.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampCaptureTime: clampCaptureTime, thumbSize: thumbSize, thumbText: thumbText };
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

  function downloadBlob(blob, filename) {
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
      { label: 'Capture time', num: outcome.captureTime },
      { label: 'Video length', num: outcome.duration }
    ];
    var maxAmount = outcome.duration;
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
      row.setAttribute('class', 'vtg-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' seconds';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vtg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vtg-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].num + ' seconds';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="video-thumbnail-generator"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#vtg-file');
    var timeInput = root.querySelector('#vtg-time');
    var video = root.querySelector('#vtg-video');
    var canvas = root.querySelector('#vtg-canvas');
    var result = root.querySelector('#vtg-result');
    var error = root.querySelector('#vtg-error');
    var status = root.querySelector('#vtg-status');
    var chart = root.querySelector('#vtg-chart');
    if (!fileInput || !timeInput || !video || !canvas || !result || !error || !status || !chart) { return; }

    function drawFrame() {
      var outcome;
      try {
        outcome = thumbSize(video.videoWidth, video.videoHeight, timeInput.value, video.duration);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      canvas.width = outcome.width;
      canvas.height = outcome.height;
      var ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, outcome.width, outcome.height);
      result.textContent = thumbText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Thumbnail ready. Press Download result to save the PNG image.';
    }

    function runNow() {
      error.textContent = '';
      status.textContent = '';
      if (!fileInput.files || fileInput.files.length === 0) {
        error.textContent = 'Choose a video file first.';
        return;
      }
      var file = fileInput.files[0];
      var url = URL.createObjectURL(file);
      video.setAttribute('src', url);
      video.addEventListener('loadedmetadata', function onMeta() {
        video.removeEventListener('loadedmetadata', onMeta);
        var safeTime;
        try {
          safeTime = clampCaptureTime(timeInput.value === '' ? 0 : timeInput.value, video.duration);
        } catch (e) {
          error.textContent = e.message;
          return;
        }
        video.currentTime = safeTime;
      });
      video.addEventListener('seeked', function onSeek() {
        video.removeEventListener('seeked', onSeek);
        drawFrame();
      });
    }

    function clearAll() {
      fileInput.value = '';
      timeInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      video.removeAttribute('src');
      var ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      timeInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#vtg-run').addEventListener('click', runNow);
    root.querySelector('#vtg-clear').addEventListener('click', clearAll);
    root.querySelector('#vtg-example').addEventListener('click', function () {
      error.textContent = '';
      timeInput.value = '5';
      var outcome = thumbSize(320, 180, 5, 10);
      canvas.width = outcome.width;
      canvas.height = outcome.height;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = 'blue';
      ctx.fillRect(0, 0, 320, 180);
      ctx.fillStyle = 'white';
      ctx.font = '24px sans-serif';
      ctx.fillText('Sample frame at 5 seconds', 20, 95);
      result.textContent = thumbText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Example thumbnail drawn. Press Download result to save it as a PNG image.';
    });
    root.querySelector('#vtg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vtg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      canvas.toBlob(function (blob) {
        if (!blob) { status.textContent = 'The PNG image could not be made.'; return; }
        downloadBlob(blob, 'video-thumbnail.png');
        status.textContent = 'Thumbnail downloaded.';
      }, 'image/png');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
