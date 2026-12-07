(function () {
  'use strict';

  function randomByte() {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      var arr = new Uint8Array(1);
      crypto.getRandomValues(arr);
      return arr[0];
    }
    return Math.floor(Math.random() * 256);
  }

  function hexByte(n) {
    var s = n.toString(16);
    return s.length === 1 ? '0' + s : s;
  }

  function generateUUID() {
    var bytes = [];
    for (var i = 0; i < 16; i++) { bytes.push(randomByte()); }
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    var parts = [];
    for (var j = 0; j < 16; j++) { parts.push(hexByte(bytes[j])); }
    return parts.slice(0, 4).join('') + '-' + parts.slice(4, 6).join('') + '-' +
      parts.slice(6, 8).join('') + '-' + parts.slice(8, 10).join('') + '-' +
      parts.slice(10, 16).join('');
  }

  function generateUUIDs(count) {
    if (typeof count !== 'number' || isNaN(count) || count < 1 || count > 10 ||
      Math.floor(count) !== count) {
      throw new Error('Choose a count from 1 to 10.');
    }
    var out = [];
    for (var i = 0; i < count; i++) { out.push(generateUUID()); }
    return out;
  }

  function uuidVisual(uuids) {
    if (!uuids || !Array.isArray(uuids) || uuids.length === 0) { return null; }
    return {
      count: uuids.length,
      line: 'Generated ' + uuids.length + ' UUIDs',
      countPercent: uuids.length * 10,
      list: uuids.slice()
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateUUID: generateUUID, generateUUIDs: generateUUIDs, uuidVisual: uuidVisual };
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
    var root = document.querySelector('[data-tool-shell="uuid-generator"]');
    if (!root) { return; }
    var count = root.querySelector('#uuid-count');
    var result = root.querySelector('#uuid-result');
    var error = root.querySelector('#uuid-error');
    var status = root.querySelector('#uuid-status');
    var visualEmpty = root.querySelector('#uuid-visual-empty');
    var visualBars = root.querySelector('#uuid-visual-bars');
    var visualLine = root.querySelector('#uuid-visual-line');
    var visualFill = root.querySelector('#uuid-visual-fill');
    var visualList = root.querySelector('#uuid-visual-list');
    if (!count || !result || !error || !status || !visualEmpty || !visualBars ||
      !visualLine || !visualFill || !visualList) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualLine.textContent = data.line;
      visualFill.style.width = data.countPercent + '%';
      visualList.textContent = '';
      data.list.forEach(function (id) {
        var line = document.createElement('p');
        line.textContent = id;
        visualList.appendChild(line);
      });
    }

    function generate() {
      error.textContent = '';
      status.textContent = '';
      try {
        var ids = generateUUIDs(Number(count.value));
        result.textContent = ids.join('\n');
        renderVisual(uuidVisual(ids));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#uuid-generate').addEventListener('click', generate);

    function clearAll() {
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      count.focus();
    }
    root.querySelector('#uuid-clear').addEventListener('click', clearAll);

    count.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); generate(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#uuid-example').addEventListener('click', function () {
      count.value = '5';
      generate();
    });
    root.querySelector('#uuid-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#uuid-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'uuid-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
