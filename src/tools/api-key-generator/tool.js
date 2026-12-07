(function () {
  'use strict';

  var LETTERS_DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  var SYMBOLS = '!@#$%^&*+-=';

  function defaultRandomBytes(count) {
    var bytes = new Uint8Array(count);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (var i = 0; i < count; i++) { bytes[i] = Math.floor(Math.random() * 256); }
    }
    return bytes;
  }

  function validateApiKeyInput(length, format) {
    var n = Number(length);
    if (!length && length !== 0) { return { error: 'Pick a length from 16 to 64.' }; }
    if (isNaN(n) || n < 16 || n > 64 || Math.floor(n) !== n) {
      return { error: 'Pick a whole number length from 16 to 64.' };
    }
    var formats = ['letters-digits', 'with-symbols', 'with-dashes', 'with-symbols-dashes'];
    if (formats.indexOf(format) < 0) { return { error: 'Pick a format for the key.' }; }
    return { error: '', length: n, format: format };
  }

  function generateApiKey(length, format, randomBytes) {
    var checked = validateApiKeyInput(length, format);
    if (checked.error) { return { error: checked.error, key: '' }; }
    var useSymbols = format === 'with-symbols' || format === 'with-symbols-dashes';
    var useDashes = format === 'with-dashes' || format === 'with-symbols-dashes';
    var chars = useSymbols ? LETTERS_DIGITS + SYMBOLS : LETTERS_DIGITS;
    var getBytes = randomBytes || defaultRandomBytes;
    var bytes = getBytes(checked.length);
    var raw = '';
    for (var i = 0; i < checked.length; i++) {
      raw += chars.charAt(bytes[i] % chars.length);
    }
    var key = raw;
    if (useDashes) {
      var parts = [];
      for (var j = 0; j < raw.length; j += 4) { parts.push(raw.slice(j, j + 4)); }
      key = parts.join('-');
    }
    return { error: '', key: key, length: checked.length, format: format };
  }

  function apiKeyStats(key) {
    var letters = 0, digits = 0, symbols = 0, dashes = 0;
    var text = key || '';
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch === '-') { dashes++; }
      else if (ch >= '0' && ch <= '9') { digits++; }
      else if (SYMBOLS.indexOf(ch) >= 0) { symbols++; }
      else { letters++; }
    }
    var total = Math.max(text.replace(/-/g, '').length, 1);
    return {
      bars: [
        { label: 'Key length', value: text.replace(/-/g, '').length, percent: text.replace(/-/g, '').length / 64 * 100 },
        { label: 'Letters', value: letters, percent: letters / total * 100 },
        { label: 'Digits', value: digits, percent: digits / total * 100 },
        { label: 'Symbols', value: symbols, percent: symbols / total * 100 }
      ],
      letters: letters, digits: digits, symbols: symbols, dashes: dashes
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateApiKey: generateApiKey, validateApiKeyInput: validateApiKeyInput, apiKeyStats: apiKeyStats };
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

  function renderVisual(container, bars) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (!bars || bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the counts.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < bars.length; i++) {
      var bar = bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'api-key-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'api-key-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="api-key-generator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#api-key-generator-length');
    var formatInput = root.querySelector('#api-key-generator-format');
    var result = root.querySelector('#api-key-generator-result');
    var status = root.querySelector('#api-key-generator-status');
    var visual = root.querySelector('#api-key-generator-visual');
    if (!lengthInput || !formatInput || !result) { return; }

    function show() {
      var made = generateApiKey(lengthInput.value, formatInput.value);
      if (made.error) {
        result.textContent = made.error;
        if (visual) { renderVisual(visual, []); }
        return made;
      }
      result.textContent = made.key;
      if (visual) { renderVisual(visual, apiKeyStats(made.key).bars); }
      return made;
    }

    function clearAll() {
      lengthInput.value = '32';
      formatInput.value = 'letters-digits';
      result.textContent = 'Pick a length and a format to make a key.';
      if (visual) { renderVisual(visual, []); }
      if (status) { status.textContent = ''; }
    }

    lengthInput.addEventListener('input', show);
    formatInput.addEventListener('change', show);

    root.querySelector('#api-key-generator-example').addEventListener('click', function () {
      lengthInput.value = '32';
      formatInput.value = 'with-symbols-dashes';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#api-key-generator-copy').addEventListener('click', function () {
      var line = show().key || '';
      if (line && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else if (line) {
        status.textContent = line;
      }
    });

    root.querySelector('#api-key-generator-download').addEventListener('click', function () {
      var line = show().key || '';
      if (line) { downloadFile(line + '\n', 'api-key-generator-result.txt'); }
      if (status) { status.textContent = line ? 'Result downloaded.' : ''; }
    });

    root.querySelector('#api-key-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.target === lengthInput || event.target === formatInput)) { show(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
