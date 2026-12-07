(function () {
  'use strict';

  function beatIntervalMs(bpm) {
    var bpmNum = Number(bpm);
    if (isNaN(bpmNum) || !isFinite(bpmNum) || bpmNum <= 0) {
      throw new Error('Beats per minute must be a number above zero.');
    }
    if (bpmNum > 600) {
      throw new Error('Beats per minute must be 600 or less.');
    }
    return 60000 / bpmNum;
  }

  function nextBeatTimes(bpm, count, startMs) {
    var interval = beatIntervalMs(bpm);
    var total = count === undefined ? 8 : Number(count);
    if (isNaN(total) || total < 1 || total > 64 || Math.floor(total) !== total) {
      throw new Error('Beats to show must be a whole number from 1 to 64.');
    }
    var start = startMs === undefined ? 0 : Number(startMs);
    if (isNaN(start) || start < 0) {
      throw new Error('Start time must be zero or more.');
    }
    var times = [];
    var i;
    for (i = 0; i < total; i++) {
      times.push(start + i * interval);
    }
    return times;
  }

  function metronomeText(bpm, count) {
    var interval = beatIntervalMs(bpm);
    var times = nextBeatTimes(bpm, count, 0);
    var lines = [];
    var i;
    lines.push('Metronome');
    lines.push('Tempo: ' + bpm + ' beats per minute');
    lines.push('Time between beats: ' + interval.toFixed(0) + ' milliseconds');
    lines.push('Next beat times in milliseconds:');
    for (i = 0; i < times.length; i++) {
      lines.push('  Beat ' + (i + 1) + ': ' + times[i].toFixed(0) + ' ms');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { beatIntervalMs: beatIntervalMs, nextBeatTimes: nextBeatTimes, metronomeText: metronomeText };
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

  function renderChart(chartEl, times) {
    var maxTime = times[times.length - 1];
    if (maxTime <= 0) { maxTime = 1; }
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < times.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'me-chart-row');
      label = document.createElement('span');
      label.textContent = 'Beat ' + (i + 1);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'me-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'me-chart-bar');
      pct = Math.round(times[i] / maxTime * 100);
      if (pct < 4 && times[i] > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = times[i].toFixed(0) + ' ms';
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="metronome"]');
    if (!root) { return; }
    var bpmInput = root.querySelector('#me-bpm');
    var beatsInput = root.querySelector('#me-beats');
    var runBtn = root.querySelector('#me-calc');
    var result = root.querySelector('#me-result');
    var error = root.querySelector('#me-error');
    var status = root.querySelector('#me-status');
    var chart = root.querySelector('#me-chart');
    if (!bpmInput || !beatsInput || !runBtn || !result || !error || !status || !chart) { return; }
    var audioCtx = null;
    var timerId = null;
    var playing = false;

    function playClick() {
      if (!audioCtx) { return; }
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.frequency.value = 1000;
      osc.type = 'sine';
      gain.gain.value = 0.5;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.09);
    }

    function stopPlaying() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
      playing = false;
      runBtn.textContent = 'Start metronome';
    }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var bpmNum = Number(bpmInput.value);
      var countNum = Number(beatsInput.value);
      var times;
      var interval;
      try {
        interval = beatIntervalMs(bpmNum);
        times = nextBeatTimes(bpmNum, countNum, 0);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = metronomeText(bpmNum, countNum);
      renderChart(chart, times);
      if (playing) {
        stopPlaying();
        status.textContent = 'Metronome stopped.';
        return;
      }
      try {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) {
          status.textContent = 'Your browser does not support audio for the metronome. The beat times are shown above.';
          return;
        }
        if (!audioCtx) { audioCtx = new AudioCtx(); }
        if (audioCtx.resume) { audioCtx.resume(); }
        playClick();
        timerId = window.setInterval(playClick, interval);
        playing = true;
        runBtn.textContent = 'Stop metronome';
        status.textContent = 'Metronome playing at ' + bpmNum + ' beats per minute.';
      } catch (e) {
        status.textContent = 'Sound did not start. The beat times are shown above.';
      }
    }

    function clearAll() {
      stopPlaying();
      bpmInput.value = '120';
      beatsInput.value = '8';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      bpmInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    runBtn.addEventListener('click', calcNow);
    root.querySelector('#me-clear').addEventListener('click', clearAll);
    root.querySelector('#me-example').addEventListener('click', function () {
      bpmInput.value = '120';
      beatsInput.value = '8';
      if (playing) { stopPlaying(); }
      error.textContent = '';
      status.textContent = '';
      var times = nextBeatTimes(120, 8, 0);
      result.textContent = metronomeText(120, 8);
      renderChart(chart, times);
      status.textContent = 'Example: 120 beats per minute means 500 milliseconds between beats. Press Start metronome to hear it.';
    });
    root.querySelector('#me-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#me-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'metronome-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
