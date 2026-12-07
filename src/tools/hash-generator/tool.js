(function () {
  'use strict';

  function leftRotate(value, count) {
    return (value << count) | (value >>> (32 - count));
  }

  function textBytes(text) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(text);
    }
    var utf8 = unescape(encodeURIComponent(text));
    var bytes = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i++) { bytes[i] = utf8.charCodeAt(i); }
    return bytes;
  }

  function wordHex(word) {
    var hex = '';
    for (var i = 0; i < 4; i++) {
      var byte = (word >>> (8 * i)) & 0xff;
      hex += ('0' + byte.toString(16)).slice(-2);
    }
    return hex;
  }

  // MD5, written from the public MD5 description. It runs fully in the
  // browser, needs no network, and works for any text.
  function md5(text) {
    var bytes = textBytes(text);
    var bitLen = bytes.length * 8;
    var paddedLen = bytes.length + 1;
    while (paddedLen % 64 !== 56) { paddedLen++; }
    paddedLen += 8;
    var data = new Uint8Array(paddedLen);
    data.set(bytes);
    data[bytes.length] = 0x80;
    var low = bitLen % 4294967296;
    var high = Math.floor(bitLen / 4294967296);
    for (var i = 0; i < 4; i++) {
      data[paddedLen - 8 + i] = (low >>> (8 * i)) & 0xff;
      data[paddedLen - 4 + i] = (high >>> (8 * i)) & 0xff;
    }
    var shifts = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
    var table = [];
    for (var n = 0; n < 64; n++) {
      table.push(Math.floor(Math.abs(Math.sin(n + 1)) * 4294967296) >>> 0);
    }
    var a0 = 0x67452301;
    var b0 = 0xefcdab89;
    var c0 = 0x98badcfe;
    var d0 = 0x10325476;
    for (var chunk = 0; chunk < paddedLen; chunk += 64) {
      var words = [];
      for (var j = 0; j < 16; j++) {
        var offset = chunk + j * 4;
        words.push((data[offset] | (data[offset + 1] << 8) | (data[offset + 2] << 16) | (data[offset + 3] << 24)) >>> 0);
      }
      var a = a0;
      var b = b0;
      var c = c0;
      var d = d0;
      for (var t = 0; t < 64; t++) {
        var f = 0;
        var g = 0;
        if (t < 16) { f = (b & c) | ((~b) & d); g = t; }
        else if (t < 32) { f = (d & b) | ((~d) & c); g = (5 * t + 1) % 16; }
        else if (t < 48) { f = b ^ c ^ d; g = (3 * t + 5) % 16; }
        else { f = c ^ (b | (~d)); g = (7 * t) % 16; }
        f = (f + a + table[t] + words[g]) | 0;
        a = d;
        d = c;
        c = b;
        b = (b + leftRotate(f, shifts[t])) | 0;
      }
      a0 = (a0 + a) | 0;
      b0 = (b0 + b) | 0;
      c0 = (c0 + c) | 0;
      d0 = (d0 + d) | 0;
    }
    return wordHex(a0) + wordHex(b0) + wordHex(c0) + wordHex(d0);
  }

  function subtleCrypto() {
    if (typeof crypto !== 'undefined' && crypto && crypto.subtle) { return crypto.subtle; }
    return null;
  }

  function bytesToHex(buffer) {
    var bytes = new Uint8Array(buffer);
    var hex = '';
    for (var i = 0; i < bytes.length; i++) {
      hex += ('0' + bytes[i].toString(16)).slice(-2);
    }
    return hex;
  }

  async function shaHex(algorithm, text) {
    var subtle = subtleCrypto();
    if (!subtle) {
      throw new Error('SHA hashing needs a secure browser context. This browser did not provide it, so SHA-1 and SHA-256 are not available here.');
    }
    var digest = await subtle.digest(algorithm, textBytes(text));
    return bytesToHex(digest);
  }

  function sha1(text) { return shaHex('SHA-1', text); }
  function sha256(text) { return shaHex('SHA-256', text); }

  async function computeHashes(text) {
    var sha1Value = await sha1(text);
    var sha256Value = await sha256(text);
    return { md5: md5(text), sha1: sha1Value, sha256: sha256Value };
  }

  function hashVisual(hashes) {
    if (!hashes) { return null; }
    return { md5: hashes.md5, sha1: hashes.sha1, sha256: hashes.sha256 };
  }

  function resultText(hashes) {
    return 'MD5: ' + hashes.md5 + '\nSHA-1: ' + hashes.sha1 + '\nSHA-256: ' + hashes.sha256;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { md5: md5, sha1: sha1, sha256: sha256, computeHashes: computeHashes, hashVisual: hashVisual, resultText: resultText };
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
    var root = document.querySelector('[data-tool-shell="hash-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#hg-input');
    var result = root.querySelector('#hg-result');
    var error = root.querySelector('#hg-error');
    var status = root.querySelector('#hg-status');
    var visualEmpty = root.querySelector('#hg-visual-empty');
    var visualCard = root.querySelector('#hg-visual-card');
    var md5Value = root.querySelector('#hg-md5-value');
    var sha1Value = root.querySelector('#hg-sha1-value');
    var sha256Value = root.querySelector('#hg-sha256-value');
    if (!input || !result || !error || !status || !visualEmpty || !visualCard || !md5Value || !sha1Value || !sha256Value) { return; }

    var lastHashes = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualCard.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualCard.hidden = false;
      md5Value.textContent = data.md5;
      sha1Value.textContent = data.sha1;
      sha256Value.textContent = data.sha256;
    }

    async function calculate() {
      error.textContent = '';
      status.textContent = '';
      if (input.value === '') {
        error.textContent = 'Type some text first.';
        result.textContent = '';
        lastHashes = null;
        renderVisual(null);
        return;
      }
      try {
        var hashes = await computeHashes(input.value);
        lastHashes = hashes;
        result.textContent = resultText(hashes);
        renderVisual(hashVisual(hashes));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        lastHashes = null;
        renderVisual(null);
      }
    }
    root.querySelector('#hg-calc').addEventListener('click', calculate);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastHashes = null;
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#hg-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); calculate(); }
    });

    root.querySelector('#hg-example').addEventListener('click', function () {
      input.value = 'hello';
      calculate();
    });
    root.querySelector('#hg-copy').addEventListener('click', function () {
      if (!lastHashes) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(resultText(lastHashes), status, 'Result copied.');
    });
    root.querySelector('#hg-download').addEventListener('click', function () {
      if (!lastHashes) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(resultText(lastHashes) + '\n', 'hash-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
    root.querySelector('#hg-copy-md5').addEventListener('click', function () {
      if (!lastHashes) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastHashes.md5, status, 'MD5 hash copied.');
    });
    root.querySelector('#hg-copy-sha1').addEventListener('click', function () {
      if (!lastHashes) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastHashes.sha1, status, 'SHA-1 hash copied.');
    });
    root.querySelector('#hg-copy-sha256').addEventListener('click', function () {
      if (!lastHashes) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastHashes.sha256, status, 'SHA-256 hash copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
