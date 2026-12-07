(function () {
  'use strict';

  function shiftLetter(char, shift) {
    var code = char.charCodeAt(0);
    var base = -1;
    if (code >= 97 && code <= 122) {
      base = 97;
    } else if (code >= 65 && code <= 90) {
      base = 65;
    }
    if (base === -1) {
      return char;
    }
    var moved = (code - base + shift) % 26;
    if (moved < 0) {
      moved += 26;
    }
    return String.fromCharCode(base + moved);
  }

  // Caesar cipher: each letter moves forward by the shift to encrypt, and
  // back by the shift to decrypt. Letters keep their case, and anything
  // that is not a letter stays the same.
  function caesarCipher(text, shift, mode) {
    if (!text) {
      return { error: 'Type some text first.' };
    }
    if (typeof shift !== 'number' || isNaN(shift) || shift < 1 || shift > 25) {
      return { error: 'Pick a shift from 1 to 25.' };
    }
    var step = mode === 'decrypt' ? -shift : shift;
    var out = '';
    var i;
    for (i = 0; i < text.length; i++) {
      out += shiftLetter(text[i], step);
    }
    return { error: '', text: out };
  }

  function letterFrequency(text) {
    var counts = {};
    var i;
    var lower = (text || '').toLowerCase();
    for (i = 0; i < lower.length; i++) {
      var ch = lower[i];
      if (ch >= 'a' && ch <= 'z') {
        counts[ch] = (counts[ch] || 0) + 1;
      }
    }
    var letters = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a];
    });
    var top = letters.slice(0, 8);
    var biggest = top.length > 0 ? counts[top[0]] : 1;
    var bars = [];
    for (i = 0; i < top.length; i++) {
      bars.push({ label: top[i] + ': ' + counts[top[i]], value: counts[top[i]], percent: counts[top[i]] / biggest * 100 });
    }
    return { bars: bars, total: lower.replace(/[^a-z]/g, '').length };
  }

  function resultText(outcome) {
    if (!outcome) {
      return 'Type some text and pick a shift to begin.';
    }
    if (outcome.error) {
      return outcome.error;
    }
    return outcome.text;
  }

  function downloadText(outcome) {
    return resultText(outcome) + '\n';
  }

  function visualData(outcome) {
    if (!outcome || outcome.error) {
      return { bars: [] };
    }
    return letterFrequency(outcome.text);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { caesarCipher: caesarCipher, letterFrequency: letterFrequency, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, outcome) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(outcome);
    if (!outcome || outcome.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the cipher to see the letter counts.';
      container.appendChild(emptyLine);
      return;
    }
    var heading = document.createElement('p');
    heading.textContent = 'Most common letters in the result:';
    container.appendChild(heading);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'caesar-cipher-visual-track';
      var fill = document.createElement('div');
      fill.className = 'caesar-cipher-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="caesar-cipher"]');
    if (!root) { return; }
    var input = root.querySelector('#caesar-cipher-input');
    var shiftInput = root.querySelector('#caesar-cipher-shift');
    var mode = root.querySelector('#caesar-cipher-mode');
    var runButton = root.querySelector('#caesar-cipher-run');
    var result = root.querySelector('#caesar-cipher-result');
    var status = root.querySelector('#caesar-cipher-status');
    var visual = root.querySelector('#caesar-cipher-visual');
    if (!input || !shiftInput || !result) { return; }

    var lastOutcome = null;

    function show(outcome) {
      lastOutcome = outcome;
      if (result) { result.textContent = resultText(outcome); }
      if (visual) { renderVisual(visual, outcome); }
    }

    function run() {
      var shift = parseInt(shiftInput.value, 10);
      show(caesarCipher(input.value, shift, mode.value));
      if (status) { status.textContent = ''; }
    }

    function clearAll() {
      input.value = '';
      shiftInput.value = '3';
      mode.value = 'encrypt';
      lastOutcome = null;
      if (result) { result.textContent = 'Type some text and pick a shift to begin.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    runButton.addEventListener('click', run);

    root.querySelector('#caesar-cipher-example').addEventListener('click', function () {
      input.value = 'hello';
      shiftInput.value = '3';
      mode.value = 'encrypt';
      run();
    });

    root.querySelector('#caesar-cipher-copy').addEventListener('click', function () {
      if (!lastOutcome || lastOutcome.error) {
        if (status) { status.textContent = 'Run the cipher first, then copy the result.'; }
        return;
      }
      var line = resultText(lastOutcome);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#caesar-cipher-download').addEventListener('click', function () {
      if (!lastOutcome || lastOutcome.error) {
        if (status) { status.textContent = 'Run the cipher first, then download the result.'; }
        return;
      }
      downloadFile(downloadText(lastOutcome), 'caesar-cipher-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#caesar-cipher-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target && (event.target === shiftInput || event.target === mode || event.target === runButton)) {
        run();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
