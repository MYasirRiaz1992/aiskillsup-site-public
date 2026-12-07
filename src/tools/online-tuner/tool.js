(function () {
  'use strict';

  var NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

  function noteName(freq) {
    var freqNum = Number(freq);
    if (isNaN(freqNum) || !isFinite(freqNum) || freqNum <= 0) {
      throw new Error('Frequency must be a number above zero.');
    }
    var midi = Math.round(69 + 12 * (Math.log(freqNum / 440) / Math.log(2)));
    if (midi < 0 || midi > 127) {
      throw new Error('Frequency is outside the range of musical notes.');
    }
    var name = NOTE_NAMES[midi % 12];
    var octave = Math.floor(midi / 12) - 1;
    return name + octave;
  }

  function centsOff(freq, targetFreq) {
    var freqNum = Number(freq);
    var targetNum = Number(targetFreq);
    if (isNaN(freqNum) || !isFinite(freqNum) || freqNum <= 0) {
      throw new Error('Frequency must be a number above zero.');
    }
    if (isNaN(targetNum) || !isFinite(targetNum) || targetNum <= 0) {
      throw new Error('Target frequency must be a number above zero.');
    }
    return 1200 * (Math.log(freqNum / targetNum) / Math.log(2));
  }

  function nearestNote(freq) {
    var freqNum = Number(freq);
    var midi = Math.round(69 + 12 * (Math.log(freqNum / 440) / Math.log(2)));
    var targetFreq = 440 * Math.pow(2, (midi - 69) / 12);
    return { name: noteName(freqNum), targetFreq: targetFreq, cents: centsOff(freqNum, targetFreq) };
  }

  function tunerText(freq) {
    var near = nearestNote(freq);
    var lines = [];
    var word;
    lines.push('Online Tuner');
    lines.push('Heard frequency: ' + Number(freq).toFixed(2) + ' hertz');
    lines.push('Note: ' + near.name);
    lines.push('Nearest note frequency: ' + near.targetFreq.toFixed(2) + ' hertz');
    if (Math.abs(near.cents) < 5) {
      word = 'in tune';
    } else if (near.cents > 0) {
      word = 'sharp, which means a little high';
    } else {
      word = 'flat, which means a little low';
    }
    lines.push('Off by: ' + near.cents.toFixed(1) + ' cents, ' + word);
    return lines.join('\n');
  }

  function autoCorrelatePitch(buf, sampleRate) {
    var size = buf.length;
    var rms = 0;
    var i;
    for (i = 0; i < size; i++) {
      rms = rms + buf[i] * buf[i];
    }
    rms = Math.sqrt(rms / size);
    if (rms < 0.01) { return -1; }
    var bestOffset = -1;
    var bestScore = 0;
    var offset;
    var score;
    var j;
    for (offset = 16; offset < size / 2; offset++) {
      score = 0;
      for (j = 0; j < size / 2; j++) {
        score = score + buf[j] * buf[j + offset];
      }
      if (score > bestScore) {
        bestScore = score;
        bestOffset = offset;
      }
    }
    if (bestOffset < 0) { return -1; }
    return sampleRate / bestOffset;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { noteName: noteName, centsOff: centsOff, nearestNote: nearestNote, tunerText: tunerText, autoCorrelatePitch: autoCorrelatePitch };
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

  function renderChart(chartEl, freqNum, targetFreq) {
    var rows = [
      { label: 'Heard note', num: freqNum },
      { label: 'Nearest note', num: targetFreq }
    ];
    var maxNum = freqNum;
    if (targetFreq > maxNum) { maxNum = targetFreq; }
    if (maxNum <= 0) { maxNum = 1; }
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
      row.setAttribute('class', 'ot-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ot-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ot-chart-bar');
      pct = Math.round(rows[i].num / maxNum * 100);
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].num.toFixed(2) + ' Hz';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="online-tuner"]');
    if (!root) { return; }
    var runBtn = root.querySelector('#ot-calc');
    var result = root.querySelector('#ot-result');
    var error = root.querySelector('#ot-error');
    var status = root.querySelector('#ot-status');
    var chart = root.querySelector('#ot-chart');
    if (!runBtn || !result || !error || !status || !chart) { return; }
    var audioCtx = null;
    var analyser = null;
    var streamRef = null;
    var rafId = null;
    var listening = false;

    function showPitch(freqNum) {
      var near = nearestNote(freqNum);
      result.textContent = tunerText(freqNum);
      renderChart(chart, freqNum, near.targetFreq);
      if (Math.abs(near.cents) < 5) {
        status.textContent = near.name + ' is in tune.';
      } else if (near.cents > 0) {
        status.textContent = near.name + ' is ' + near.cents.toFixed(1) + ' cents sharp. Tune down a little.';
      } else {
        status.textContent = near.name + ' is ' + Math.abs(near.cents).toFixed(1) + ' cents flat. Tune up a little.';
      }
    }

    function listenLoop() {
      if (!listening || !analyser) { return; }
      var buf = new Float32Array(2048);
      analyser.getFloatTimeDomainData(buf);
      var freqNum = autoCorrelatePitch(buf, audioCtx.sampleRate);
      if (freqNum > 0 && freqNum >= 50 && freqNum <= 2000) {
        showPitch(freqNum);
      }
      rafId = window.requestAnimationFrame(listenLoop);
    }

    function stopListening() {
      listening = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (streamRef) {
        var tracks = streamRef.getTracks();
        var i;
        for (i = 0; i < tracks.length; i++) {
          tracks[i].stop();
        }
        streamRef = null;
      }
      if (audioCtx && audioCtx.close) {
        audioCtx.close();
        audioCtx = null;
      }
      analyser = null;
      runBtn.textContent = 'Start listening';
    }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      if (listening) {
        stopListening();
        status.textContent = 'Listening stopped.';
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        error.textContent = 'Your browser does not support microphone access for the tuner.';
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        streamRef = stream;
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioCtx();
        var source = audioCtx.createMediaStreamSource(stream);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 2048;
        source.connect(analyser);
        listening = true;
        runBtn.textContent = 'Stop listening';
        status.textContent = 'Listening. Play a note on your instrument.';
      }, function () {
        error.textContent = 'Microphone access was blocked. Allow the microphone and try again, or use the example.';
      });
      if (listening) { listenLoop(); }
      window.setTimeout(function () {
        if (listening && !rafId) { listenLoop(); }
      }, 100);
    }

    function clearAll() {
      stopListening();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      runBtn.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    runBtn.addEventListener('click', calcNow);
    root.querySelector('#ot-clear').addEventListener('click', clearAll);
    root.querySelector('#ot-example').addEventListener('click', function () {
      stopListening();
      error.textContent = '';
      status.textContent = '';
      var near = nearestNote(445);
      result.textContent = tunerText(445);
      renderChart(chart, 445, near.targetFreq);
      status.textContent = 'Example: 445 hertz is the note A4, about 19.6 cents sharp. Press Start listening to tune a real note.';
    });
    root.querySelector('#ot-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ot-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'online-tuner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
