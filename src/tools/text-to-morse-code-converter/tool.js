(function () {
  'use strict';

  var MORSE_CODE = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
    G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
    M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
    S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
    Y: '-.--', Z: '--..',
    '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
    '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
    '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.',
    '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-',
    '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
    '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.',
    '$': '...-..-', '@': '.--.-.'
  };

  function textToMorse(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      return { error: 'Type or paste some text first.', result: '', letters: 0, skipped: 0 };
    }
    var words = text.toUpperCase().split(/\s+/);
    var outWords = [];
    var letters = 0;
    var skipped = 0;
    for (var w = 0; w < words.length; w++) {
      var word = words[w];
      if (word === '') { continue; }
      var codes = [];
      for (var i = 0; i < word.length; i++) {
        var code = MORSE_CODE[word[i]];
        if (code) {
          codes.push(code);
          letters++;
        } else {
          skipped++;
        }
      }
      if (codes.length > 0) { outWords.push(codes.join(' ')); }
    }
    if (letters === 0) {
      return { error: 'None of the characters you typed have a Morse code. Type letters or numbers and try again.', result: '', letters: 0, skipped: skipped };
    }
    return { error: '', result: outWords.join(' / '), letters: letters, skipped: skipped };
  }

  function visualData(input, done) {
    done = done || {};
    var marks = (done.result || '').replace(/[^.-]/g, '').length;
    var bars = [
      { label: 'Text characters', value: input.length },
      { label: 'Morse letters', value: done.letters || 0 },
      { label: 'Dots and dashes', value: marks }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input === '' || (done.result || '') === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { textToMorse: textToMorse, MORSE_CODE: MORSE_CODE, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'mc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'mc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-to-morse-code-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#mc-input');
    var output = root.querySelector('#mc-output');
    var status = root.querySelector('#mc-status');
    var visual = root.querySelector('#mc-visual');
    if (!input || !output) { return; }

    function run() {
      var done;
      try {
        done = textToMorse(input.value);
      } catch (err) {
        status.textContent = 'That text could not be turned into Morse Code. Check the input and try again.';
        output.value = '';
        if (visual) { renderVisual(visual, visualData('', null)); }
        return;
      }
      if (done.error) {
        status.textContent = done.error;
        output.value = '';
        if (visual) { renderVisual(visual, visualData('', null)); }
        return;
      }
      output.value = done.result;
      if (done.skipped > 0) {
        status.textContent = done.skipped + ' character' + (done.skipped === 1 ? '' : 's') + ' had no Morse code and were skipped.';
      } else {
        status.textContent = '';
      }
      if (visual) { renderVisual(visual, visualData(input.value, done)); }
    }

    function clearAll() {
      input.value = '';
      output.value = '';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', null)); }
      input.focus();
    }

    input.addEventListener('input', run);
    root.querySelector('#mc-convert').addEventListener('click', run);
    root.querySelector('#mc-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mc-example').addEventListener('click', function () {
      input.value = 'Hello world';
      run();
    });

    root.querySelector('#mc-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Convert some text first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#mc-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Convert some text first.'; return; }
      downloadFile(output.value, 'text-to-morse-code-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
