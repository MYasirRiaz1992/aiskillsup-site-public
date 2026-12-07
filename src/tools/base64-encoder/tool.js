(function () {
  'use strict';

  function encodeText(text) {
    var clean = String(text);
    if (clean === '') { throw new Error('Enter some text to encode first.'); }
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(clean, 'utf8').toString('base64');
    }
    return btoa(unescape(encodeURIComponent(clean)));
  }

  function encodeResultText(text) {
    return '"' + text + '" encodes to Base64 as ' + encodeText(text) + '.';
  }

  function encodeVisual(text) {
    var out;
    try { out = encodeText(text); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Plain text length: ' + String(text).length + ' characters', amount: String(text).length, width: 100 });
    bars.push({ label: 'Base64 length: ' + out.length + ' characters', amount: out.length, width: String(text).length === 0 ? 0 : out.length / String(text).length * 100 > 100 ? 100 : out.length / String(text).length * 100 });
    return { bars: bars, text: 'Base64 output: ' + out };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { encodeText: encodeText, encodeResultText: encodeResultText, encodeVisual: encodeVisual };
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
    var root = document.querySelector('[data-tool-shell="base64-encoder"]');
    if (!root) { return; }
    var input = root.querySelector('#be-input');
    var result = root.querySelector('#be-result');
    var error = root.querySelector('#be-error');
    var status = root.querySelector('#be-status');
    var visualEmpty = root.querySelector('#be-visual-empty');
    var visualContent = root.querySelector('#be-visual-content');
    var visualText = root.querySelector('#be-visual-text');
    var visualBars = root.querySelector('#be-visual-bars');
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
        track.setAttribute('class', 'be-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'be-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (input.value === '') {
        error.textContent = 'Enter some text to encode first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = encodeResultText(input.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(encodeVisual(input.value));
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

    root.querySelector('#be-calculate').addEventListener('click', calculateNow);
    root.querySelector('#be-clear').addEventListener('click', clearAll);
    root.querySelector('#be-example').addEventListener('click', function () {
      input.value = 'Hello';
      calculateNow();
    });
    root.querySelector('#be-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#be-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'base64-encoder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
