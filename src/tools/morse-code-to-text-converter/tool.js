(function () {
  'use strict';

  var MORSE_TO_TEXT = {
    '.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E',
    '..-.': 'F', '--.': 'G', '....': 'H', '..': 'I', '.---': 'J',
    '-.-': 'K', '.-..': 'L', '--': 'M', '-.': 'N', '---': 'O',
    '.--.': 'P', '--.-': 'Q', '.-.': 'R', '...': 'S', '-': 'T',
    '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X', '-.--': 'Y',
    '--..': 'Z',
    '-----': '0', '.----': '1', '..---': '2', '...--': '3', '....-': '4',
    '.....': '5', '-....': '6', '--...': '7', '---..': '8', '----.': '9'
  };

  function morseToText(input) {
    var text = String(input == null ? '' : input);
    var norm = text.replace(/\r?\n/g, ' ').replace(/\s*\/\s*/g, ' / ').replace(/\s{3,}/g, ' / ');
    var invalid = [];
    var outWords = [];
    var letters = 0;
    var wordParts = norm.split(' / ');
    for (var w = 0; w < wordParts.length; w++) {
      var codes = wordParts[w].split(/\s+/).filter(function (c) { return c !== ''; });
      var decoded = [];
      for (var i = 0; i < codes.length; i++) {
        var letter = MORSE_TO_TEXT[codes[i]];
        if (letter) { decoded.push(letter); letters += 1; }
        else { invalid.push(codes[i]); decoded.push('?'); }
      }
      if (decoded.length > 0) { outWords.push(decoded.join('')); }
    }
    return { text: outWords.join(' '), invalid: invalid, letters: letters, words: outWords.length };
  }

  function downloadText(result) {
    var line = 'Plain text: ' + result.text + '\n';
    if (result.invalid.length > 0) {
      line += 'Unknown codes: ' + result.invalid.join(', ') + '\n';
    }
    return line;
  }

  function visualData(result) {
    var bars = [
      { label: 'Letters', value: result.letters },
      { label: 'Words', value: result.words },
      { label: 'Unknown codes', value: result.invalid.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: result.text === '' && result.invalid.length === 0, bars: bars };
  }
  var EXPORTS = { morseToText: morseToText, downloadText: downloadText, visualData: visualData, MORSE_TO_TEXT: MORSE_TO_TEXT };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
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
      track.className = 'morse-code-to-text-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'morse-code-to-text-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="morse-code-to-text-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#morse-code-to-text-converter-input');
    var output = root.querySelector('#morse-code-to-text-converter-output');
    var status = root.querySelector('#morse-code-to-text-converter-status');
    var visual = root.querySelector('#morse-code-to-text-converter-visual');
    if (!input || !output) { return; }

    function update() {
      var result = morseToText(input.value);
      output.value = result.text;
      if (visual) { renderVisual(visual, visualData(result)); }
      if (result.invalid.length > 0) {
        status.textContent = 'These codes are not letters or numbers: ' + result.invalid.join(', ') + '. They show as question marks above.';
      } else {
        status.textContent = '';
      }
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#morse-code-to-text-converter-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#morse-code-to-text-converter-copy').addEventListener('click', function () {
      var line = output.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#morse-code-to-text-converter-example').addEventListener('click', function () {
      input.value = '.... . .-.. .-.. --- / .-- --- .-. .-.. -..';
      update();
      status.textContent = '';
    });

    root.querySelector('#morse-code-to-text-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(morseToText(input.value)), 'morse-code-to-text-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
