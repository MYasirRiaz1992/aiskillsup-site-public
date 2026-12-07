(function () {
  'use strict';

  var BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

  function decodeBase32(secret) {
    var clean = (secret || '').replace(/[\s=]/g, '').toUpperCase();
    if (clean === '') {
      throw new Error('Type your Base32 secret first.');
    }
    var i;
    for (i = 0; i < clean.length; i++) {
      if (BASE32_ALPHABET.indexOf(clean.charAt(i)) === -1) {
        throw new Error('That secret is not valid Base32. Use only letters A to Z and digits 2 to 7.');
      }
    }
    var bits = '';
    for (i = 0; i < clean.length; i++) {
      var value = BASE32_ALPHABET.indexOf(clean.charAt(i));
      bits += ('00000' + value.toString(2)).slice(-5);
    }
    var bytes = [];
    for (i = 0; i + 8 <= bits.length; i += 8) {
      bytes.push(parseInt(bits.slice(i, i + 8), 2));
    }
    return new Uint8Array(bytes);
  }

  function counterFor(unixTime) {
    return Math.floor(unixTime / 30);
  }

  function secondsLeft(unixTime) {
    return 30 - (unixTime % 30);
  }

  function hotpCode(keyBytes, counter) {
    var buffer = new ArrayBuffer(8);
    var view = new DataView(buffer);
    view.setUint32(0, Math.floor(counter / 4294967296));
    view.setUint32(4, counter % 4294967296);
    var counterBytes = new Uint8Array(buffer);
    var cryptoObj = globalThis.crypto;
    return cryptoObj.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']).then(function (key) {
      return cryptoObj.subtle.sign('HMAC', key, counterBytes);
    }).then(function (signature) {
      var hash = new Uint8Array(signature);
      var offset = hash[hash.length - 1] & 15;
      var code = ((hash[offset] & 127) << 24) | ((hash[offset + 1] & 255) << 16) | ((hash[offset + 2] & 255) << 8) | (hash[offset + 3] & 255);
      return ('000000' + (code % 1000000)).slice(-6);
    });
  }

  function totpCode(secret, unixTime) {
    var keyBytes;
    try {
      keyBytes = decodeBase32(secret);
    } catch (err) {
      return Promise.resolve({ error: err.message, value: '' });
    }
    var time = typeof unixTime === 'number' ? unixTime : Math.floor(Date.now() / 1000);
    return hotpCode(keyBytes, counterFor(time)).then(function (code) {
      return { error: '', value: code, seconds: secondsLeft(time), counter: counterFor(time) };
    });
  }

  function resultText(parsed) {
    if (!parsed || parsed.error) {
      return parsed && parsed.error ? parsed.error : 'Type your Base32 secret first.';
    }
    return parsed.value;
  }

  function downloadText(parsed) {
    return resultText(parsed) + '\n';
  }

  function visualData(parsed) {
    if (!parsed || parsed.error || typeof parsed.seconds !== 'number') {
      return { bars: [] };
    }
    return {
      bars: [
        { label: 'Seconds left in this code', value: parsed.seconds, percent: parsed.seconds / 30 * 100 }
      ],
      seconds: parsed.seconds
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { decodeBase32: decodeBase32, counterFor: counterFor, secondsLeft: secondsLeft, hotpCode: hotpCode, totpCode: totpCode, resultText: resultText, downloadText: downloadText, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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

  function renderVisual(container, parsed) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(parsed);
    if (!parsed || parsed.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Type your secret to see the countdown.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + ' seconds';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'totp-code-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'totp-code-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="totp-code-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#totp-code-generator-input');
    var result = root.querySelector('#totp-code-generator-result');
    var status = root.querySelector('#totp-code-generator-status');
    var visual = root.querySelector('#totp-code-generator-visual');
    if (!input || !result) { return; }
    var timer = null;

    function show() {
      return totpCode(input.value).then(function (parsed) {
        if (parsed.error) {
          result.textContent = parsed.error;
        } else {
          result.textContent = 'Your code is ' + parsed.value + '. It changes in ' + parsed.seconds + ' seconds.';
        }
        if (visual) { renderVisual(visual, parsed); }
        return parsed;
      });
    }

    function clearAll() {
      input.value = '';
      result.textContent = 'Type your secret to see the code.';
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        show();
      }
    });

    root.querySelector('#totp-code-generator-example').addEventListener('click', function () {
      input.value = 'JBSWY3DPEHPK3PXP';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#totp-code-generator-copy').addEventListener('click', function () {
      show().then(function (parsed) {
        var line = resultText(parsed);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
        } else {
          status.textContent = line;
        }
      });
    });

    root.querySelector('#totp-code-generator-download').addEventListener('click', function () {
      show().then(function (parsed) {
        downloadFile(downloadText(parsed), 'totp-code-generator-result.txt');
        if (status) { status.textContent = 'Result downloaded.'; }
      });
    });

    root.querySelector('#totp-code-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    timer = setInterval(function () {
      if (input.value.trim() !== '') { show(); }
    }, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
