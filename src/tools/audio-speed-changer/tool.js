(function () {
  'use strict';

  function outputDurationSeconds(durationSeconds, speed) {
    if (typeof durationSeconds !== 'number' || isNaN(durationSeconds) || durationSeconds <= 0) {
      throw new Error('Duration must be a number above zero.');
    }
    if (typeof speed !== 'number' || isNaN(speed) || speed <= 0) {
      throw new Error('Speed must be a number above zero.');
    }
    return durationSeconds / speed;
  }

  function resampleSamples(samples, speed) {
    if (!samples || typeof samples.length !== 'number' || samples.length === 0) {
      throw new Error('Provide at least one audio sample to resample.');
    }
    if (typeof speed !== 'number' || isNaN(speed) || speed <= 0) {
      throw new Error('Speed must be a number above zero.');
    }
    var outLen = Math.max(1, Math.round(samples.length / speed));
    var out = new Float32Array(outLen);
    var i;
    var pos;
    var idx;
    var frac;
    for (i = 0; i < outLen; i++) {
      pos = i * speed;
      idx = Math.floor(pos);
      frac = pos - idx;
      if (idx + 1 < samples.length) {
        out[i] = samples[idx] * (1 - frac) + samples[idx + 1] * frac;
      } else {
        out[i] = samples[Math.min(idx, samples.length - 1)];
      }
    }
    return out;
  }

  function interleaveChannels(channels) {
    if (!channels || typeof channels.length !== 'number' || channels.length === 0) {
      throw new Error('Provide at least one channel of audio samples.');
    }
    var frameCount = channels[0].length;
    var out = new Float32Array(frameCount * channels.length);
    var c;
    var i;
    for (c = 0; c < channels.length; c++) {
      if (channels[c].length !== frameCount) {
        throw new Error('All audio channels must have the same length.');
      }
      for (i = 0; i < frameCount; i++) {
        out[i * channels.length + c] = channels[c][i];
      }
    }
    return out;
  }

  function encodeWav(samples, sampleRate, channels) {
    if (!samples || typeof samples.length !== 'number' || samples.length === 0) {
      throw new Error('Provide at least one audio sample to encode.');
    }
    if (typeof sampleRate !== 'number' || isNaN(sampleRate) || sampleRate <= 0) {
      throw new Error('Sample rate must be a number above zero.');
    }
    if (channels !== 1 && channels !== 2) {
      throw new Error('Channels must be 1 for mono or 2 for stereo.');
    }
    var frameCount = Math.floor(samples.length / channels);
    if (frameCount === 0) {
      throw new Error('Provide enough samples for at least one audio frame.');
    }
    var dataSize = frameCount * channels * 2;
    var buffer = new ArrayBuffer(44 + dataSize);
    var view = new DataView(buffer);
    var i;
    var sample;
    var intSample;
    function writeText(offset, text) {
      var j;
      for (j = 0; j < text.length; j++) {
        view.setUint8(offset + j, text.charCodeAt(j));
      }
    }
    writeText(0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    writeText(8, 'WAVE');
    writeText(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channels, true);
    view.setUint32(24, Math.round(sampleRate), true);
    view.setUint32(28, Math.round(sampleRate) * channels * 2, true);
    view.setUint16(32, channels * 2, true);
    view.setUint16(34, 16, true);
    writeText(36, 'data');
    view.setUint32(40, dataSize, true);
    for (i = 0; i < frameCount * channels; i++) {
      sample = samples[i];
      if (typeof sample !== 'number' || isNaN(sample)) {
        throw new Error('Every audio sample must be a number.');
      }
      if (sample > 1) { sample = 1; }
      if (sample < -1) { sample = -1; }
      intSample = sample < 0 ? Math.round(sample * 32768) : Math.round(sample * 32767);
      view.setInt16(44 + i * 2, intSample, true);
    }
    return buffer;
  }

  function speedSummary(durationSeconds, speed) {
    var newDuration = outputDurationSeconds(durationSeconds, speed);
    return 'A ' + durationSeconds + ' second clip at ' + speed + ' times speed becomes a ' + newDuration + ' second clip.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { outputDurationSeconds: outputDurationSeconds, resampleSamples: resampleSamples, interleaveChannels: interleaveChannels, encodeWav: encodeWav, speedSummary: speedSummary };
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
      row.setAttribute('class', 'asc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'asc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'asc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="audio-speed-changer"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#asc-file');
    var speedInput = root.querySelector('#asc-speed');
    var result = root.querySelector('#asc-result');
    var error = root.querySelector('#asc-error');
    var status = root.querySelector('#asc-status');
    var chart = root.querySelector('#asc-chart');
    var player = root.querySelector('#asc-player');
    var currentBlob = null;
    if (!fileInput || !speedInput || !result || !error || !status || !chart || !player) { return; }

    function showOutcome(originalSeconds, newSeconds, note) {
      var lines = [];
      lines.push('Original duration: ' + originalSeconds + ' seconds.');
      lines.push('New duration: ' + newSeconds + ' seconds.');
      lines.push(note);
      result.textContent = lines.join('\n');
      renderChart(chart, [
        { label: 'Original duration', num: originalSeconds, text: originalSeconds + ' seconds' },
        { label: 'New duration', num: newSeconds, text: newSeconds + ' seconds' }
      ]);
    }

    function runNow() {
      error.textContent = '';
      status.textContent = '';
      var speed = Number(speedInput.value);
      var file = fileInput.files && fileInput.files[0];
      if (!file) {
        error.textContent = 'Choose an audio file first, or press Try an example to see how the tool works.';
        return;
      }
      if (isNaN(speed) || speed <= 0) {
        error.textContent = 'Speed must be a number above zero.';
        return;
      }
      if (speed < 0.25 || speed > 4) {
        error.textContent = 'Speed must be between 0.25 and 4.';
        return;
      }
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        error.textContent = 'Your browser does not support the Web Audio API, so this tool cannot run here.';
        return;
      }
      status.textContent = 'Reading your audio file.';
      var reader = new FileReader();
      reader.onload = function () {
        var ctx = new AudioCtx();
        ctx.decodeAudioData(reader.result).then(function (decoded) {
          var channels = [];
          var resampled = [];
          var c;
          for (c = 0; c < decoded.numberOfChannels; c++) {
            resampled.push(resampleSamples(decoded.getChannelData(c), speed));
          }
          var interleaved = interleaveChannels(resampled);
          var wavBuffer = encodeWav(interleaved, decoded.sampleRate, decoded.numberOfChannels);
          currentBlob = new Blob([wavBuffer], { type: 'audio/wav' });
          var url = URL.createObjectURL(currentBlob);
          player.setAttribute('src', url);
          var originalSeconds = Math.round(decoded.duration * 10) / 10;
          var newSeconds = Math.round(outputDurationSeconds(decoded.duration, speed) * 10) / 10;
          showOutcome(originalSeconds, newSeconds, 'Press Download result to save the new audio as a WAV file, or press play above to hear it.');
          status.textContent = 'Done. Your new audio is ready below.';
        }, function () {
          error.textContent = 'That file could not be read as audio. Try an MP3, WAV or OGG file.';
          status.textContent = '';
        });
      };
      reader.onerror = function () {
        error.textContent = 'That file could not be read. Try a different audio file.';
        status.textContent = '';
      };
      reader.readAsArrayBuffer(file);
    }

    function clearAll() {
      fileInput.value = '';
      speedInput.value = '2';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      player.removeAttribute('src');
      currentBlob = null;
      speedInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#asc-run').addEventListener('click', runNow);
    root.querySelector('#asc-clear').addEventListener('click', clearAll);
    root.querySelector('#asc-example').addEventListener('click', function () {
      error.textContent = '';
      speedInput.value = '2';
      var originalSeconds = 10;
      var newSeconds = outputDurationSeconds(originalSeconds, 2);
      showOutcome(originalSeconds, newSeconds, 'Example: a 10 second clip at 2 times speed becomes a 5 second clip. Choose your own audio file and press Change speed to make a real one.');
      status.textContent = 'Example ready. Choose an audio file to change its speed for real.';
    });
    root.querySelector('#asc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#asc-download').addEventListener('click', function () {
      if (currentBlob) {
        downloadBlob(currentBlob, 'audio-speed-changer.wav');
        status.textContent = 'Audio downloaded.';
        return;
      }
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadText(result.textContent + '\n', 'audio-speed-changer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
