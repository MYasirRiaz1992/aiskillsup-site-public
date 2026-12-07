(function () {
  'use strict';

  function recordingDurationSeconds(startMs, endMs) {
    if (typeof startMs !== 'number' || isNaN(startMs) || typeof endMs !== 'number' || isNaN(endMs)) {
      throw new Error('Start and end times must be numbers.');
    }
    if (endMs < startMs) {
      throw new Error('End time must not be before start time.');
    }
    return (endMs - startMs) / 1000;
  }

  function formatDuration(seconds) {
    if (typeof seconds !== 'number' || isNaN(seconds) || seconds < 0) {
      throw new Error('Duration must be a number of zero or more.');
    }
    var total = Math.round(seconds);
    if (total < 60) {
      return total + (total === 1 ? ' second' : ' seconds');
    }
    var mins = Math.floor(total / 60);
    var secs = total - mins * 60;
    return mins + (mins === 1 ? ' minute ' : ' minutes ') + secs + (secs === 1 ? ' second' : ' seconds');
  }

  function recordingSummary(durationSeconds) {
    if (typeof durationSeconds !== 'number' || isNaN(durationSeconds) || durationSeconds < 0) {
      throw new Error('Duration must be a number of zero or more.');
    }
    var label = formatDuration(durationSeconds);
    return 'A recording of ' + label + ' gives an audio file of ' + label + '.';
  }

  function mimeLabel(mimeType) {
    if (typeof mimeType !== 'string' || mimeType === '') {
      throw new Error('Provide a recording type to label.');
    }
    if (mimeType.indexOf('webm') !== -1) { return 'WebM audio'; }
    if (mimeType.indexOf('mp4') !== -1) { return 'MP4 audio'; }
    if (mimeType.indexOf('ogg') !== -1) { return 'OGG audio'; }
    return mimeType;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { recordingDurationSeconds: recordingDurationSeconds, formatDuration: formatDuration, recordingSummary: recordingSummary, mimeLabel: mimeLabel };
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

  function downloadText(text, filename) {
    var blob = new Blob([text], { type: 'text/plain' });
    downloadBlob(blob, filename);
  }

  function renderChart(chartEl, rows) {
    var maxNum = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxNum) { maxNum = rows[i].num; }
    }
    if (maxNum <= 0) { maxNum = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'vr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vr-chart-bar');
      pct = Math.round(rows[i].num / maxNum * 100);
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
    var root = document.querySelector('[data-tool-shell="voice-recorder"]');
    if (!root) { return; }
    var result = root.querySelector('#vr-result');
    var error = root.querySelector('#vr-error');
    var status = root.querySelector('#vr-status');
    var chart = root.querySelector('#vr-chart');
    var player = root.querySelector('#vr-player');
    var startBtn = root.querySelector('#vr-run');
    var stopBtn = root.querySelector('#vr-stop');
    var mediaRecorder = null;
    var chunks = [];
    var startMs = 0;
    var currentBlob = null;
    var currentMime = '';
    if (!result || !error || !status || !chart || !player || !startBtn || !stopBtn) { return; }

    function showOutcome(durationSeconds, mimeType, note) {
      var lines = [];
      lines.push('Recording length: ' + formatDuration(durationSeconds) + '.');
      lines.push('Audio file length: ' + formatDuration(durationSeconds) + '.');
      lines.push('File type: ' + mimeLabel(mimeType) + '.');
      lines.push(note);
      result.textContent = lines.join('\n');
      renderChart(chart, [
        { label: 'Recording length', num: durationSeconds, text: formatDuration(durationSeconds) },
        { label: 'Audio file length', num: durationSeconds, text: formatDuration(durationSeconds) }
      ]);
    }

    function startRecording() {
      error.textContent = '';
      status.textContent = '';
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        error.textContent = 'Your browser does not support microphone recording, so this tool cannot run here.';
        return;
      }
      if (typeof MediaRecorder === 'undefined') {
        error.textContent = 'Your browser does not support the MediaRecorder tool, so this tool cannot run here.';
        return;
      }
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        status.textContent = 'Already recording. Press Stop recording when you are done.';
        return;
      }
      status.textContent = 'Asking for microphone access.';
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        chunks = [];
        startMs = Date.now();
        currentBlob = null;
        currentMime = '';
        var options = {};
        if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported('audio/webm')) {
          options.mimeType = 'audio/webm';
        }
        mediaRecorder = new MediaRecorder(stream, options);
        currentMime = mediaRecorder.mimeType || 'audio/webm';
        mediaRecorder.ondataavailable = function (event) {
          if (event.data && event.data.size > 0) { chunks.push(event.data); }
        };
        mediaRecorder.onstop = function () {
          var tracks = stream.getTracks();
          var i;
          for (i = 0; i < tracks.length; i++) { tracks[i].stop(); }
          var durationSeconds = recordingDurationSeconds(startMs, Date.now());
          var rounded = Math.round(durationSeconds * 10) / 10;
          currentBlob = new Blob(chunks, { type: currentMime });
          var url = URL.createObjectURL(currentBlob);
          player.setAttribute('src', url);
          showOutcome(rounded, currentMime, 'Press Download result to save your recording as a WebM file, or press play above to hear it.');
          status.textContent = 'Recording saved. Press play above to hear it.';
        };
        mediaRecorder.start();
        status.textContent = 'Recording. Speak into your microphone, then press Stop recording.';
      }, function () {
        error.textContent = 'Microphone access was not allowed. Allow microphone access in your browser and try again.';
        status.textContent = '';
      });
    }

    function stopRecording() {
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
        status.textContent = 'Finishing your recording.';
      } else {
        status.textContent = 'Nothing is recording right now. Press Start recording first.';
      }
    }

    function clearAll() {
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
      }
      mediaRecorder = null;
      chunks = [];
      currentBlob = null;
      currentMime = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      player.removeAttribute('src');
      startBtn.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    startBtn.addEventListener('click', startRecording);
    stopBtn.addEventListener('click', stopRecording);
    root.querySelector('#vr-clear').addEventListener('click', clearAll);
    root.querySelector('#vr-example').addEventListener('click', function () {
      error.textContent = '';
      var durationSeconds = 10;
      showOutcome(durationSeconds, 'audio/webm', 'Example: a 10 second recording gives a 10 second audio file. Press Start recording to record your own voice.');
      status.textContent = 'Example ready. Press Start recording to record your own voice.';
    });
    root.querySelector('#vr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vr-download').addEventListener('click', function () {
      if (currentBlob) {
        downloadBlob(currentBlob, 'voice-recorder.webm');
        status.textContent = 'Recording downloaded.';
        return;
      }
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadText(result.textContent + '\n', 'voice-recorder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
