(function () {
  'use strict';

  function base64UrlEncode(text) {
    if (typeof text !== 'string') { throw new Error('Enter text to encode.'); }
    var bytes = new TextEncoder().encode(text);
    var binary = '';
    var i;
    for (i = 0; i < bytes.length; i = i + 1) {
      binary = binary + String.fromCharCode(bytes[i]);
    }
    var encoded;
    if (typeof btoa !== 'undefined') {
      encoded = btoa(binary);
    } else if (typeof Buffer !== 'undefined') {
      encoded = Buffer.from(text, 'utf-8').toString('base64');
    } else {
      throw new Error('Your browser cannot build this token.');
    }
    return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlEncodeJson(value) {
    return base64UrlEncode(JSON.stringify(value));
  }

  function buildUnsignedToken(header, payload) {
    if (!header || typeof header !== 'object' || Array.isArray(header)) {
      throw new Error('Enter a header as a JSON object.');
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('Enter a payload as a JSON object.');
    }
    return base64UrlEncodeJson(header) + '.' + base64UrlEncodeJson(payload);
  }

  function base64UrlEncodeBytes(bytes) {
    var binary = '';
    var i;
    for (i = 0; i < bytes.length; i = i + 1) {
      binary = binary + String.fromCharCode(bytes[i]);
    }
    var encoded;
    if (typeof btoa !== 'undefined') {
      encoded = btoa(binary);
    } else if (typeof Buffer !== 'undefined') {
      encoded = Buffer.from(bytes).toString('base64');
    } else {
      throw new Error('Your browser cannot build this token.');
    }
    return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function encodeJwt(header, payload, secret) {
    if (typeof secret !== 'string' || secret === '') {
      return Promise.reject(new Error('Type a secret first.'));
    }
    var unsigned;
    try {
      unsigned = buildUnsignedToken(header, payload);
    } catch (e) {
      return Promise.reject(e);
    }
    if (typeof crypto === 'undefined' || !crypto.subtle) {
      return Promise.reject(new Error('Your browser cannot sign this token.'));
    }
    return crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']).then(function (key) {
      return crypto.subtle.sign('HMAC', key, new TextEncoder().encode(unsigned));
    }).then(function (signature) {
      return unsigned + '.' + base64UrlEncodeBytes(new Uint8Array(signature));
    });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { base64UrlEncode: base64UrlEncode, base64UrlEncodeJson: base64UrlEncodeJson, buildUnsignedToken: buildUnsignedToken, encodeJwt: encodeJwt };
  }

  if (typeof document === 'undefined') { return; }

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
    var root = document.querySelector('[data-tool-shell="jwt-encoder"]');
    if (!root) { return; }
    var headerInput = root.querySelector('#je-header');
    var payloadInput = root.querySelector('#je-payload');
    var secretInput = root.querySelector('#je-secret');
    var result = root.querySelector('#je-result');
    var error = root.querySelector('#je-error');
    var status = root.querySelector('#je-status');
    if (!headerInput || !payloadInput || !secretInput || !result || !error || !status) { return; }

    function buildNow() {
      error.textContent = '';
      status.textContent = '';
      if (headerInput.value.trim() === '' || payloadInput.value.trim() === '') {
        error.textContent = 'Enter a header and a payload first.';
        result.textContent = '';
        return;
      }
      if (secretInput.value === '') {
        error.textContent = 'Type a secret first.';
        result.textContent = '';
        return;
      }
      var header;
      var payload;
      try {
        header = JSON.parse(headerInput.value);
        payload = JSON.parse(payloadInput.value);
      } catch (e) {
        error.textContent = 'The header and payload must be valid JSON.';
        result.textContent = '';
        return;
      }
      result.textContent = 'Building your token...';
      encodeJwt(header, payload, secretInput.value).then(function (token) {
        result.textContent = token;
        status.textContent = 'Token built. Your secret never left the browser.';
      }, function (e) {
        error.textContent = e.message;
        result.textContent = '';
      });
    }

    function clearAll() {
      headerInput.value = '';
      payloadInput.value = '';
      secretInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      headerInput.focus();
    }

    headerInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    payloadInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    secretInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#je-build').addEventListener('click', buildNow);
    root.querySelector('#je-clear').addEventListener('click', clearAll);
    root.querySelector('#je-example').addEventListener('click', function () {
      headerInput.value = '{"alg":"HS256","typ":"JWT"}';
      payloadInput.value = '{"sub":"1234567890","name":"John Doe","iat":1516239022}';
      secretInput.value = 'your-256-bit-secret';
      buildNow();
    });
    root.querySelector('#je-copy').addEventListener('click', function () {
      if (result.textContent === '' || result.textContent === 'Building your token...') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#je-download').addEventListener('click', function () {
      if (result.textContent === '' || result.textContent === 'Building your token...') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'jwt-encoder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
