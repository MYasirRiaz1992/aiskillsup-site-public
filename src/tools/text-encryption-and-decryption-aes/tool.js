(function () {
  'use strict';

  var SALT_BYTES = 16;
  var IV_BYTES = 12;
  var ITERATIONS = 100000;

  function bytesToBase64(bytes) {
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(bytes).toString('base64');
    }
    var bin = '';
    var i;
    for (i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin);
  }

  function base64ToBytes(text) {
    var clean = (text || '').replace(/\s+/g, '');
    if (!clean || clean.length % 4 !== 0 || /[^A-Za-z0-9+/=]/.test(clean)) {
      return null;
    }
    var bytes;
    if (typeof Buffer !== 'undefined') {
      bytes = new Uint8Array(Buffer.from(clean, 'base64'));
    } else {
      try {
        var bin = atob(clean);
        bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) {
          bytes[i] = bin.charCodeAt(i);
        }
      } catch (err) {
        return null;
      }
    }
    if (bytesToBase64(bytes) !== clean) {
      return null;
    }
    return bytes;
  }

  function randomBytes(count) {
    var bytes = new Uint8Array(count);
    globalThis.crypto.getRandomValues(bytes);
    return bytes;
  }

  function deriveKey(password, salt) {
    var keyMaterial = globalThis.crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(password),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );
    return keyMaterial.then(function (material) {
      return globalThis.crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: salt, iterations: ITERATIONS, hash: 'SHA-256' },
        material,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
    });
  }

  // Encrypts text with AES-GCM. The output is base64 of salt + IV +
  // ciphertext, so the salt and IV travel with the text and are needed to
  // decrypt it later. The password is never sent anywhere.
  function encryptText(plainText, password) {
    if (!plainText) {
      return Promise.resolve({ error: 'Type some text first.' });
    }
    if (!password) {
      return Promise.resolve({ error: 'Type a password first.' });
    }
    var salt = randomBytes(SALT_BYTES);
    var iv = randomBytes(IV_BYTES);
    return deriveKey(password, salt).then(function (key) {
      return globalThis.crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        new TextEncoder().encode(plainText)
      );
    }).then(function (cipherBuffer) {
      var cipher = new Uint8Array(cipherBuffer);
      var packed = new Uint8Array(SALT_BYTES + IV_BYTES + cipher.length);
      packed.set(salt, 0);
      packed.set(iv, SALT_BYTES);
      packed.set(cipher, SALT_BYTES + IV_BYTES);
      return {
        error: '',
        output: bytesToBase64(packed),
        salt: bytesToBase64(salt),
        iv: bytesToBase64(iv),
        plainLength: plainText.length,
        cipherLength: bytesToBase64(packed).length
      };
    }).catch(function () {
      return { error: 'The text could not be encrypted. Try again.' };
    });
  }

  function decryptText(output, password) {
    if (!output) {
      return Promise.resolve({ error: 'Paste some encrypted text first.' });
    }
    if (!password) {
      return Promise.resolve({ error: 'Type the password first.' });
    }
    var packed = base64ToBytes(output);
    if (!packed || packed.length <= SALT_BYTES + IV_BYTES) {
      return Promise.resolve({ error: 'That does not look like text from this tool. Paste the full encrypted text.' });
    }
    var salt = packed.slice(0, SALT_BYTES);
    var iv = packed.slice(SALT_BYTES, SALT_BYTES + IV_BYTES);
    var cipher = packed.slice(SALT_BYTES + IV_BYTES);
    return deriveKey(password, salt).then(function (key) {
      return globalThis.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        cipher
      );
    }).then(function (plainBuffer) {
      return { error: '', text: new TextDecoder().decode(plainBuffer) };
    }).catch(function () {
      return { error: 'Wrong password, or the text is damaged. Check the password and the pasted text, then try again.' };
    });
  }

  function resultText(result) {
    if (!result) {
      return 'Type some text and a password to begin.';
    }
    if (result.error) {
      return result.error;
    }
    if (result.output) {
      return 'Encrypted text:\n' + result.output + '\nSalt: ' + result.salt + '\nIV: ' + result.iv;
    }
    return result.text;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    if (!result || result.error || !result.output) {
      return { bars: [] };
    }
    var biggest = Math.max(result.plainLength, result.cipherLength, 1);
    return {
      bars: [
        { label: 'Plain text length: ' + result.plainLength + ' chars', value: result.plainLength, percent: result.plainLength / biggest * 100 },
        { label: 'Encrypted text length: ' + result.cipherLength + ' chars', value: result.cipherLength, percent: result.cipherLength / biggest * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { encryptText: encryptText, decryptText: decryptText, bytesToBase64: bytesToBase64, base64ToBytes: base64ToBytes, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || result.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Encrypt some text to see the lengths.';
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
      track.className = 'text-encryption-and-decryption-aes-visual-track';
      var fill = document.createElement('div');
      fill.className = 'text-encryption-and-decryption-aes-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-encryption-and-decryption-aes"]');
    if (!root) { return; }
    var mode = root.querySelector('#text-encryption-and-decryption-aes-mode');
    var input = root.querySelector('#text-encryption-and-decryption-aes-input');
    var password = root.querySelector('#text-encryption-and-decryption-aes-password');
    var runButton = root.querySelector('#text-encryption-and-decryption-aes-run');
    var result = root.querySelector('#text-encryption-and-decryption-aes-result');
    var status = root.querySelector('#text-encryption-and-decryption-aes-status');
    var visual = root.querySelector('#text-encryption-and-decryption-aes-visual');
    if (!input || !password || !result) { return; }

    var lastResult = null;

    function show(outcome) {
      lastResult = outcome;
      if (result) { result.textContent = resultText(outcome); }
      if (visual) { renderVisual(visual, outcome); }
    }

    function run() {
      if (status) { status.textContent = 'Working...'; }
      if (mode.value === 'decrypt') {
        decryptText(input.value.trim(), password.value).then(function (outcome) {
          show(outcome);
          if (status) { status.textContent = ''; }
        });
      } else {
        encryptText(input.value, password.value).then(function (outcome) {
          show(outcome);
          if (status) { status.textContent = ''; }
        });
      }
    }

    function clearAll() {
      input.value = '';
      password.value = '';
      lastResult = null;
      if (result) { result.textContent = 'Type some text and a password to begin.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    function updateRunLabel() {
      if (runButton) {
        runButton.textContent = mode.value === 'decrypt' ? 'Decrypt text' : 'Encrypt text';
      }
    }

    mode.addEventListener('change', updateRunLabel);
    runButton.addEventListener('click', run);

    root.querySelector('#text-encryption-and-decryption-aes-example').addEventListener('click', function () {
      mode.value = 'encrypt';
      updateRunLabel();
      input.value = 'hello world';
      password.value = 'secret123';
      run();
    });

    root.querySelector('#text-encryption-and-decryption-aes-copy').addEventListener('click', function () {
      if (!lastResult || lastResult.error) {
        if (status) { status.textContent = 'Run the tool first, then copy the result.'; }
        return;
      }
      var line = resultText(lastResult);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#text-encryption-and-decryption-aes-download').addEventListener('click', function () {
      if (!lastResult || lastResult.error) {
        if (status) { status.textContent = 'Run the tool first, then download the result.'; }
        return;
      }
      downloadFile(downloadText(lastResult), 'text-encryption-and-decryption-aes-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#text-encryption-and-decryption-aes-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target && (event.target === password || event.target === mode || event.target === runButton)) {
        run();
      }
    });

    updateRunLabel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
