(function () {
  'use strict';

  function scaleSample(sample, factor) {
    if (typeof sample !== 'number' || isNaN(sample)) {
      throw new Error('Sample must be a number.');
    }
    if (typeof factor !== 'number' || isNaN(factor) || factor < 0) {
      throw new Error('Boost factor must be a number of zero or more.');
    }
    var scaled = sample * factor;
    if (scaled > 1) { return 1; }
    if (scaled < -1) { return -1; }
    return scaled;
  }

  function boostSamples(samples, factor) {
    if (!samples || typeof samples.length !== 'number' || samples.length === 0) {
      throw new Error('Provide at least one audio sample to boost.');
    }
    if (typeof factor !== 'number' || isNaN(factor) || factor < 0) {
      throw new Error('Boost factor must be a number of zero or more.');
    }
    var out = new Float32Array(samples.length);
    var i;
    for (i = 0; i < samples.length; i++) {
      out[i] = scaleSample(samples[i], factor);
    }
    return out;
  }

  function countClipped(samples, factor) {
    if (!samples || typeof samples.length !== 'number') {
      throw new Error('Provide audio samples to check for clipping.');
    }
    if (typeof factor !== 'number' || isNaN(factor) || factor < 0) {
      throw new Error('Boost factor must be a number of zero or more.');
    }
    var count = 0;
    var i;
    for (i = 0; i < samples.length; i++) {
      if (Math.abs(samples[i] * factor) > 1) { count++; }
    }
    return count;
  }

  function peakSample(samples) {
    if (!samples || typeof samples.length !== 'number' || samples.length === 0) {
      throw new Error('Provide at least one audio sample to measure.');
    }
    var peak = 0;
    var i;
    var absSample;
    for (i = 0; i < samples.length; i++) {
      if (typeof samples[i] !== 'number' || isNaN(samples[i])) {
        throw new Error('Every audio sample must be a number.');
      }
      absSample = Math.abs(samples[i]);
      if (absSample > peak) { peak = absSample; }
    }
    return peak;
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

  function boostSummary(sample, factor) {
    return 'A sample of ' + sample + ' boosted by ' + factor + ' times becomes ' + scaleSample(sample, factor) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { scaleSample: scaleSample, boostSamples: boostSamples, countClipped: countClipped, peakSample: peakSample, interleaveChannels: interleaveChannels, encodeWav: encodeWav, boostSummary: boostSummary };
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
      row.setAttribute('class', 'avb-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'avb-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'avb-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="audio-volume-booster"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#avb-file');
    var factorInput = root.querySelector('#avb-factor');
    var result = root.querySelector('#avb-result');
    var error = root.querySelector('#avb-error');
    var status = root.querySelector('#avb-status');
    var chart = root.querySelector('#avb-chart');
    var player = root.querySelector('#avb-player');
    var currentBlob = null;
    if (!fileInput || !factorInput || !result || !error || !status || !chart || !player) { return; }

    function showOutcome(originalPeak, boostedPeak, clippedCount, note) {
      var lines = [];
      lines.push('Original peak volume: ' + originalPeak + '.');
      lines.push('Boosted peak volume: ' + boostedPeak + '.');
      lines.push('Samples pushed past full volume: ' + clippedCount + '.');
      lines.push(note);
      result.textContent = lines.join('\n');
      renderChart(chart, [
        { label: 'Original peak', num: originalPeak, text: String(originalPeak) },
        { label: 'Boosted peak', num: boostedPeak, text: String(boostedPeak) }
      ]);
    }

    function runNow() {
      error.textContent = '';
      status.textContent = '';
      var factor = Number(factorInput.value);
      var file = fileInput.files && fileInput.files[0];
      if (!file) {
        error.textContent = 'Choose an audio file first, or press Try an example to see how the tool works.';
        return;
      }
      if (isNaN(factor) || factor < 0) {
        error.textContent = 'Boost factor must be a number of zero or more.';
        return;
      }
      if (factor < 0.1 || factor > 5) {
        error.textContent = 'Boost factor must be between 0.1 and 5.';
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
          var boosted = [];
          var c;
          var originalPeak = 0;
          var channelPeak;
          var clippedTotal = 0;
          for (c = 0; c < decoded.numberOfChannels; c++) {
            var channelData = decoded.getChannelData(c);
            channelPeak = peakSample(channelData);
            if (channelPeak > originalPeak) { originalPeak = channelPeak; }
            clippedTotal = clippedTotal + countClipped(channelData, factor);
            boosted.push(boostSamples(channelData, factor));
          }
          var interleaved = interleaveChannels(boosted);
          var wavBuffer = encodeWav(interleaved, decoded.sampleRate, decoded.numberOfChannels);
          currentBlob = new Blob([wavBuffer], { type: 'audio/wav' });
          var url = URL.createObjectURL(currentBlob);
          player.setAttribute('src', url);
          var boostedPeak = peakSample(interleaved);
          var roundedOriginal = Math.round(originalPeak * 100) / 100;
          var roundedBoosted = Math.round(boostedPeak * 100) / 100;
          showOutcome(roundedOriginal, roundedBoosted, clippedTotal, 'Press Download result to save the louder audio as a WAV file, or press play above to hear it.');
          status.textContent = 'Done. Your louder audio is ready below.';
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
      factorInput.value = '2';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      player.removeAttribute('src');
      currentBlob = null;
      factorInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#avb-run').addEventListener('click', runNow);
    root.querySelector('#avb-clear').addEventListener('click', clearAll);
    root.querySelector('#avb-example').addEventListener('click', function () {
      error.textContent = '';
      factorInput.value = '2';
      var originalPeak = 0.5;
      var boostedPeak = scaleSample(originalPeak, 2);
      showOutcome(originalPeak, boostedPeak, 0, 'Example: boosting a sample of 0.5 by 2 times gives 1.0, which is full volume. Choose your own audio file and press Boost volume to make a real one.');
      status.textContent = 'Example ready. Choose an audio file to boost its volume for real.';
    });
    root.querySelector('#avb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#avb-download').addEventListener('click', function () {
      if (currentBlob) {
        downloadBlob(currentBlob, 'audio-volume-booster.wav');
        status.textContent = 'Audio downloaded.';
        return;
      }
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadText(result.textContent + '\n', 'audio-volume-booster-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
