(function () {
  'use strict';

  function beatSeconds(bpm) {
    var tempo = Number(bpm);
    if (!isFinite(tempo) || tempo <= 0) {
      throw new Error('Enter a tempo above zero.');
    }
    return 60 / tempo;
  }

  function barSeconds(bpm, beats) {
    var count = (typeof beats === 'number' && beats > 0) ? beats : 4;
    return beatSeconds(bpm) * count;
  }

  function patternText(bpm) {
    var beat = beatSeconds(bpm);
    return 'Pattern at ' + bpm + ' beats per minute: kick on beat 1, snare on beat 3, hi-hat on each beat. One beat lasts ' + beat + ' seconds, so four beats last ' + barSeconds(bpm, 4) + ' seconds.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { beatSeconds: beatSeconds, barSeconds: barSeconds, patternText: patternText };
  }

  if (typeof document === 'undefined') { return; }

  var audioCtx = null;

  function getAudio() {
    if (typeof window === 'undefined') { return null; }
    var Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) { return null; }
    if (!audioCtx) { audioCtx = new Ctor(); }
    if (audioCtx.state === 'suspended') { audioCtx.resume(); }
    return audioCtx;
  }

  function noiseBuffer(ctx, seconds) {
    var buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
    var data = buffer.getChannelData(0);
    var i;
    for (i = 0; i < data.length; i = i + 1) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function playKick(ctx, when) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, when);
    osc.frequency.exponentialRampToValueAtTime(50, when + 0.12);
    gain.gain.setValueAtTime(0.5, when);
    gain.gain.exponentialRampToValueAtTime(0.001, when + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(when);
    osc.stop(when + 0.3);
  }

  function playSnare(ctx, when) {
    var noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer(ctx, 0.2);
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.4, when);
    gain.gain.exponentialRampToValueAtTime(0.001, when + 0.18);
    noise.connect(gain);
    gain.connect(ctx.destination);
    noise.start(when);
    noise.stop(when + 0.2);
    var osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, when);
    var toneGain = ctx.createGain();
    toneGain.gain.setValueAtTime(0.2, when);
    toneGain.gain.exponentialRampToValueAtTime(0.001, when + 0.1);
    osc.connect(toneGain);
    toneGain.connect(ctx.destination);
    osc.start(when);
    osc.stop(when + 0.12);
  }

  function playHiHat(ctx, when) {
    var noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer(ctx, 0.08);
    var filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(7000, when);
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.25, when);
    gain.gain.exponentialRampToValueAtTime(0.001, when + 0.06);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(when);
    noise.stop(when + 0.08);
  }

  function playDrum(kind, when) {
    var ctx = getAudio();
    if (!ctx) { return false; }
    var start = (typeof when === 'number') ? when : ctx.currentTime;
    if (kind === 'kick') { playKick(ctx, start); }
    if (kind === 'snare') { playSnare(ctx, start); }
    if (kind === 'hihat') { playHiHat(ctx, start); }
    return true;
  }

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

  function init() {
    var root = document.querySelector('[data-tool-shell="drum-machine"]');
    if (!root) { return; }
    var tempoInput = root.querySelector('#dm-tempo');
    var result = root.querySelector('#dm-result');
    var error = root.querySelector('#dm-error');
    var status = root.querySelector('#dm-status');
    if (!tempoInput || !result || !error || !status) { return; }

    function readTempo() {
      var tempo = Number(tempoInput.value);
      if (!isFinite(tempo) || tempo <= 0) {
        throw new Error('Enter a tempo above zero.');
      }
      if (tempo < 40 || tempo > 240) {
        throw new Error('Enter a tempo from 40 to 240 beats per minute.');
      }
      return tempo;
    }

    function drumNow(kind, label) {
      error.textContent = '';
      status.textContent = '';
      var tempo;
      try {
        tempo = readTempo();
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      result.textContent = label + ' at ' + tempo + ' beats per minute. One beat lasts ' + beatSeconds(tempo) + ' seconds.';
      if (playDrum(kind)) {
        status.textContent = 'Playing ' + label.toLowerCase() + '.';
      } else {
        status.textContent = 'Your browser did not start sound. The beat length is shown above.';
      }
    }

    function patternNow() {
      error.textContent = '';
      status.textContent = '';
      var tempo;
      try {
        tempo = readTempo();
      } catch (e) {
        error.textContent = e.message;
        return;
      }
      var text = patternText(tempo);
      result.textContent = text;
      var ctx = getAudio();
      if (!ctx) {
        status.textContent = 'Your browser did not start sound. The pattern is shown above.';
        return;
      }
      var beat = beatSeconds(tempo);
      var start = ctx.currentTime + 0.05;
      var i;
      for (i = 0; i < 4; i = i + 1) {
        playHiHat(ctx, start + i * beat);
      }
      playKick(ctx, start);
      playSnare(ctx, start + 2 * beat);
      playKick(ctx, start + 3 * beat);
      status.textContent = 'Playing the four beat pattern.';
    }

    function clearAll() {
      tempoInput.value = '120';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      tempoInput.focus();
    }

    tempoInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dm-kick').addEventListener('click', function () { drumNow('kick', 'Kick'); });
    root.querySelector('#dm-snare').addEventListener('click', function () { drumNow('snare', 'Snare'); });
    root.querySelector('#dm-hihat').addEventListener('click', function () { drumNow('hihat', 'Hi-hat'); });
    root.querySelector('#dm-pattern').addEventListener('click', patternNow);
    root.querySelector('#dm-clear').addEventListener('click', clearAll);
    root.querySelector('#dm-example').addEventListener('click', function () {
      tempoInput.value = '120';
      patternNow();
    });
    root.querySelector('#dm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'drum-machine-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
