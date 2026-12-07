(function () {
  'use strict';

  function recordingSeconds(startMs, stopMs) {
    var startNum = Number(startMs);
    var stopNum = Number(stopMs);
    if (isNaN(startNum) || isNaN(stopNum)) {
      throw new Error('Start and stop times must be numbers.');
    }
    if (stopNum < startNum) {
      throw new Error('Stop time cannot be before start time.');
    }
    return (stopNum - startNum) / 1000;
  }

  function remainingSeconds(limitSeconds, elapsedSeconds) {
    var limitNum = Number(limitSeconds);
    var elapsedNum = Number(elapsedSeconds);
    if (isNaN(limitNum) || isNaN(elapsedNum)) {
      throw new Error('Limit and elapsed time must be numbers.');
    }
    if (limitNum < 0 || elapsedNum < 0) {
      throw new Error('Limit and elapsed time cannot be less than zero.');
    }
    var left = limitNum - elapsedNum;
    if (left < 0) { left = 0; }
    return left;
  }

  function formatClock(totalSeconds) {
    var totalNum = Number(totalSeconds);
    if (isNaN(totalNum) || totalNum < 0) {
      throw new Error('Time must be a number of zero or more.');
    }
    var whole = Math.floor(totalNum);
    var mins = Math.floor(whole / 60);
    var secs = whole % 60;
    var secsText = secs < 10 ? '0' + secs : String(secs);
    return mins + ':' + secsText;
  }

  function recordingText(seconds) {
    return 'Recording stopped. Length: ' + seconds + ' seconds. The video is a WebM file, ready to download.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { recordingSeconds: recordingSeconds, remainingSeconds: remainingSeconds, formatClock: formatClock, recordingText: recordingText };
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

  function renderChart(chartEl, elapsed, limit) {
    var rows = [
      { label: 'Recorded', num: elapsed },
      { label: 'Limit', num: limit }
    ];
    var maxAmount = limit;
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
      row.setAttribute('class', 'sr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' seconds';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="screen-recorder"]');
    if (!root) { return; }
    var limitInput = root.querySelector('#sr-limit');
    var video = root.querySelector('#sr-video');
    var result = root.querySelector('#sr-result');
    var error = root.querySelector('#sr-error');
    var status = root.querySelector('#sr-status');
    var chart = root.querySelector('#sr-chart');
    if (!limitInput || !video || !result || !error || !status || !chart) { return; }
    var recorder = null;
    var chunks = [];
    var startTime = 0;
    var timerId = null;
    var savedBlob = null;

    function showTime() {
      var elapsed = Math.floor((Date.now() - startTime) / 1000);
      status.textContent = 'Recording: ' + formatClock(elapsed) + ' elapsed.';
    }

    function startNow() {
      error.textContent = '';
      status.textContent = '';
      if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
        error.textContent = 'Screen recording is not supported in this browser.';
        return;
      }
      if (typeof MediaRecorder === 'undefined') {
        error.textContent = 'Screen recording is not supported in this browser.';
        return;
      }
      navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }).then(function (stream) {
        chunks = [];
        savedBlob = null;
        startTime = Date.now();
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = function (event) {
          if (event.data && event.data.size > 0) { chunks.push(event.data); }
        };
        recorder.onstop = function () {
          if (timerId) { clearInterval(timerId); timerId = null; }
          stream.getTracks().forEach(function (track) { track.stop(); });
          var seconds = recordingSeconds(startTime, Date.now());
          savedBlob = new Blob(chunks, { type: 'video/webm' });
          var url = URL.createObjectURL(savedBlob);
          video.setAttribute('src', url);
          result.textContent = recordingText(seconds);
          var limitNum = limitInput.value === '' ? 60 : Number(limitInput.value);
          renderChart(chart, Math.round(seconds), limitNum);
          status.textContent = 'Recording saved. Press Download result to save the WebM file.';
        };
        recorder.start();
        timerId = setInterval(showTime, 1000);
        status.textContent = 'Recording started. Press Stop recording when you are done.';
      }, function () {
        error.textContent = 'Screen recording was not allowed. Allow screen sharing and try again.';
      });
    }

    function stopNow() {
      if (recorder && recorder.state !== 'inactive') {
        recorder.stop();
      } else {
        status.textContent = 'No recording is running.';
      }
    }

    function clearAll() {
      if (recorder && recorder.state !== 'inactive') { recorder.stop(); }
      if (timerId) { clearInterval(timerId); timerId = null; }
      limitInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      video.removeAttribute('src');
      savedBlob = null;
      limitInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sr-run').addEventListener('click', startNow);
    root.querySelector('#sr-stop').addEventListener('click', stopNow);
    root.querySelector('#sr-clear').addEventListener('click', clearAll);
    root.querySelector('#sr-example').addEventListener('click', function () {
      error.textContent = '';
      var seconds = recordingSeconds(0, 10000);
      result.textContent = recordingText(seconds);
      renderChart(chart, seconds, 60);
      status.textContent = 'Example: a 10 second recording gives a 10 second WebM video.';
    });
    root.querySelector('#sr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sr-download').addEventListener('click', function () {
      if (!savedBlob) { status.textContent = 'Nothing to download yet. Record your screen first.'; return; }
      downloadBlob(savedBlob, 'screen-recording.webm');
      status.textContent = 'Recording downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
