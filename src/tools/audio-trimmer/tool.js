(function () {
  'use strict';

  function trimLengthSeconds(startSeconds, endSeconds, durationSeconds) {
    var startNum = Number(startSeconds);
    var endNum = Number(endSeconds);
    var durNum = Number(durationSeconds);
    if (isNaN(startNum) || isNaN(endNum) || isNaN(durNum)) {
      throw new Error('Start time, end time and clip length must be numbers.');
    }
    if (startNum < 0 || endNum < 0 || durNum <= 0) {
      throw new Error('Times cannot be less than zero, and the clip length must be more than zero.');
    }
    if (endNum <= startNum) {
      throw new Error('End time must be after start time.');
    }
    if (endNum > durNum) {
      throw new Error('End time cannot be past the end of the clip.');
    }
    return endNum - startNum;
  }

  function trimSampleRange(startSeconds, endSeconds, sampleRate, durationSeconds) {
    var length = trimLengthSeconds(startSeconds, endSeconds, durationSeconds);
    var rateNum = Number(sampleRate);
    if (isNaN(rateNum) || rateNum <= 0) {
      throw new Error('Sample rate must be a number more than zero.');
    }
    var startSample = Math.floor(Number(startSeconds) * rateNum);
    var endSample = Math.floor(Number(endSeconds) * rateNum);
    return { startSample: startSample, endSample: endSample, sampleCount: endSample - startSample, lengthSeconds: length };
  }

  function wavByteLength(sampleCount, channels) {
    var countNum = Number(sampleCount);
    var chanNum = Number(channels);
    if (isNaN(countNum) || isNaN(chanNum)) {
      throw new Error('Sample count and channel count must be numbers.');
    }
    if (countNum < 0 || Math.floor(countNum) !== countNum) {
      throw new Error('Sample count must be a whole number of zero or more.');
    }
    if (chanNum !== 1 && chanNum !== 2) {
      throw new Error('Channel count must be 1 for mono or 2 for stereo.');
    }
    return 44 + countNum * chanNum * 2;
  }

  function writeText(view, offset, text) {
    var i;
    for (i = 0; i < text.length; i++) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  }

  function encodeWav(channelData, sampleRate) {
    var rateNum = Number(sampleRate);
    if (isNaN(rateNum) || rateNum <= 0 || Math.floor(rateNum) !== rateNum) {
      throw new Error('Sample rate must be a whole number more than zero.');
    }
    if (!channelData || channelData.length === 0 || channelData.length > 2) {
      throw new Error('Give one channel for mono or two channels for stereo.');
    }
    var channels = channelData.length;
    var sampleCount = channelData[0].length;
    var c;
    var i;
    for (c = 0; c < channels; c++) {
      if (!channelData[c] || channelData[c].length !== sampleCount) {
        throw new Error('All channels must have the same number of samples.');
      }
    }
    var totalBytes = wavByteLength(sampleCount, channels);
    var buffer = new ArrayBuffer(totalBytes);
    var view = new DataView(buffer);
    writeText(view, 0, 'RIFF');
    view.setUint32(4, totalBytes - 8, true);
    writeText(view, 8, 'WAVE');
    writeText(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channels, true);
    view.setUint32(24, rateNum, true);
    view.setUint32(28, rateNum * channels * 2, true);
    view.setUint16(32, channels * 2, true);
    view.setUint16(34, 16, true);
    writeText(view, 36, 'data');
    view.setUint32(40, sampleCount * channels * 2, true);
    var offset = 44;
    var sample;
    for (i = 0; i < sampleCount; i++) {
      for (c = 0; c < channels; c++) {
        sample = channelData[c][i];
        if (isNaN(sample)) {
          throw new Error('Samples must be numbers.');
        }
        if (sample > 1) { sample = 1; }
        if (sample < -1) { sample = -1; }
        view.setInt16(offset, Math.round(sample * 32767), true);
        offset += 2;
      }
    }
    return buffer;
  }

  function trimText(startSeconds, endSeconds, durationSeconds) {
    var length = trimLengthSeconds(startSeconds, endSeconds, durationSeconds);
    return 'Trimmed clip: from ' + startSeconds + ' seconds to ' + endSeconds + ' seconds. Output length: ' + length + ' seconds. WAV ready to download.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { trimLengthSeconds: trimLengthSeconds, trimSampleRange: trimSampleRange, wavByteLength: wavByteLength, encodeWav: encodeWav, trimText: trimText };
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

  function renderChart(chartEl, keptSeconds, removedSeconds) {
    var rows = [
      { label: 'Kept sound', num: keptSeconds },
      { label: 'Removed sound', num: removedSeconds }
    ];
    var maxAmount = keptSeconds + removedSeconds;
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
      row.setAttribute('class', 'at-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' seconds';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'at-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'at-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="audio-trimmer"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#at-file');
    var startInput = root.querySelector('#at-start');
    var endInput = root.querySelector('#at-end');
    var result = root.querySelector('#at-result');
    var error = root.querySelector('#at-error');
    var status = root.querySelector('#at-status');
    var chart = root.querySelector('#at-chart');
    if (!fileInput || !startInput || !endInput || !result || !error || !status || !chart) { return; }
    var savedBlob = null;

    function finishTrim(channelData, sampleRate, startSeconds, endSeconds, durationSeconds) {
      var range;
      try {
        range = trimSampleRange(startSeconds, endSeconds, sampleRate, durationSeconds);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      var sliced = [];
      var c;
      for (c = 0; c < channelData.length; c++) {
        sliced.push(channelData[c].slice(range.startSample, range.endSample));
      }
      var buffer;
      try {
        buffer = encodeWav(sliced, sampleRate);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      savedBlob = new Blob([buffer], { type: 'audio/wav' });
      result.textContent = trimText(startSeconds, endSeconds, durationSeconds);
      renderChart(chart, range.lengthSeconds, durationSeconds - range.lengthSeconds);
      status.textContent = 'Trim done. Press Download result to save the WAV file.';
    }

    function runNow() {
      error.textContent = '';
      status.textContent = '';
      if (!fileInput.files || fileInput.files.length === 0) {
        error.textContent = 'Choose an audio file first.';
        return;
      }
      if (typeof AudioContext === 'undefined' && typeof webkitAudioContext === 'undefined') {
        error.textContent = 'Audio decoding is not supported in this browser.';
        return;
      }
      var AudioCtx = typeof AudioContext !== 'undefined' ? AudioContext : webkitAudioContext;
      var ctx = new AudioCtx();
      var file = fileInput.files[0];
      var reader = new FileReader();
      reader.onload = function () {
        ctx.decodeAudioData(reader.result).then(function (decoded) {
          var channels = [];
          var c;
          for (c = 0; c < decoded.numberOfChannels; c++) {
            channels.push(decoded.getChannelData(c));
          }
          finishTrim(channels, decoded.sampleRate, startInput.value, endInput.value, decoded.duration);
        }, function () {
          error.textContent = 'That file could not be decoded as audio. Choose a valid audio file.';
        });
      };
      reader.onerror = function () {
        error.textContent = 'That file could not be read. Try again.';
      };
      reader.readAsArrayBuffer(file);
    }

    function clearAll() {
      fileInput.value = '';
      startInput.value = '';
      endInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      savedBlob = null;
      startInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#at-run').addEventListener('click', runNow);
    root.querySelector('#at-clear').addEventListener('click', clearAll);
    root.querySelector('#at-example').addEventListener('click', function () {
      error.textContent = '';
      startInput.value = '2';
      endInput.value = '5';
      var sampleRate = 44100;
      var full = new Float32Array(sampleRate * 10);
      var i;
      for (i = 0; i < full.length; i++) {
        full[i] = Math.sin(2 * Math.PI * 440 * i / sampleRate) * 0.5;
      }
      finishTrim([full], sampleRate, 2, 5, 10);
      status.textContent = 'Example: trimming a 10 second clip from 2 seconds to 5 seconds gives a 3 second output.';
    });
    root.querySelector('#at-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#at-download').addEventListener('click', function () {
      if (!savedBlob) { status.textContent = 'Nothing to download yet. Trim an audio file first.'; return; }
      downloadBlob(savedBlob, 'trimmed-audio.wav');
      status.textContent = 'Trimmed audio downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
