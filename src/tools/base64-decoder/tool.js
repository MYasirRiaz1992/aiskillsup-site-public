(function () {
  'use strict';

  function decodeText(code) {
    var clean = String(code).trim();
    if (clean === '') { throw new Error('Enter a Base64 code to decode first.'); }
    if (/[^A-Za-z0-9+/=]/.test(clean)) { throw new Error('That code has a character Base64 does not use. Base64 uses only letters, digits, plus, slash and equals.'); }
    if (clean.length % 4 !== 0) { throw new Error('That Base64 code has the wrong length. A valid Base64 code has a length that is a multiple of 4.'); }
    if (typeof Buffer !== 'undefined') {
      try {
        return Buffer.from(clean, 'base64').toString('utf8');
      } catch (e) {
        throw new Error('That is not a valid Base64 code.');
      }
    }
    try {
      return decodeURIComponent(escape(atob(clean)));
    } catch (e) {
      throw new Error('That is not a valid Base64 code.');
    }
  }

  function decodeResultText(code) {
    return 'Base64 code ' + String(code).trim() + ' decodes to "' + decodeText(code) + '".';
  }

  function decodeVisual(code) {
    var out;
    try { out = decodeText(code); } catch (e) { return null; }
    var clean = String(code).trim();
    var bars = [];
    bars.push({ label: 'Base64 length: ' + clean.length + ' characters', amount: clean.length, width: 100 });
    var plainWidth = clean.length === 0 ? 0 : out.length / clean.length * 100;
    bars.push({ label: 'Plain text length: ' + out.length + ' characters', amount: out.length, width: plainWidth > 100 ? 100 : plainWidth });
    return { bars: bars, text: 'Decoded text: ' + out };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { decodeText: decodeText, decodeResultText: decodeResultText, decodeVisual: decodeVisual };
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
    var root = document.querySelector('[data-tool-shell="base64-decoder"]');
    if (!root) { return; }
    var input = root.querySelector('#bdc-input');
    var result = root.querySelector('#bdc-result');
    var error = root.querySelector('#bdc-error');
    var status = root.querySelector('#bdc-status');
    var visualEmpty = root.querySelector('#bdc-visual-empty');
    var visualContent = root.querySelector('#bdc-visual-content');
    var visualText = root.querySelector('#bdc-visual-text');
    var visualBars = root.querySelector('#bdc-visual-bars');
    if (!input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'bdc-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bdc-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Enter a Base64 code to decode first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = decodeResultText(input.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(decodeVisual(input.value));
    }

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bdc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bdc-clear').addEventListener('click', clearAll);
    root.querySelector('#bdc-example').addEventListener('click', function () {
      input.value = 'SGVsbG8=';
      calculateNow();
    });
    root.querySelector('#bdc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bdc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'base64-decoder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
