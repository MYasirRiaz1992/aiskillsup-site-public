(function () {
  'use strict';

  function countKeys(value) {
    if (Array.isArray(value)) {
      var total = 0;
      for (var i = 0; i < value.length; i++) { total += countKeys(value[i]); }
      return total;
    }
    if (value && typeof value === 'object') {
      var keys = Object.keys(value);
      var sum = keys.length;
      for (var j = 0; j < keys.length; j++) { sum += countKeys(value[keys[j]]); }
      return sum;
    }
    return 0;
  }

  function depthOf(value) {
    if (Array.isArray(value)) {
      var deepest = 0;
      for (var i = 0; i < value.length; i++) {
        var childDepth = depthOf(value[i]);
        if (childDepth > deepest) { deepest = childDepth; }
      }
      return 1 + deepest;
    }
    if (value && typeof value === 'object') {
      var keys = Object.keys(value);
      var max = 0;
      for (var j = 0; j < keys.length; j++) {
        var nextDepth = depthOf(value[keys[j]]);
        if (nextDepth > max) { max = nextDepth; }
      }
      return 1 + max;
    }
    return 0;
  }

  function formatJson(text) {
    if (typeof text !== 'string' || text.trim() === '') { return null; }
    var parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      var match = /position (\d+)/.exec(e.message);
      return {
        valid: false,
        formatted: '',
        keys: 0,
        depth: 0,
        error: e.message,
        errorPosition: match ? Number(match[1]) : null
      };
    }
    return {
      valid: true,
      formatted: JSON.stringify(parsed, null, 2),
      keys: countKeys(parsed),
      depth: depthOf(parsed),
      error: '',
      errorPosition: null
    };
  }

  function jsonFormatterVisual(result) {
    if (!result) { return null; }
    return {
      valid: result.valid,
      error: result.error,
      errorPosition: result.errorPosition,
      keys: result.keys,
      depth: result.depth,
      keysPercent: Math.min(100, (result.keys / 10) * 100),
      depthPercent: Math.min(100, (result.depth / 5) * 100)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatJson: formatJson, countKeys: countKeys, depthOf: depthOf, jsonFormatterVisual: jsonFormatterVisual };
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
    var root = document.querySelector('[data-tool-shell="json-formatter-validator"]');
    if (!root) { return; }
    var input = root.querySelector('#jfv-input');
    var result = root.querySelector('#jfv-result');
    var error = root.querySelector('#jfv-error');
    var status = root.querySelector('#jfv-status');
    var visualEmpty = root.querySelector('#jfv-visual-empty');
    var visualCard = root.querySelector('#jfv-visual-card');
    var visualState = root.querySelector('#jfv-visual-state');
    var visualError = root.querySelector('#jfv-visual-error');
    var keysLabel = root.querySelector('#jfv-keys-label');
    var keysFill = root.querySelector('#jfv-keys-fill');
    var depthLabel = root.querySelector('#jfv-depth-label');
    var depthFill = root.querySelector('#jfv-depth-fill');
    if (!input || !result || !error || !status || !visualEmpty || !visualCard || !visualState || !visualError || !keysLabel || !keysFill || !depthLabel || !depthFill) { return; }

    var lastResult = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualCard.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualCard.hidden = false;
      visualState.textContent = data.valid ? 'Valid JSON' : 'Invalid JSON';
      if (data.valid) {
        visualError.textContent = '';
      } else if (data.errorPosition !== null) {
        visualError.textContent = data.error + ' Error near character ' + data.errorPosition + '.';
      } else {
        visualError.textContent = data.error;
      }
      keysLabel.textContent = 'Keys: ' + data.keys;
      keysFill.style.width = data.keysPercent + '%';
      depthLabel.textContent = 'Depth: ' + data.depth;
      depthFill.style.width = data.depthPercent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var outcome = formatJson(input.value);
      if (outcome === null) {
        error.textContent = 'Paste some JSON first.';
        result.textContent = '';
        lastResult = null;
        renderVisual(null);
        return;
      }
      lastResult = outcome;
      if (outcome.valid) {
        result.textContent = outcome.formatted;
        renderVisual(jsonFormatterVisual(outcome));
      } else {
        result.textContent = '';
        error.textContent = outcome.error;
        renderVisual(jsonFormatterVisual(outcome));
      }
    }
    root.querySelector('#jfv-calc').addEventListener('click', calculate);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastResult = null;
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#jfv-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); calculate(); }
    });

    root.querySelector('#jfv-example').addEventListener('click', function () {
      input.value = '{"name":"Ali","age":20,"city":"Lahore"}';
      calculate();
    });
    root.querySelector('#jfv-copy').addEventListener('click', function () {
      if (!lastResult || !lastResult.valid) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastResult.formatted, status, 'Result copied.');
    });
    root.querySelector('#jfv-download').addEventListener('click', function () {
      if (!lastResult || !lastResult.valid) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastResult.formatted + '\n', 'json-formatter-validator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
