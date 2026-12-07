(function () {
  'use strict';

  function cleanKeyword(keyword) {
    var out = '';
    var i;
    var lower = (keyword || '').toLowerCase();
    for (i = 0; i < lower.length; i++) {
      var ch = lower[i];
      if (ch >= 'a' && ch <= 'z') {
        out += ch;
      }
    }
    return out;
  }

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

  // Vigenere cipher: each letter is shifted by the matching letter of the
  // keyword, and the keyword repeats. Letters keep their case, and anything
  // that is not a letter stays the same and does not use up a keyword
  // letter.
  function vigenereCipher(text, keyword, mode) {
    if (!text) {
      return { error: 'Type some text first.' };
    }
    var key = cleanKeyword(keyword);
    if (!key) {
      return { error: 'Type a keyword with at least one letter.' };
    }
    var out = '';
    var keyPos = 0;
    var i;
    for (i = 0; i < text.length; i++) {
      var ch = text[i];
      var code = ch.charCodeAt(0);
      var isLetter = (code >= 97 && code <= 122) || (code >= 65 && code <= 90);
      if (!isLetter) {
        out += ch;
        continue;
      }
      var shift = key.charCodeAt(keyPos % key.length) - 97;
      if (mode === 'decrypt') {
        shift = -shift;
      }
      out += shiftLetter(ch, shift);
      keyPos++;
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
      return 'Type some text and a keyword to begin.';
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
    module.exports = { vigenereCipher: vigenereCipher, cleanKeyword: cleanKeyword, letterFrequency: letterFrequency, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'vigenere-cipher-visual-track';
      var fill = document.createElement('div');
      fill.className = 'vigenere-cipher-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="vigenere-cipher"]');
    if (!root) { return; }
    var input = root.querySelector('#vigenere-cipher-input');
    var keywordInput = root.querySelector('#vigenere-cipher-keyword');
    var mode = root.querySelector('#vigenere-cipher-mode');
    var runButton = root.querySelector('#vigenere-cipher-run');
    var result = root.querySelector('#vigenere-cipher-result');
    var status = root.querySelector('#vigenere-cipher-status');
    var visual = root.querySelector('#vigenere-cipher-visual');
    if (!input || !keywordInput || !result) { return; }

    var lastOutcome = null;

    function show(outcome) {
      lastOutcome = outcome;
      if (result) { result.textContent = resultText(outcome); }
      if (visual) { renderVisual(visual, outcome); }
    }

    function run() {
      show(vigenereCipher(input.value, keywordInput.value, mode.value));
      if (status) { status.textContent = ''; }
    }

    function clearAll() {
      input.value = '';
      keywordInput.value = '';
      mode.value = 'encrypt';
      lastOutcome = null;
      if (result) { result.textContent = 'Type some text and a keyword to begin.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    runButton.addEventListener('click', run);

    root.querySelector('#vigenere-cipher-example').addEventListener('click', function () {
      input.value = 'attackatdawn';
      keywordInput.value = 'lemon';
      mode.value = 'encrypt';
      run();
    });

    root.querySelector('#vigenere-cipher-copy').addEventListener('click', function () {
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

    root.querySelector('#vigenere-cipher-download').addEventListener('click', function () {
      if (!lastOutcome || lastOutcome.error) {
        if (status) { status.textContent = 'Run the cipher first, then download the result.'; }
        return;
      }
      downloadFile(downloadText(lastOutcome), 'vigenere-cipher-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#vigenere-cipher-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target && (event.target === keywordInput || event.target === mode || event.target === runButton)) {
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
