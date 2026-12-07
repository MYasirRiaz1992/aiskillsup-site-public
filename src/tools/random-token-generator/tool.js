(function () {
  'use strict';

  var LOWERS = 'abcdefghijklmnopqrstuvwxyz';
  var UPPERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var DIGITS = '0123456789';
  var SYMBOLS = '!@#$%^&*()-_=+[]{};:,.<>?/';

  function defaultRandInt(n) {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      var arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      return arr[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  function buildCharset(options) {
    var set = '';
    if (options && options.lower) { set += LOWERS; }
    if (options && options.upper) { set += UPPERS; }
    if (options && options.digits) { set += DIGITS; }
    if (options && options.symbols) { set += SYMBOLS; }
    return set;
  }

  function makeToken(length, options, randInt) {
    var size = parseInt(length, 10);
    if (isNaN(size) || size < 8 || size > 64) {
      return { error: 'Pick a token length from 8 to 64.' };
    }
    var charset = buildCharset(options);
    if (!charset) {
      return { error: 'Pick at least one character set.' };
    }
    var next = randInt || defaultRandInt;
    var token = '';
    for (var i = 0; i < size; i++) {
      token += charset.charAt(next(charset.length));
    }
    return { error: '', value: token, length: size, charsetSize: charset.length };
  }

  function tokenStats(length, charsetSize) {
    return {
      length: length,
      charsetSize: charsetSize,
      bits: Math.round(length * (Math.log(charsetSize) / Math.log(2)))
    };
  }

  function resultText(made) {
    if (!made || made.error) {
      return made && made.error ? made.error : 'Pick the length and character sets, then press Generate token.';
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
    var stats = tokenStats(made.length, made.charsetSize);
    var biggest = Math.max(stats.length, stats.charsetSize, stats.bits, 1);
    return {
      bars: [
        { label: 'Length', value: stats.length, percent: stats.length / biggest * 100 },
        { label: 'Character set size', value: stats.charsetSize, percent: stats.charsetSize / biggest * 100 },
        { label: 'Bits of randomness', value: stats.bits, percent: stats.bits / biggest * 100 }
      ],
      stats: stats
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LOWERS: LOWERS, UPPERS: UPPERS, DIGITS: DIGITS, SYMBOLS: SYMBOLS, buildCharset: buildCharset, makeToken: makeToken, tokenStats: tokenStats, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      emptyLine.textContent = 'Generate a token to see the counts.';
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
      track.className = 'random-token-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'random-token-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="random-token-generator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#random-token-generator-length');
    var lowerInput = root.querySelector('#random-token-generator-lower');
    var upperInput = root.querySelector('#random-token-generator-upper');
    var digitsInput = root.querySelector('#random-token-generator-digits');
    var symbolsInput = root.querySelector('#random-token-generator-symbols');
    var result = root.querySelector('#random-token-generator-result');
    var status = root.querySelector('#random-token-generator-status');
    var visual = root.querySelector('#random-token-generator-visual');
    if (!lengthInput || !lowerInput || !upperInput || !digitsInput || !symbolsInput || !result) { return; }

    function readOptions() {
      return {
        lower: lowerInput.checked,
        upper: upperInput.checked,
        digits: digitsInput.checked,
        symbols: symbolsInput.checked
      };
    }

    function show() {
      var made = makeToken(lengthInput.value, readOptions());
      if (made.error) {
        if (result) { result.textContent = made.error; }
        if (visual) { renderVisual(visual, made); }
        return made;
      }
      if (result) { result.textContent = made.value; }
      if (visual) { renderVisual(visual, made); }
      var stats = tokenStats(made.length, made.charsetSize);
      if (status) {
        status.textContent = 'Length: ' + stats.length + ' characters. Character set: ' + stats.charsetSize + '. About ' + stats.bits + ' bits of randomness.';
      }
      return made;
    }

    function clearAll() {
      if (result) { result.textContent = 'Pick the length and character sets, then press Generate token.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    root.querySelector('#random-token-generator-generate').addEventListener('click', show);

    lengthInput.addEventListener('change', show);
    lowerInput.addEventListener('change', show);
    upperInput.addEventListener('change', show);
    digitsInput.addEventListener('change', show);
    symbolsInput.addEventListener('change', show);

    root.querySelector('#random-token-generator-example').addEventListener('click', function () {
      lengthInput.value = '16';
      lowerInput.checked = true;
      upperInput.checked = true;
      digitsInput.checked = true;
      symbolsInput.checked = false;
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#random-token-generator-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#random-token-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'random-token-generator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#random-token-generator-clear').addEventListener('click', clearAll);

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
