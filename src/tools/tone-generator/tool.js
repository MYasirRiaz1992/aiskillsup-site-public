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

  function toneText(freq, waveText, durationNum) {
    var freqNum = Number(freq);
    var near = nearestNote(freqNum);
    var lines = [];
    lines.push('Tone Generator');
    lines.push('Frequency: ' + freqNum + ' hertz');
    lines.push('Note: ' + near.name);
    lines.push('Nearest note frequency: ' + near.targetFreq.toFixed(2) + ' hertz');
    lines.push('Off by: ' + near.cents.toFixed(1) + ' cents');
    lines.push('Wave shape: ' + waveText);
    lines.push('Length: ' + durationNum + ' seconds');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { noteName: noteName, centsOff: centsOff, nearestNote: nearestNote, toneText: toneText };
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

  function renderChart(chartEl, freqNum) {
    var rows = [
      { label: 'Your tone', num: freqNum },
      { label: 'C4', num: 261.63 },
      { label: 'A4', num: 440 },
      { label: 'C5', num: 523.25 }
    ];
    var maxNum = freqNum;
    var i;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxNum) { maxNum = rows[i].num; }
    }
    if (maxNum <= 0) { maxNum = 1; }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'tg-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tg-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="tone-generator"]');
    if (!root) { return; }
    var freqInput = root.querySelector('#tg-freq');
    var durationInput = root.querySelector('#tg-duration');
    var waveSelect = root.querySelector('#tg-wave');
    var result = root.querySelector('#tg-result');
    var error = root.querySelector('#tg-error');
    var status = root.querySelector('#tg-status');
    var chart = root.querySelector('#tg-chart');
    if (!freqInput || !durationInput || !waveSelect || !result || !error || !status || !chart) { return; }
    var audioCtx = null;

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var freqNum = Number(freqInput.value);
      var durationNum = Number(durationInput.value);
      var waveText = waveSelect.value;
      if (isNaN(durationNum) || durationNum <= 0 || durationNum > 10) {
        error.textContent = 'Length must be a number above zero and 10 seconds or less.';
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      var near;
      try {
        near = nearestNote(freqNum);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = toneText(freqNum, waveText, durationNum);
      renderChart(chart, freqNum);
      try {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) {
          status.textContent = 'Your browser does not support audio for the tone. The note is shown above.';
          return;
        }
        if (!audioCtx) { audioCtx = new AudioCtx(); }
        if (audioCtx.resume) { audioCtx.resume(); }
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.frequency.value = freqNum;
        osc.type = waveText;
        gain.gain.value = 0.4;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + durationNum);
        status.textContent = 'Playing ' + near.name + ' at ' + freqNum + ' hertz.';
      } catch (e) {
        status.textContent = 'Sound did not start. The note is shown above.';
      }
    }

    function clearAll() {
      freqInput.value = '440';
      durationInput.value = '2';
      waveSelect.value = 'sine';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      freqInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tg-calc').addEventListener('click', calcNow);
    root.querySelector('#tg-clear').addEventListener('click', clearAll);
    root.querySelector('#tg-example').addEventListener('click', function () {
      freqInput.value = '440';
      durationInput.value = '2';
      waveSelect.value = 'sine';
      error.textContent = '';
      status.textContent = '';
      result.textContent = toneText(440, 'sine', 2);
      renderChart(chart, 440);
      status.textContent = 'Example: 440 hertz is the note A4. Press Play tone to hear it.';
    });
    root.querySelector('#tg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'tone-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
