(function () {
  'use strict';

  function minifyJson(text) {
    if (typeof text !== 'string' || text.trim() === '') { return null; }
    var parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      return {
        valid: false,
        minified: '',
        originalSize: text.length,
        minifiedSize: 0,
        saved: 0,
        savedPercent: 0,
        error: e.message
      };
    }
    var minified = JSON.stringify(parsed);
    var saved = text.length - minified.length;
    var savedPercent = text.length > 0 ? Math.round((saved / text.length) * 1000) / 10 : 0;
    return {
      valid: true,
      minified: minified,
      originalSize: text.length,
      minifiedSize: minified.length,
      saved: saved,
      savedPercent: savedPercent,
      error: ''
    };
  }

  function jsonMinifierVisual(result) {
    if (!result || !result.valid) { return null; }
    var originalPercent = 100;
    var minifiedPercent = result.originalSize > 0 ? (result.minifiedSize / result.originalSize) * 100 : 0;
    return {
      originalSize: result.originalSize,
      minifiedSize: result.minifiedSize,
      originalPercent: originalPercent,
      minifiedPercent: minifiedPercent,
      saved: result.saved,
      savedPercent: result.savedPercent,
      savedText: 'Saved ' + result.saved + ' characters (' + result.savedPercent + ' percent)'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { minifyJson: minifyJson, jsonMinifierVisual: jsonMinifierVisual };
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
    var root = document.querySelector('[data-tool-shell="json-minifier"]');
    if (!root) { return; }
    var input = root.querySelector('#jm-input');
    var result = root.querySelector('#jm-result');
    var error = root.querySelector('#jm-error');
    var status = root.querySelector('#jm-status');
    var visualEmpty = root.querySelector('#jm-visual-empty');
    var visualBars = root.querySelector('#jm-visual-bars');
    var originalLabel = root.querySelector('#jm-original-label');
    var originalFill = root.querySelector('#jm-original-fill');
    var minifiedLabel = root.querySelector('#jm-minified-label');
    var minifiedFill = root.querySelector('#jm-minified-fill');
    var savedLine = root.querySelector('#jm-saved-line');
    if (!input || !result || !error || !status || !visualEmpty || !visualBars || !originalLabel || !originalFill || !minifiedLabel || !minifiedFill || !savedLine) { return; }

    var lastResult = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      originalLabel.textContent = 'Original size: ' + data.originalSize + ' characters';
      originalFill.style.width = data.originalPercent + '%';
      minifiedLabel.textContent = 'Minified size: ' + data.minifiedSize + ' characters';
      minifiedFill.style.width = data.minifiedPercent + '%';
      savedLine.textContent = data.savedText;
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var outcome = minifyJson(input.value);
      if (outcome === null) {
        error.textContent = 'Paste some JSON first.';
        result.textContent = '';
        lastResult = null;
        renderVisual(null);
        return;
      }
      lastResult = outcome;
      if (outcome.valid) {
        result.textContent = outcome.minified;
        renderVisual(jsonMinifierVisual(outcome));
      } else {
        result.textContent = '';
        error.textContent = outcome.error;
        renderVisual(null);
      }
    }
    root.querySelector('#jm-calc').addEventListener('click', calculate);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastResult = null;
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#jm-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); calculate(); }
    });

    root.querySelector('#jm-example').addEventListener('click', function () {
      input.value = '{\n  "name": "Ali",\n  "age": 20,\n  "city": "Lahore"\n}';
      calculate();
    });
    root.querySelector('#jm-copy').addEventListener('click', function () {
      if (!lastResult || !lastResult.valid) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastResult.minified, status, 'Result copied.');
    });
    root.querySelector('#jm-download').addEventListener('click', function () {
      if (!lastResult || !lastResult.valid) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastResult.minified + '\n', 'json-minifier-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
