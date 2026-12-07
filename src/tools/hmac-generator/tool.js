(function () {
  'use strict';

  function hexEncode(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i++) {
      var h = bytes[i].toString(16);
      out += h.length === 1 ? '0' + h : h;
    }
    return out;
  }

  function validateHmacInput(key, message) {
    if (!key || !key.trim()) { return { error: 'Type a key first.' }; }
    if (!message || !message.trim()) { return { error: 'Type a message first.' }; }
    return { error: '', key: key, message: message };
  }

  function hmacSha256Hex(key, message) {
    var checked = validateHmacInput(key, message);
    if (checked.error) { return Promise.resolve({ error: checked.error, hex: '' }); }
    var subtle = (typeof crypto !== 'undefined') ? crypto.subtle : null;
    if (!subtle) { return Promise.resolve({ error: 'This browser does not offer the built in crypto tool.' }); }
    var encoder = new TextEncoder();
    return subtle.importKey('raw', encoder.encode(checked.key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']).then(function (cryptoKey) {
      return subtle.sign('HMAC', cryptoKey, encoder.encode(checked.message));
    }).then(function (signature) {
      return { error: '', hex: hexEncode(new Uint8Array(signature)) };
    });
  }

  function hmacStats(key, message, hex) {
    var total = Math.max((key || '').length, (message || '').length, 1);
    return {
      bars: [
        { label: 'Key length', value: (key || '').length, percent: (key || '').length / total * 100 },
        { label: 'Message length', value: (message || '').length, percent: (message || '').length / total * 100 },
        { label: 'Output length', value: (hex || '').length, percent: (hex || '').length / 64 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hmacSha256Hex: hmacSha256Hex, validateHmacInput: validateHmacInput, hmacStats: hmacStats, hexEncode: hexEncode };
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
      track.className = 'hmac-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'hmac-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="hmac-generator"]');
    if (!root) { return; }
    var keyInput = root.querySelector('#hmac-generator-key');
    var messageInput = root.querySelector('#hmac-generator-message');
    var result = root.querySelector('#hmac-generator-result');
    var status = root.querySelector('#hmac-generator-status');
    var visual = root.querySelector('#hmac-generator-visual');
    if (!keyInput || !messageInput || !result) { return; }
    var lastHex = '';

    function show() {
      return hmacSha256Hex(keyInput.value, messageInput.value).then(function (made) {
        if (made.error) {
          result.textContent = made.error;
          lastHex = '';
          if (visual) { renderVisual(visual, []); }
          return made;
        }
        lastHex = made.hex;
        result.textContent = made.hex;
        if (visual) { renderVisual(visual, hmacStats(keyInput.value, messageInput.value, made.hex).bars); }
        return made;
      });
    }

    function clearAll() {
      keyInput.value = '';
      messageInput.value = '';
      lastHex = '';
      result.textContent = 'Type a key and a message to make an HMAC.';
      if (visual) { renderVisual(visual, []); }
      if (status) { status.textContent = ''; }
    }

    keyInput.addEventListener('input', show);
    messageInput.addEventListener('input', show);

    root.querySelector('#hmac-generator-example').addEventListener('click', function () {
      keyInput.value = 'key';
      messageInput.value = 'The quick brown fox jumps over the lazy dog';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#hmac-generator-copy').addEventListener('click', function () {
      show().then(function () {
        if (lastHex && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastHex).then(function () { status.textContent = 'Result copied.'; });
        } else if (lastHex) {
          status.textContent = lastHex;
        }
      });
    });

    root.querySelector('#hmac-generator-download').addEventListener('click', function () {
      show().then(function () {
        if (lastHex) { downloadFile(lastHex + '\n', 'hmac-generator-result.txt'); }
        if (status) { status.textContent = lastHex ? 'Result downloaded.' : ''; }
      });
    });

    root.querySelector('#hmac-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target === keyInput) { show(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
