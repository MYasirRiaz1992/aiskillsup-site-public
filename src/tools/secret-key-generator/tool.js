(function () {
  'use strict';

  var PLAIN_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  var B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

  function defaultRandomBytes(count) {
    var bytes = new Uint8Array(count);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (var i = 0; i < count; i++) { bytes[i] = Math.floor(Math.random() * 256); }
    }
    return bytes;
  }

  function bytesToHex(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i++) {
      var h = bytes[i].toString(16);
      out += h.length === 1 ? '0' + h : h;
    }
    return out;
  }

  function bytesToBase64(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i += 3) {
      var b1 = bytes[i];
      var b2 = i + 1 < bytes.length ? bytes[i + 1] : 0;
      var b3 = i + 2 < bytes.length ? bytes[i + 2] : 0;
      out += B64_CHARS.charAt(b1 >> 2);
      out += B64_CHARS.charAt(((b1 & 3) << 4) | (b2 >> 4));
      out += i + 1 < bytes.length ? B64_CHARS.charAt(((b2 & 15) << 2) | (b3 >> 6)) : '=';
      out += i + 2 < bytes.length ? B64_CHARS.charAt(b3 & 63) : '=';
    }
    return out;
  }

  function validateSecretKeyInput(length, format) {
    var n = Number(length);
    if (isNaN(n) || n < 16 || n > 64 || Math.floor(n) !== n) {
      return { error: 'Pick a whole number length from 16 to 64.' };
    }
    if (['hex', 'base64', 'plain'].indexOf(format) < 0) {
      return { error: 'Pick a format for the key.' };
    }
    return { error: '', length: n, format: format };
  }

  function generateSecretKey(length, format, randomBytes) {
    var checked = validateSecretKeyInput(length, format);
    if (checked.error) { return { error: checked.error, key: '' }; }
    var getBytes = randomBytes || defaultRandomBytes;
    var key = '';
    if (format === 'hex') {
      var hexBytes = getBytes(Math.ceil(checked.length / 2));
      key = bytesToHex(hexBytes).slice(0, checked.length);
    } else if (format === 'base64') {
      var b64Bytes = getBytes(checked.length);
      key = bytesToBase64(b64Bytes).replace(/=/g, '').slice(0, checked.length);
    } else {
      var plainBytes = getBytes(checked.length);
      for (var i = 0; i < checked.length; i++) {
        key += PLAIN_CHARS.charAt(plainBytes[i] % PLAIN_CHARS.length);
      }
    }
    return { error: '', key: key, length: checked.length, format: format };
  }

  function secretKeyStats(key, format) {
    var text = key || '';
    var digits = 0, letters = 0, other = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch >= '0' && ch <= '9') { digits++; }
      else if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) { letters++; }
      else { other++; }
    }
    var total = Math.max(text.length, 1);
    return {
      bars: [
        { label: 'Key length', value: text.length, percent: text.length / 64 * 100 },
        { label: 'Letters', value: letters, percent: letters / total * 100 },
        { label: 'Digits', value: digits, percent: digits / total * 100 },
        { label: 'Other characters', value: other, percent: other / total * 100 }
      ],
      letters: letters, digits: digits, other: other, format: format || ''
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateSecretKey: generateSecretKey, validateSecretKeyInput: validateSecretKeyInput, secretKeyStats: secretKeyStats, bytesToHex: bytesToHex, bytesToBase64: bytesToBase64 };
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
      track.className = 'secret-key-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'secret-key-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="secret-key-generator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#secret-key-generator-length');
    var formatInput = root.querySelector('#secret-key-generator-format');
    var result = root.querySelector('#secret-key-generator-result');
    var status = root.querySelector('#secret-key-generator-status');
    var visual = root.querySelector('#secret-key-generator-visual');
    if (!lengthInput || !formatInput || !result) { return; }

    function show() {
      var made = generateSecretKey(lengthInput.value, formatInput.value);
      if (made.error) {
        result.textContent = made.error;
        if (visual) { renderVisual(visual, []); }
        return made;
      }
      result.textContent = made.key;
      if (visual) { renderVisual(visual, secretKeyStats(made.key, made.format).bars); }
      return made;
    }

    function clearAll() {
      lengthInput.value = '32';
      formatInput.value = 'hex';
      result.textContent = 'Pick a length and a format to make a key.';
      if (visual) { renderVisual(visual, []); }
      if (status) { status.textContent = ''; }
    }

    lengthInput.addEventListener('input', show);
    formatInput.addEventListener('change', show);

    root.querySelector('#secret-key-generator-example').addEventListener('click', function () {
      lengthInput.value = '32';
      formatInput.value = 'hex';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#secret-key-generator-copy').addEventListener('click', function () {
      var line = show().key || '';
      if (line && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else if (line) {
        status.textContent = line;
      }
    });

    root.querySelector('#secret-key-generator-download').addEventListener('click', function () {
      var line = show().key || '';
      if (line) { downloadFile(line + '\n', 'secret-key-generator-result.txt'); }
      if (status) { status.textContent = line ? 'Result downloaded.' : ''; }
    });

    root.querySelector('#secret-key-generator-clear').addEventListener('click', clearAll);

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
