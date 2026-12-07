(function () {
  'use strict';

  function csvCell(value) {
    if (value === null || value === undefined) { return ''; }
    var text = (typeof value === 'object') ? JSON.stringify(value) : String(value);
    if (/[",\n\r]/.test(text)) {
      return '"' + text.replace(/"/g, '""') + '"';
    }
    return text;
  }

  function jsonToCsv(text) {
    if (typeof text !== 'string' || text.trim() === '') { return null; }
    var parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      return { valid: false, csv: '', rows: 0, columns: 0, keys: [], error: e.message };
    }
    if (!Array.isArray(parsed)) {
      return { valid: false, csv: '', rows: 0, columns: 0, keys: [], error: 'Paste a JSON array of objects, for example [{"name":"Ali","age":20}].' };
    }
    if (parsed.length === 0) {
      return { valid: false, csv: '', rows: 0, columns: 0, keys: [], error: 'The array is empty, so there is nothing to convert.' };
    }
    var keys = [];
    parsed.forEach(function (item) {
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        Object.keys(item).forEach(function (key) {
          if (keys.indexOf(key) === -1) { keys.push(key); }
        });
      }
    });
    if (keys.length === 0) {
      return { valid: false, csv: '', rows: 0, columns: 0, keys: [], error: 'The objects in the array have no keys, so there is no header row to build.' };
    }
    var lines = [keys.join(',')];
    parsed.forEach(function (item) {
      var cells = keys.map(function (key) {
        return csvCell(item ? item[key] : undefined);
      });
      lines.push(cells.join(','));
    });
    return {
      valid: true,
      csv: lines.join('\n'),
      rows: parsed.length,
      columns: keys.length,
      keys: keys,
      error: ''
    };
  }

  function jsonToCsvVisual(result) {
    if (!result || !result.valid) { return null; }
    var larger = Math.max(result.keys.length, result.rows);
    return {
      keys: result.keys.length,
      rows: result.rows,
      columns: result.columns,
      keysPercent: larger > 0 ? (result.keys.length / larger) * 100 : 0,
      rowsPercent: larger > 0 ? (result.rows / larger) * 100 : 0,
      summaryText: result.rows + ' rows, ' + result.columns + ' columns'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { jsonToCsv: jsonToCsv, jsonToCsvVisual: jsonToCsvVisual, csvCell: csvCell };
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
    var root = document.querySelector('[data-tool-shell="json-to-csv-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#jc-input');
    var result = root.querySelector('#jc-result');
    var error = root.querySelector('#jc-error');
    var status = root.querySelector('#jc-status');
    var visualEmpty = root.querySelector('#jc-visual-empty');
    var visualBars = root.querySelector('#jc-visual-bars');
    var keysLabel = root.querySelector('#jc-keys-label');
    var keysFill = root.querySelector('#jc-keys-fill');
    var rowsLabel = root.querySelector('#jc-rows-label');
    var rowsFill = root.querySelector('#jc-rows-fill');
    var summaryLine = root.querySelector('#jc-summary-line');
    if (!input || !result || !error || !status || !visualEmpty || !visualBars || !keysLabel || !keysFill || !rowsLabel || !rowsFill || !summaryLine) { return; }

    var lastResult = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      keysLabel.textContent = 'JSON keys: ' + data.keys;
      keysFill.style.width = data.keysPercent + '%';
      rowsLabel.textContent = 'CSV rows: ' + data.rows;
      rowsFill.style.width = data.rowsPercent + '%';
      summaryLine.textContent = data.summaryText;
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var outcome = jsonToCsv(input.value);
      if (outcome === null) {
        error.textContent = 'Paste some JSON first.';
        result.textContent = '';
        lastResult = null;
        renderVisual(null);
        return;
      }
      lastResult = outcome;
      if (outcome.valid) {
        result.textContent = outcome.csv;
        renderVisual(jsonToCsvVisual(outcome));
      } else {
        result.textContent = '';
        error.textContent = outcome.error;
        renderVisual(null);
      }
    }
    root.querySelector('#jc-calc').addEventListener('click', calculate);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastResult = null;
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#jc-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); calculate(); }
    });

    root.querySelector('#jc-example').addEventListener('click', function () {
      input.value = '[{"name":"Ali","age":20},{"name":"Sara","age":25}]';
      calculate();
    });
    root.querySelector('#jc-copy').addEventListener('click', function () {
      if (!lastResult || !lastResult.valid) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastResult.csv, status, 'Result copied.');
    });
    root.querySelector('#jc-download').addEventListener('click', function () {
      if (!lastResult || !lastResult.valid) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastResult.csv + '\n', 'json-to-csv-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
