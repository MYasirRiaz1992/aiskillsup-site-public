(function () {
  'use strict';

  function muteInfo(hasAudio) {
    if (typeof hasAudio !== 'boolean') {
      throw new Error('Audio flag must be true or false.');
    }
    return { inputHasAudio: hasAudio, outputHasAudio: false, audioRemoved: hasAudio, silent: true };
  }

  function muteText(outcome) {
    var lines = [];
    lines.push('Video Muter');
    if (outcome.inputHasAudio) {
      lines.push('Input video has sound: yes');
    } else {
      lines.push('Input video has sound: no');
    }
    lines.push('Output video has sound: no');
    lines.push('Output audio track: none');
    if (outcome.audioRemoved) {
      lines.push('The sound was removed. The output is silent.');
    } else {
      lines.push('The input was already silent. The output is silent too.');
    }
    lines.push('The output is a WebM file with no audio track.');
    return lines.join('\n');
  }

  function audioTrackCount(hasAudio) {
    if (typeof hasAudio !== 'boolean') {
      throw new Error('Audio flag must be true or false.');
    }
    if (hasAudio) { return 1; }
    return 0;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { muteInfo: muteInfo, muteText: muteText, audioTrackCount: audioTrackCount };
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
      { label: 'Input audio tracks', num: audioTrackCount(outcome.inputHasAudio) },
      { label: 'Output audio tracks', num: 0 }
    ];
    var maxAmount = 1;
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
      row.setAttribute('class', 'vm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="video-muter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#vm-file');
    var result = root.querySelector('#vm-result');
    var error = root.querySelector('#vm-error');
    var status = root.querySelector('#vm-status');
    var chart = root.querySelector('#vm-chart');
    var preview = root.querySelector('#vm-preview');
    if (!fileInput || !result || !error || !status || !chart || !preview) { return; }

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
          var hasAudio = false;
          if (video.mozHasAudio) { hasAudio = true; }
          if (video.webkitAudioDecodedByteCount && video.webkitAudioDecodedByteCount > 0) { hasAudio = true; }
          if (video.audioTracks && video.audioTracks.length > 0) { hasAudio = true; }
          var trueOutcome = muteInfo(hasAudio);
          result.textContent = muteText(trueOutcome);
          renderChart(chart, trueOutcome);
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
            link.setAttribute('download', 'video-muter-output.webm');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            status.textContent = 'Muted video downloaded as a WebM file with no audio track.';
          };
          video.muted = true;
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
        outcome = muteInfo(true);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = muteText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Example uses a video with sound. Choose a video file to mute your own video.';
      var chosen = fileInput.files && fileInput.files[0];
      if (chosen) {
        status.textContent = 'Muting the video. The WebM download will start when it finishes.';
        processVideo(chosen, outcome);
      }
    }

    function clearAll() {
      fileInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      preview.textContent = '';
      fileInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#vm-calc').addEventListener('click', calcNow);
    root.querySelector('#vm-clear').addEventListener('click', clearAll);
    root.querySelector('#vm-example').addEventListener('click', function () {
      calcNow();
    });
    root.querySelector('#vm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'video-muter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
