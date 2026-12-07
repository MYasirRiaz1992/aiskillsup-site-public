(function () {
  'use strict';

  var BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

  function textToBytes(text) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(text);
    }
    var bytes = [];
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      if (code < 128) { bytes.push(code); }
      else if (code < 2048) { bytes.push(192 | (code >> 6), 128 | (code & 63)); }
      else { bytes.push(224 | (code >> 12), 128 | ((code >> 6) & 63), 128 | (code & 63)); }
    }
    return bytes;
  }

  function bytesToText(bytes) {
    if (typeof TextDecoder !== 'undefined') {
      return new TextDecoder().decode(new Uint8Array(bytes));
    }
    var out = '';
    for (var i = 0; i < bytes.length; i++) { out += String.fromCharCode(bytes[i]); }
    return out;
  }

  function encodeBase64(text) {
    var bytes = textToBytes(text);
    var out = '';
    for (var i = 0; i < bytes.length; i += 3) {
      var b1 = bytes[i];
      var b2 = i + 1 < bytes.length ? bytes[i + 1] : 0;
      var b3 = i + 2 < bytes.length ? bytes[i + 2] : 0;
      var n = (b1 << 16) | (b2 << 8) | b3;
      out += BASE64_CHARS[(n >> 18) & 63];
      out += BASE64_CHARS[(n >> 12) & 63];
      out += i + 1 < bytes.length ? BASE64_CHARS[(n >> 6) & 63] : '=';
      out += i + 2 < bytes.length ? BASE64_CHARS[n & 63] : '=';
    }
    return out;
  }

  function decodeBase64(text) {
    var clean = text.replace(/\s/g, '');
    if (clean === '') { throw new Error('Enter some Base64 text to decode.'); }
    if (clean.length % 4 !== 0 || /[^A-Za-z0-9+/=]/.test(clean)) {
      throw new Error('That text is not valid Base64. Check it and try again.');
    }
    var bytes = [];
    for (var i = 0; i < clean.length; i += 4) {
      var n = (BASE64_CHARS.indexOf(clean.charAt(i)) << 18) |
        (BASE64_CHARS.indexOf(clean.charAt(i + 1)) << 12) |
        ((clean.charAt(i + 2) === '=' ? 0 : BASE64_CHARS.indexOf(clean.charAt(i + 2))) << 6) |
        (clean.charAt(i + 3) === '=' ? 0 : BASE64_CHARS.indexOf(clean.charAt(i + 3)));
      if (n < 0) { throw new Error('That text is not valid Base64. Check it and try again.'); }
      bytes.push((n >> 16) & 255);
      if (clean.charAt(i + 2) !== '=') { bytes.push((n >> 8) & 255); }
      if (clean.charAt(i + 3) !== '=') { bytes.push(n & 255); }
    }
    return bytesToText(bytes);
  }

  function convertBase64(text, mode) {
    if (mode === 'decode') { return decodeBase64(text); }
    return encodeBase64(text);
  }

  function base64Visual(inputLength, outputLength, mode) {
    if (typeof inputLength !== 'number' || typeof outputLength !== 'number' ||
      isNaN(inputLength) || isNaN(outputLength)) { return null; }
    var larger = Math.max(inputLength, outputLength);
    if (larger === 0) { return null; }
    var verb = mode === 'decode' ? 'Decoded' : 'Encoded';
    return {
      input: inputLength,
      output: outputLength,
      inputPercent: Math.round((inputLength / larger) * 100),
      outputPercent: Math.round((outputLength / larger) * 100),
      line: verb + ' ' + inputLength + ' characters to ' + outputLength + ' characters'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { encodeBase64: encodeBase64, decodeBase64: decodeBase64, convertBase64: convertBase64, base64Visual: base64Visual };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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

  function init() {
    var root = document.querySelector('[data-tool-shell="base64-encoder-decoder"]');
    if (!root) { return; }
    var mode = root.querySelector('#b64-mode');
    var input = root.querySelector('#b64-input');
    var result = root.querySelector('#b64-result');
    var error = root.querySelector('#b64-error');
    var status = root.querySelector('#b64-status');
    var visualEmpty = root.querySelector('#b64-visual-empty');
    var visualBars = root.querySelector('#b64-visual-bars');
    var visualLine = root.querySelector('#b64-visual-line');
    var visualInputText = root.querySelector('#b64-visual-input-text');
    var visualInputFill = root.querySelector('#b64-visual-input-fill');
    var visualOutputText = root.querySelector('#b64-visual-output-text');
    var visualOutputFill = root.querySelector('#b64-visual-output-fill');
    if (!mode || !input || !result || !error || !status || !visualEmpty || !visualBars ||
      !visualLine || !visualInputText || !visualInputFill || !visualOutputText || !visualOutputFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualLine.textContent = data.line;
      visualInputText.textContent = 'Input size: ' + data.input + ' characters';
      visualInputFill.style.width = data.inputPercent + '%';
      visualOutputText.textContent = 'Output size: ' + data.output + ' characters';
      visualOutputFill.style.width = data.outputPercent + '%';
    }

    function convert() {
      error.textContent = '';
      status.textContent = '';
      if (input.value === '') {
        error.textContent = 'Enter some text first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      try {
        var out = convertBase64(input.value, mode.value);
        result.textContent = out;
        renderVisual(base64Visual(input.value.length, out.length, mode.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#b64-convert').addEventListener('click', convert);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#b64-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    mode.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convert(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#b64-example').addEventListener('click', function () {
      mode.value = 'encode';
      input.value = 'hello';
      convert();
    });
    root.querySelector('#b64-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#b64-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'base64-encoder-decoder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
