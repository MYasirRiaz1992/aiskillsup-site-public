(function () {
  'use strict';

  function mergeLengthSeconds(durations) {
    if (!durations || durations.length === 0) {
      throw new Error('Give at least one clip length to merge.');
    }
    var total = 0;
    var i;
    var num;
    for (i = 0; i < durations.length; i++) {
      num = Number(durations[i]);
      if (isNaN(num)) {
        throw new Error('Each clip length must be a number.');
      }
      if (num < 0) {
        throw new Error('Clip lengths cannot be less than zero.');
      }
      total = total + num;
    }
    return total;
  }

  function mergeSampleCounts(counts) {
    if (!counts || counts.length === 0) {
      throw new Error('Give at least one sample count to merge.');
    }
    var total = 0;
    var i;
    var num;
    for (i = 0; i < counts.length; i++) {
      num = Number(counts[i]);
      if (isNaN(num) || num < 0 || Math.floor(num) !== num) {
        throw new Error('Each sample count must be a whole number of zero or more.');
      }
      total = total + num;
    }
    return total;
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

  function mergeText(durations) {
    var total = mergeLengthSeconds(durations);
    var parts = [];
    var i;
    for (i = 0; i < durations.length; i++) {
      parts.push(durations[i] + ' seconds');
    }
    return 'Merged ' + durations.length + ' clips (' + parts.join(' + ') + ') into one clip of ' + total + ' seconds. WAV ready to download.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mergeLengthSeconds: mergeLengthSeconds, mergeSampleCounts: mergeSampleCounts, wavByteLength: wavByteLength, encodeWav: encodeWav, mergeText: mergeText };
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

  function renderChart(chartEl, durations) {
    var total = mergeLengthSeconds(durations);
    var maxAmount = total;
    if (maxAmount <= 0) { maxAmount = 1; }
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < durations.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'am-chart-row');
      label = document.createElement('span');
      label.textContent = 'Clip ' + (i + 1) + ': ' + durations[i] + ' seconds';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'am-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'am-chart-bar');
      pct = Math.round(durations[i] / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && durations[i] > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = durations[i] + ' seconds';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
    var totalRow = document.createElement('div');
    totalRow.setAttribute('class', 'am-chart-row');
    var totalLabel = document.createElement('span');
    totalLabel.textContent = 'Merged total: ' + total + ' seconds';
    totalRow.appendChild(totalLabel);
    chartEl.appendChild(totalRow);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="audio-merger"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#am-files');
    var result = root.querySelector('#am-result');
    var error = root.querySelector('#am-error');
    var status = root.querySelector('#am-status');
    var chart = root.querySelector('#am-chart');
    if (!fileInput || !result || !error || !status || !chart) { return; }
    var savedBlob = null;

    function finishMerge(decodedList) {
      var sampleRate = decodedList[0].sampleRate;
      var channels = decodedList[0].numberOfChannels;
      var durations = [];
      var i;
      var c;
      var d;
      for (i = 0; i < decodedList.length; i++) {
        if (decodedList[i].sampleRate !== sampleRate || decodedList[i].numberOfChannels !== channels) {
          error.textContent = 'All clips must have the same sample rate and channel count. Convert them to the same format first.';
          return;
        }
        durations.push(decodedList[i].duration);
      }
      var merged = [];
      for (c = 0; c < channels; c++) {
        var totalSamples = 0;
        for (d = 0; d < decodedList.length; d++) {
          totalSamples += decodedList[d].getChannelData(c).length;
        }
        var joined = new Float32Array(totalSamples);
        var pos = 0;
        for (d = 0; d < decodedList.length; d++) {
          var part = decodedList[d].getChannelData(c);
          joined.set(part, pos);
          pos += part.length;
        }
        merged.push(joined);
      }
      var buffer;
      try {
        buffer = encodeWav(merged, sampleRate);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      savedBlob = new Blob([buffer], { type: 'audio/wav' });
      result.textContent = mergeText(durations);
      renderChart(chart, durations);
      status.textContent = 'Merge done. Press Download result to save the WAV file.';
    }

    function runNow() {
      error.textContent = '';
      status.textContent = '';
      if (!fileInput.files || fileInput.files.length < 2) {
        error.textContent = 'Choose at least two audio files to merge.';
        return;
      }
      if (typeof AudioContext === 'undefined' && typeof webkitAudioContext === 'undefined') {
        error.textContent = 'Audio decoding is not supported in this browser.';
        return;
      }
      var AudioCtx = typeof AudioContext !== 'undefined' ? AudioContext : webkitAudioContext;
      var ctx = new AudioCtx();
      var files = [];
      var i;
      for (i = 0; i < fileInput.files.length; i++) {
        files.push(fileInput.files[i]);
      }
      var decodedList = [];
      var doneCount = 0;
      function decodeOne(index) {
        var reader = new FileReader();
        reader.onload = function () {
          ctx.decodeAudioData(reader.result).then(function (decoded) {
            decodedList[index] = decoded;
            doneCount++;
            if (doneCount === files.length) { finishMerge(decodedList); }
          }, function () {
            error.textContent = 'One of the files could not be decoded as audio. Choose valid audio files.';
          });
        };
        reader.onerror = function () {
          error.textContent = 'One of the files could not be read. Try again.';
        };
        reader.readAsArrayBuffer(files[index]);
      }
      for (i = 0; i < files.length; i++) {
        decodeOne(i);
      }
    }

    function clearAll() {
      fileInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      savedBlob = null;
      fileInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#am-run').addEventListener('click', runNow);
    root.querySelector('#am-clear').addEventListener('click', clearAll);
    root.querySelector('#am-example').addEventListener('click', function () {
      error.textContent = '';
      var sampleRate = 44100;
      function makeTone(seconds, freq) {
        var tone = new Float32Array(sampleRate * seconds);
        var i;
        for (i = 0; i < tone.length; i++) {
          tone[i] = Math.sin(2 * Math.PI * freq * i / sampleRate) * 0.5;
        }
        return tone;
      }
      var first = makeTone(2, 440);
      var second = makeTone(3, 660);
      var joined = new Float32Array(first.length + second.length);
      joined.set(first, 0);
      joined.set(second, first.length);
      var buffer;
      try {
        buffer = encodeWav([joined], sampleRate);
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      savedBlob = new Blob([buffer], { type: 'audio/wav' });
      result.textContent = mergeText([2, 3]);
      renderChart(chart, [2, 3]);
      status.textContent = 'Example: merging a 2 second clip and a 3 second clip gives a 5 second output.';
    });
    root.querySelector('#am-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#am-download').addEventListener('click', function () {
      if (!savedBlob) { status.textContent = 'Nothing to download yet. Merge audio files first.'; return; }
      downloadBlob(savedBlob, 'merged-audio.wav');
      status.textContent = 'Merged audio downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
