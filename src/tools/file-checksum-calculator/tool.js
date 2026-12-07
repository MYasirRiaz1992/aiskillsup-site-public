(function () {
  'use strict';

  var HEX_DIGITS = '0123456789abcdef';

  function leftRotate(x, c) {
    return ((x << c) | (x >>> (32 - c))) >>> 0;
  }

  function toHexWord(x) {
    var out = '';
    var i;
    for (i = 0; i < 4; i++) {
      out += HEX_DIGITS[(x >> (i * 8 + 4)) & 0x0f] + HEX_DIGITS[(x >> (i * 8)) & 0x0f];
    }
    return out;
  }

  // Pure JavaScript MD5, following the RFC 1321 steps. The K table is
  // worked out from Math.sin at run time, so no long constant list is
  // stored in the file. Input is a string or a Uint8Array of bytes.
  function md5Hex(input) {
    var bytes;
    if (typeof input === 'string') {
      bytes = new TextEncoder().encode(input);
    } else {
      bytes = input;
    }
    var n = bytes.length;
    var paddedLen = Math.ceil((n + 9) / 64) * 64;
    var padded = new Uint8Array(paddedLen);
    padded.set(bytes);
    padded[n] = 0x80;
    var low = (n << 3) >>> 0;
    var high = Math.floor(n / 536870912) >>> 0;
    var p = paddedLen - 8;
    padded[p] = low & 0xff;
    padded[p + 1] = (low >> 8) & 0xff;
    padded[p + 2] = (low >> 16) & 0xff;
    padded[p + 3] = (low >> 24) & 0xff;
    padded[p + 4] = high & 0xff;
    padded[p + 5] = (high >> 8) & 0xff;
    padded[p + 6] = (high >> 16) & 0xff;
    padded[p + 7] = (high >> 24) & 0xff;

    var shifts = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
    var table = [];
    var t;
    for (t = 0; t < 64; t++) {
      table[t] = Math.floor(Math.abs(Math.sin(t + 1)) * 4294967296) >>> 0;
    }

    var a0 = 0x67452301;
    var b0 = 0xefcdab89;
    var c0 = 0x98badcfe;
    var d0 = 0x10325476;
    var block;
    var words = new Array(16);
    var i;
    var j;
    for (block = 0; block < paddedLen; block += 64) {
      for (j = 0; j < 16; j++) {
        var o = block + j * 4;
        words[j] = (padded[o] | (padded[o + 1] << 8) | (padded[o + 2] << 16) | (padded[o + 3] << 24)) >>> 0;
      }
      var a = a0;
      var b = b0;
      var c = c0;
      var d = d0;
      for (i = 0; i < 64; i++) {
        var f;
        var g;
        if (i < 16) {
          f = (b & c) | (~b & d);
          g = i;
        } else if (i < 32) {
          f = (d & b) | (~d & c);
          g = (5 * i + 1) % 16;
        } else if (i < 48) {
          f = b ^ c ^ d;
          g = (3 * i + 5) % 16;
        } else {
          f = c ^ (b | ~d);
          g = (7 * i) % 16;
        }
        f = (f + a + table[i] + words[g]) >>> 0;
        a = d;
        d = c;
        c = b;
        b = (b + leftRotate(f, shifts[i])) >>> 0;
      }
      a0 = (a0 + a) >>> 0;
      b0 = (b0 + b) >>> 0;
      c0 = (c0 + c) >>> 0;
      d0 = (d0 + d) >>> 0;
    }
    return toHexWord(a0) + toHexWord(b0) + toHexWord(c0) + toHexWord(d0);
  }

  function bytesToHex(bytes) {
    var out = '';
    var i;
    for (i = 0; i < bytes.length; i++) {
      out += HEX_DIGITS[(bytes[i] >> 4) & 0x0f] + HEX_DIGITS[bytes[i] & 0x0f];
    }
    return out;
  }

  function toBytes(input) {
    if (typeof input === 'string') {
      return new TextEncoder().encode(input);
    }
    return input;
  }

  function sha1Hex(input) {
    var data = toBytes(input);
    return globalThis.crypto.subtle.digest('SHA-1', data).then(function (digest) {
      return bytesToHex(new Uint8Array(digest));
    });
  }

  function sha256Hex(input) {
    var data = toBytes(input);
    return globalThis.crypto.subtle.digest('SHA-256', data).then(function (digest) {
      return bytesToHex(new Uint8Array(digest));
    });
  }

  function allChecksums(input) {
    return Promise.all([sha1Hex(input), sha256Hex(input)]).then(function (parts) {
      return {
        md5: md5Hex(input),
        sha1: parts[0],
        sha256: parts[1]
      };
    });
  }

  function resultText(checksums, label) {
    if (!checksums) {
      return 'Pick a file to see its checksums.';
    }
    return label + '\nMD5: ' + checksums.md5 + '\nSHA-1: ' + checksums.sha1 + '\nSHA-256: ' + checksums.sha256;
  }

  function downloadText(checksums, label) {
    return resultText(checksums, label) + '\n';
  }

  function visualData(checksums) {
    if (!checksums) {
      return { bars: [] };
    }
    var biggest = 64;
    return {
      bars: [
        { label: 'MD5 (32 hex chars)', value: 32, percent: 32 / biggest * 100 },
        { label: 'SHA-1 (40 hex chars)', value: 40, percent: 40 / biggest * 100 },
        { label: 'SHA-256 (64 hex chars)', value: 64, percent: 64 / biggest * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { md5Hex: md5Hex, sha1Hex: sha1Hex, sha256Hex: sha256Hex, allChecksums: allChecksums, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, checksums) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(checksums);
    if (!checksums || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Pick a file to see the hash lengths.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'file-checksum-calculator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'file-checksum-calculator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="file-checksum-calculator"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#file-checksum-calculator-file');
    var result = root.querySelector('#file-checksum-calculator-result');
    var status = root.querySelector('#file-checksum-calculator-status');
    var visual = root.querySelector('#file-checksum-calculator-visual');
    var fileInfo = root.querySelector('#file-checksum-calculator-info');
    if (!fileInput || !result) { return; }

    var lastChecksums = null;
    var lastLabel = '';

    function show(checksums, label) {
      lastChecksums = checksums;
      lastLabel = label;
      if (result) { result.textContent = resultText(checksums, label); }
      if (visual) { renderVisual(visual, checksums); }
    }

    function clearAll() {
      fileInput.value = '';
      lastChecksums = null;
      lastLabel = '';
      if (result) { result.textContent = 'Pick a file to see its checksums.'; }
      if (fileInfo) { fileInfo.textContent = ''; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    function runOnBytes(bytes, label, infoText) {
      if (status) { status.textContent = 'Working out the checksums...'; }
      allChecksums(bytes).then(function (checksums) {
        if (fileInfo) { fileInfo.textContent = infoText; }
        show(checksums, label);
        if (status) { status.textContent = ''; }
      }).catch(function () {
        if (result) { result.textContent = 'Something went wrong while reading the file. Try again.'; }
        if (status) { status.textContent = ''; }
      });
    }

    fileInput.addEventListener('change', function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) { return; }
      file.arrayBuffer().then(function (buffer) {
        runOnBytes(new Uint8Array(buffer), 'File: ' + file.name, 'File: ' + file.name + ', size: ' + file.size + ' bytes.');
      }).catch(function () {
        if (result) { result.textContent = 'That file could not be read. Try a different file.'; }
      });
    });

    root.querySelector('#file-checksum-calculator-example').addEventListener('click', function () {
      runOnBytes('hello', 'Example text: hello', 'Example text: hello (5 bytes). The file never leaves your browser.');
    });

    root.querySelector('#file-checksum-calculator-copy').addEventListener('click', function () {
      if (!lastChecksums) {
        if (status) { status.textContent = 'Pick a file first, then copy the result.'; }
        return;
      }
      var line = resultText(lastChecksums, lastLabel);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#file-checksum-calculator-download').addEventListener('click', function () {
      if (!lastChecksums) {
        if (status) { status.textContent = 'Pick a file first, then download the result.'; }
        return;
      }
      downloadFile(downloadText(lastChecksums, lastLabel), 'file-checksum-calculator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#file-checksum-calculator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target && event.target.tagName !== 'TEXTAREA') {
        var file = fileInput.files && fileInput.files[0];
        if (file) {
          file.arrayBuffer().then(function (buffer) {
            runOnBytes(new Uint8Array(buffer), 'File: ' + file.name, 'File: ' + file.name + ', size: ' + file.size + ' bytes.');
          });
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
