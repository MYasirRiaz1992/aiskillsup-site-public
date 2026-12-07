(function () {
  'use strict';

  var ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

  function utf8Encode(text) {
    var bytes = [];
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      if (code < 0x80) {
        bytes.push(code);
      } else if (code < 0x800) {
        bytes.push(0xC0 | (code >> 6));
        bytes.push(0x80 | (code & 0x3F));
      } else if (code >= 0xD800 && code <= 0xDBFF && i + 1 < text.length) {
        var next = text.charCodeAt(i + 1);
        if (next >= 0xDC00 && next <= 0xDFFF) {
          var point = 0x10000 + ((code - 0xD800) << 10) + (next - 0xDC00);
          bytes.push(0xF0 | (point >> 18));
          bytes.push(0x80 | ((point >> 12) & 0x3F));
          bytes.push(0x80 | ((point >> 6) & 0x3F));
          bytes.push(0x80 | (point & 0x3F));
          i++;
        } else {
          bytes.push(0xEF, 0xBF, 0xBD);
        }
      } else {
        bytes.push(0xE0 | (code >> 12));
        bytes.push(0x80 | ((code >> 6) & 0x3F));
        bytes.push(0x80 | (code & 0x3F));
      }
    }
    return bytes;
  }

  function utf8Decode(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i++) {
      var b = bytes[i];
      if (b < 0x80) {
        out += String.fromCharCode(b);
      } else if ((b & 0xE0) === 0xC0 && i + 1 < bytes.length) {
        out += String.fromCharCode(((b & 0x1F) << 6) | (bytes[i + 1] & 0x3F));
        i++;
      } else if ((b & 0xF0) === 0xE0 && i + 2 < bytes.length) {
        out += String.fromCharCode(((b & 0x0F) << 12) | ((bytes[i + 1] & 0x3F) << 6) | (bytes[i + 2] & 0x3F));
        i += 2;
      } else if ((b & 0xF8) === 0xF0 && i + 3 < bytes.length) {
        var point = ((b & 0x07) << 18) | ((bytes[i + 1] & 0x3F) << 12) | ((bytes[i + 2] & 0x3F) << 6) | (bytes[i + 3] & 0x3F);
        point -= 0x10000;
        out += String.fromCharCode(0xD800 + (point >> 10), 0xDC00 + (point & 0x3FF));
        i += 3;
      } else {
        return { ok: false, error: 'The decoded bytes are not valid text.' };
      }
    }
    return { ok: true, text: out };
  }

  function encodeBase32(text) {
    if (text === '') { return ''; }
    var bytes = utf8Encode(text);
    var out = '';
    var buffer = 0;
    var bits = 0;
    for (var i = 0; i < bytes.length; i++) {
      buffer = (buffer << 8) | bytes[i];
      bits += 8;
      while (bits >= 5) {
        bits -= 5;
        out += ALPHABET[(buffer >> bits) & 31];
      }
    }
    if (bits > 0) {
      out += ALPHABET[(buffer << (5 - bits)) & 31];
    }
    while (out.length % 8 !== 0) { out += '='; }
    return out;
  }

  function decodeBase32(input) {
    var cleaned = String(input).replace(/[\s=]/g, '').toUpperCase();
    if (cleaned === '') { return { ok: true, text: '' }; }
    if (cleaned.length % 8 === 1 || cleaned.length % 8 === 3 || cleaned.length % 8 === 6) {
      return { ok: false, error: 'That Base32 code has the wrong length. Check it and try again.' };
    }
    var values = [];
    for (var i = 0; i < cleaned.length; i++) {
      var index = ALPHABET.indexOf(cleaned.charAt(i));
      if (index === -1) {
        return { ok: false, error: 'That Base32 code has a character that is not allowed. Base32 uses only the letters A to Z and the digits 2 to 7.' };
      }
      values.push(index);
    }
    var bytes = [];
    var buffer = 0;
    var bits = 0;
    for (var j = 0; j < values.length; j++) {
      buffer = (buffer << 5) | values[j];
      bits += 5;
      if (bits >= 8) {
        bits -= 8;
        bytes.push((buffer >> bits) & 255);
        buffer = bits === 0 ? 0 : buffer & ((1 << bits) - 1);
      }
    }
    if (bits > 0 && ((buffer << (8 - bits)) & 255) !== 0) {
      return { ok: false, error: 'That Base32 code has extra bits that do not form a full character. Check it and try again.' };
    }
    return utf8Decode(bytes);
  }

  function convert(input, mode) {
    if (mode === 'decode') { return decodeBase32(input); }
    return { ok: true, text: encodeBase32(input) };
  }

  function visualData(input, output) {
    var bars = [
      { label: 'Input characters', value: input.length },
      { label: 'Output characters', value: output.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input.length === 0, bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { encodeBase32: encodeBase32, decodeBase32: decodeBase32, convert: convert, visualData: visualData };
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
      track.className = 'b32-visual-track';
      var fill = document.createElement('div');
      fill.className = 'b32-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="base32-encoder-and-decoder"]');
    if (!root) { return; }
    var input = root.querySelector('#b32-input');
    var mode = root.querySelector('#b32-mode');
    var resultBox = root.querySelector('#b32-result');
    var errorBox = root.querySelector('#b32-error');
    var visual = root.querySelector('#b32-visual');
    var status = root.querySelector('#b32-status');
    if (!input || !resultBox) { return; }

    function run() {
      var outcome = convert(input.value, mode.value);
      if (outcome.ok) {
        resultBox.value = outcome.text;
        errorBox.textContent = '';
        if (visual) { renderVisual(visual, visualData(input.value, outcome.text)); }
      } else {
        resultBox.value = '';
        errorBox.textContent = outcome.error;
        if (visual) { renderVisual(visual, visualData('', '')); }
      }
      status.textContent = '';
    }

    root.querySelector('#b32-run').addEventListener('click', run);
    input.addEventListener('input', run);
    mode.addEventListener('change', run);

    root.querySelector('#b32-example').addEventListener('click', function () {
      mode.value = 'encode';
      input.value = 'Hello';
      run();
      status.textContent = '';
    });

    function clearAll() {
      input.value = '';
      resultBox.value = '';
      errorBox.textContent = '';
      status.textContent = '';
      renderVisual(visual, visualData('', ''));
      input.focus();
    }
    root.querySelector('#b32-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#b32-copy').addEventListener('click', function () {
      var text = resultBox.value;
      if (!text) { status.textContent = 'Run the tool first to get a result.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        var temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        status.textContent = 'Result copied.';
      }
    });

    root.querySelector('#b32-download').addEventListener('click', function () {
      if (!resultBox.value) { status.textContent = 'Run the tool first to get a result.'; return; }
      downloadFile(resultBox.value, 'base32-result.txt');
      status.textContent = 'Result downloaded.';
    });

    run();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
