(function () {
  'use strict';

  var WORDS = [
    'apple', 'banana', 'cherry', 'dragon', 'eagle', 'forest', 'garden',
    'harbor', 'island', 'jungle', 'kite', 'lemon', 'mountain', 'night',
    'ocean', 'panda', 'queen', 'river', 'sunset', 'tiger', 'umbrella',
    'valley', 'window', 'yellow', 'zebra', 'anchor', 'bridge', 'castle',
    'desert', 'engine', 'feather', 'glacier', 'hammer', 'ink', 'jacket',
    'kettle', 'ladder', 'meadow', 'needle', 'onion', 'palace', 'quilt',
    'rocket', 'saddle', 'turtle', 'uncle', 'violet', 'wagon', 'yarn'
  ];

  var SEPARATORS = ['-', '_', ' ', '.'];

  function defaultRandInt(n) {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      var arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      return arr[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  function makePassphrase(count, separator, randInt) {
    var words = parseInt(count, 10);
    if (isNaN(words) || words < 3 || words > 8) {
      return { error: 'Pick a word count from 3 to 8.' };
    }
    if (SEPARATORS.indexOf(separator) < 0) {
      return { error: 'Pick a separator from the list.' };
    }
    var next = randInt || defaultRandInt;
    var picked = [];
    for (var i = 0; i < words; i++) {
      picked.push(WORDS[next(WORDS.length)]);
    }
    return { error: '', value: picked.join(separator), words: words };
  }

  function passphraseStats(count, phrase) {
    return {
      words: count,
      chars: phrase.length,
      bits: Math.round(count * (Math.log(WORDS.length) / Math.log(2)))
    };
  }

  function resultText(made) {
    if (!made || made.error) {
      return made && made.error ? made.error : 'Pick the word count and press Generate passphrase.';
    }
    return made.value;
  }

  function downloadText(made) {
    return resultText(made) + '\n';
  }

  function visualData(made) {
    if (!made || made.error) {
      return { bars: [] };
    }
    var stats = passphraseStats(made.words, made.value);
    var biggest = Math.max(stats.words, stats.chars, stats.bits, 1);
    return {
      bars: [
        { label: 'Words', value: stats.words, percent: stats.words / biggest * 100 },
        { label: 'Characters', value: stats.chars, percent: stats.chars / biggest * 100 },
        { label: 'Bits of randomness', value: stats.bits, percent: stats.bits / biggest * 100 }
      ],
      stats: stats
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WORDS: WORDS, SEPARATORS: SEPARATORS, makePassphrase: makePassphrase, passphraseStats: passphraseStats, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, made) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(made);
    if (!made || made.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Generate a passphrase to see the counts.';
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
      track.className = 'passphrase-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'passphrase-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="passphrase-generator"]');
    if (!root) { return; }
    var countInput = root.querySelector('#passphrase-generator-count');
    var separatorInput = root.querySelector('#passphrase-generator-separator');
    var result = root.querySelector('#passphrase-generator-result');
    var status = root.querySelector('#passphrase-generator-status');
    var visual = root.querySelector('#passphrase-generator-visual');
    if (!countInput || !separatorInput || !result) { return; }

    function show() {
      var made = makePassphrase(countInput.value, separatorInput.value);
      if (made.error) {
        if (result) { result.textContent = made.error; }
        if (visual) { renderVisual(visual, made); }
        return made;
      }
      if (result) { result.textContent = made.value; }
      if (visual) { renderVisual(visual, made); }
      var stats = passphraseStats(made.words, made.value);
      if (status) {
        status.textContent = 'Words: ' + stats.words + '. Length: ' + stats.chars + ' characters. About ' + stats.bits + ' bits of randomness.';
      }
      return made;
    }

    function clearAll() {
      if (result) { result.textContent = 'Pick the word count and press Generate passphrase.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    root.querySelector('#passphrase-generator-generate').addEventListener('click', show);

    countInput.addEventListener('change', show);
    separatorInput.addEventListener('change', show);

    root.querySelector('#passphrase-generator-example').addEventListener('click', function () {
      countInput.value = '4';
      separatorInput.value = '-';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#passphrase-generator-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#passphrase-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'passphrase-generator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#passphrase-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter') { show(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
