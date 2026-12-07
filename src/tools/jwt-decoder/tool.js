(function () {
  'use strict';

  function base64UrlDecode(text) {
    if (typeof text !== 'string' || text === '') {
      throw new Error('That token does not look like a JWT. Paste a token with three parts.');
    }
    var clean = text.replace(/-/g, '+').replace(/_/g, '/');
    while (clean.length % 4 !== 0) { clean = clean + '='; }
    var binary;
    if (typeof atob !== 'undefined') {
      binary = atob(clean);
    } else if (typeof Buffer !== 'undefined') {
      return Buffer.from(clean, 'base64').toString('utf-8');
    } else {
      throw new Error('Your browser cannot decode this token.');
    }
    var percent = '';
    var i;
    for (i = 0; i < binary.length; i = i + 1) {
      var code = binary.charCodeAt(i).toString(16);
      if (code.length === 1) { code = '0' + code; }
      percent = percent + '%' + code;
    }
    try {
      return decodeURIComponent(percent);
    } catch (e) {
      return binary;
    }
  }

  function decodeJwt(token) {
    if (typeof token !== 'string' || token.trim() === '') {
      throw new Error('Paste a token first.');
    }
    var clean = token.trim();
    var parts = clean.split('.');
    if (parts.length !== 3 || parts[0] === '' || parts[1] === '') {
      throw new Error('That token does not look like a JWT. A JWT has three parts joined by dots.');
    }
    var headerText;
    var payloadText;
    try {
      headerText = base64UrlDecode(parts[0]);
      payloadText = base64UrlDecode(parts[1]);
    } catch (e) {
      throw new Error('That token does not look like a JWT. Its first two parts must be valid base64url text.');
    }
    var header;
    var payload;
    try {
      header = JSON.parse(headerText);
      payload = JSON.parse(payloadText);
    } catch (e) {
      throw new Error('That token does not look like a JWT. Its header and payload must be JSON.');
    }
    return {
      header: header,
      payload: payload,
      signature: parts[2],
      headerText: JSON.stringify(header, null, 2),
      payloadText: JSON.stringify(payload, null, 2)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { decodeJwt: decodeJwt, base64UrlDecode: base64UrlDecode };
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
    var root = document.querySelector('[data-tool-shell="jwt-decoder"]');
    if (!root) { return; }
    var input = root.querySelector('#jd-input');
    var result = root.querySelector('#jd-result');
    var error = root.querySelector('#jd-error');
    var status = root.querySelector('#jd-status');
    if (!input || !result || !error || !status) { return; }

    function decodeNow() {
      error.textContent = '';
      status.textContent = '';
      var decoded;
      try {
        decoded = decodeJwt(input.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = 'Header:\n' + decoded.headerText + '\n\nPayload:\n' + decoded.payloadText + '\n\nNote: decoding does NOT verify the signature, it only reads the token.';
    }

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#jd-decode').addEventListener('click', decodeNow);
    root.querySelector('#jd-clear').addEventListener('click', clearAll);
    root.querySelector('#jd-example').addEventListener('click', function () {
      input.value = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
      decodeNow();
    });
    root.querySelector('#jd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#jd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'jwt-decoder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
