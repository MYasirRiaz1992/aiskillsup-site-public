(function () {
  'use strict';

  var SEMITONES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  function noteFrequency(note) {
    if (typeof note !== 'string') {
      throw new Error('Enter a note like C4.');
    }
    var clean = note.trim().toUpperCase();
    var match = /^([A-G])(#?)(-?[0-9]+)$/.exec(clean);
    if (!match) {
      throw new Error('Enter a note like C4. Use a letter from A to G, an optional sharp sign, and a number.');
    }
    var letter = match[1];
    var sharp = match[2] === '#';
    var octave = parseInt(match[3], 10);
    var midi = (octave + 1) * 12 + SEMITONES[letter] + (sharp ? 1 : 0);
    var freq = 440 * Math.pow(2, (midi - 69) / 12);
    return Math.round(freq * 100) / 100;
  }

  function noteText(note) {
    var freq = noteFrequency(note);
    return note.trim().toUpperCase() + ' is ' + freq + ' Hz.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { noteFrequency: noteFrequency, noteText: noteText };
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

  function playNote(freq) {
    var ctx = getAudio();
    if (!ctx) { return false; }
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.2);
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
    var root = document.querySelector('[data-tool-shell="piano-keyboard"]');
    if (!root) { return; }
    var input = root.querySelector('#pk-note');
    var result = root.querySelector('#pk-result');
    var error = root.querySelector('#pk-error');
    var status = root.querySelector('#pk-status');
    if (!input || !result || !error || !status) { return; }

    function playNow(noteName) {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        var freq = noteFrequency(noteName);
        text = noteText(noteName);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = text;
      if (playNote(freq)) {
        status.textContent = 'Playing ' + noteName.trim().toUpperCase() + '.';
      } else {
        status.textContent = 'Your browser did not start sound. The note and its pitch are shown above.';
      }
    }

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter') { playNow(input.value); }
    });

    root.querySelector('#pk-play').addEventListener('click', function () {
      if (input.value.trim() === '') {
        error.textContent = 'Type a note first, for example C4.';
        result.textContent = '';
        return;
      }
      playNow(input.value);
    });
    root.querySelector('#pk-clear').addEventListener('click', clearAll);
    root.querySelector('#pk-example').addEventListener('click', function () {
      input.value = 'C4';
      playNow('C4');
    });
    root.querySelector('#pk-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pk-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'piano-keyboard-result.txt');
      status.textContent = 'Result downloaded.';
    });

    var keys = root.querySelectorAll('[data-note]');
    var i;
    for (i = 0; i < keys.length; i = i + 1) {
      keys[i].addEventListener('click', function () {
        var noteName = this.getAttribute('data-note');
        input.value = noteName;
        playNow(noteName);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
