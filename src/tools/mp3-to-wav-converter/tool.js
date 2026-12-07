(function () {
  'use strict';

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

  function wavDurationSeconds(sampleCount, sampleRate) {
    var countNum = Number(sampleCount);
    var rateNum = Number(sampleRate);
    if (isNaN(countNum) || isNaN(rateNum) || rateNum <= 0) {
      throw new Error('Sample count and sample rate must be numbers, and the sample rate must be more than zero.');
    }
    if (countNum < 0) {
      throw new Error('Sample count cannot be less than zero.');
    }
    return countNum / rateNum;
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

  function wavText(sampleCount, channels, sampleRate) {
    var bytes = wavByteLength(sampleCount, channels);
    var seconds = wavDurationSeconds(sampleCount, sampleRate);
    return 'WAV file ready. Length: ' + seconds + ' seconds. Channels: ' + channels + '. Sample rate: ' + sampleRate + ' Hz. Size: ' + bytes + ' bytes.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { wavByteLength: wavByteLength, wavDurationSeconds: wavDurationSeconds, encodeWav: encodeWav, wavText: wavText };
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

  function renderChart(chartEl, inputSeconds, outputSeconds) {
    var rows = [
      { label: 'Input sound', num: inputSeconds },
      { label: 'WAV output', num: outputSeconds }
    ];
    var maxAmount = inputSeconds;
    if (outputSeconds > maxAmount) { maxAmount = outputSeconds; }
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
      row.setAttribute('class', 'mw-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' seconds';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mw-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mw-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="mp3-to-wav-converter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#mw-file');
    var result = root.querySelector('#mw-result');
    var error = root.querySelector('#mw-error');
    var status = root.querySelector('#mw-status');
    var chart = root.querySelector('#mw-chart');
    if (!fileInput || !result || !error || !status || !chart) { return; }
    var savedBlob = null;
    var savedSeconds = 0;

    function finishConvert(channelData, sampleRate, seconds) {
      var buffer;
      try {
        buffer = encodeWav(channelData, sampleRate);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      savedBlob = new Blob([buffer], { type: 'audio/wav' });
      savedSeconds = seconds;
      var sampleCount = channelData[0].length;
      result.textContent = wavText(sampleCount, channelData.length, sampleRate);
      renderChart(chart, seconds, seconds);
      status.textContent = 'Conversion done. Press Download result to save the WAV file.';
    }

    function runNow() {
      error.textContent = '';
      status.textContent = '';
      if (!fileInput.files || fileInput.files.length === 0) {
        error.textContent = 'Choose an MP3 file first.';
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
          finishConvert(channels, decoded.sampleRate, decoded.duration);
        }, function () {
          error.textContent = 'That file could not be decoded as audio. Choose a valid MP3 file.';
        });
      };
      reader.onerror = function () {
        error.textContent = 'That file could not be read. Try again.';
      };
      reader.readAsArrayBuffer(file);
    }

    function clearAll() {
      fileInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      savedBlob = null;
      savedSeconds = 0;
      fileInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mw-run').addEventListener('click', runNow);
    root.querySelector('#mw-clear').addEventListener('click', clearAll);
    root.querySelector('#mw-example').addEventListener('click', function () {
      error.textContent = '';
      var sampleRate = 44100;
      var tone = new Float32Array(sampleRate);
      var i;
      for (i = 0; i < sampleRate; i++) {
        tone[i] = Math.sin(2 * Math.PI * 440 * i / sampleRate) * 0.5;
      }
      finishConvert([tone], sampleRate, 1);
      status.textContent = 'Example: a 1 second 44100 Hz mono tone gives a WAV file of 88244 bytes.';
    });
    root.querySelector('#mw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mw-download').addEventListener('click', function () {
      if (!savedBlob) { status.textContent = 'Nothing to download yet. Convert an MP3 file first.'; return; }
      downloadBlob(savedBlob, 'converted.wav');
      status.textContent = 'WAV file downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
