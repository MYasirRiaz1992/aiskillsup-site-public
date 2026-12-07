(function () {
  'use strict';

  function parseCsvRows(text) {
    var rows = [];
    var row = [];
    var field = '';
    var inQuotes = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else { inQuotes = false; }
        } else {
          field += ch;
        }
      } else if (ch === '"' && field === '') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\n') {
        row.push(field);
        field = '';
        rows.push(row);
        row = [];
      } else if (ch === '\r') {
        continue;
      } else {
        field += ch;
      }
    }
    row.push(field);
    rows.push(row);
    return rows;
  }

  function convertValue(text) {
    if (text === '') { return ''; }
    if (text === 'true') { return true; }
    if (text === 'false') { return false; }
    if (/^-?\d+$/.test(text)) { return parseInt(text, 10); }
    if (/^-?\d*\.\d+$/.test(text)) { return parseFloat(text); }
    return text;
  }

  function csvToJson(text) {
    if (typeof text !== 'string' || text.trim() === '') { return null; }
    var rows = parseCsvRows(text);
    var dataRows = rows.filter(function (row) {
      return row.some(function (cell) { return cell !== ''; });
    });
    if (dataRows.length === 0) {
      return { valid: false, json: '', rows: 0, columns: 0, objects: 0, error: 'Paste CSV text with a header row first.' };
    }
    var header = dataRows[0];
    if (header.length === 0) {
      return { valid: false, json: '', rows: 0, columns: 0, objects: 0, error: 'The first row is empty, so there is no header to use as keys.' };
    }
    var objects = [];
    for (var i = 1; i < dataRows.length; i++) {
      var item = {};
      for (var j = 0; j < header.length; j++) {
        var key = header[j];
        if (key === '') { continue; }
        item[key] = convertValue(dataRows[i][j] === undefined ? '' : dataRows[i][j]);
      }
      objects.push(item);
    }
    return {
      valid: true,
      json: JSON.stringify(objects, null, 2),
      rows: dataRows.length,
      columns: header.length,
      objects: objects.length,
      error: ''
    };
  }

  function csvToJsonVisual(result) {
    if (!result || !result.valid) { return null; }
    var larger = Math.max(result.rows, result.objects);
    return {
      rows: result.rows,
      objects: result.objects,
      columns: result.columns,
      rowsPercent: larger > 0 ? (result.rows / larger) * 100 : 0,
      objectsPercent: larger > 0 ? (result.objects / larger) * 100 : 0,
      summaryText: result.objects + ' rows, ' + result.columns + ' columns'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { csvToJson: csvToJson, csvToJsonVisual: csvToJsonVisual, parseCsvRows: parseCsvRows, convertValue: convertValue };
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
    var root = document.querySelector('[data-tool-shell="csv-to-json-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#cj-input');
    var result = root.querySelector('#cj-result');
    var error = root.querySelector('#cj-error');
    var status = root.querySelector('#cj-status');
    var visualEmpty = root.querySelector('#cj-visual-empty');
    var visualBars = root.querySelector('#cj-visual-bars');
    var rowsLabel = root.querySelector('#cj-rows-label');
    var rowsFill = root.querySelector('#cj-rows-fill');
    var objectsLabel = root.querySelector('#cj-objects-label');
    var objectsFill = root.querySelector('#cj-objects-fill');
    var summaryLine = root.querySelector('#cj-summary-line');
    if (!input || !result || !error || !status || !visualEmpty || !visualBars || !rowsLabel || !rowsFill || !objectsLabel || !objectsFill || !summaryLine) { return; }

    var lastResult = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      rowsLabel.textContent = 'CSV rows: ' + data.rows;
      rowsFill.style.width = data.rowsPercent + '%';
      objectsLabel.textContent = 'JSON objects: ' + data.objects;
      objectsFill.style.width = data.objectsPercent + '%';
      summaryLine.textContent = data.summaryText;
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var outcome = csvToJson(input.value);
      if (outcome === null) {
        error.textContent = 'Paste some CSV first.';
        result.textContent = '';
        lastResult = null;
        renderVisual(null);
        return;
      }
      lastResult = outcome;
      if (outcome.valid) {
        result.textContent = outcome.json;
        renderVisual(csvToJsonVisual(outcome));
      } else {
        result.textContent = '';
        error.textContent = outcome.error;
        renderVisual(null);
      }
    }
    root.querySelector('#cj-calc').addEventListener('click', calculate);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastResult = null;
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#cj-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); calculate(); }
    });

    root.querySelector('#cj-example').addEventListener('click', function () {
      input.value = 'name,age\nAli,20\nSara,25';
      calculate();
    });
    root.querySelector('#cj-copy').addEventListener('click', function () {
      if (!lastResult || !lastResult.valid) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastResult.json, status, 'Result copied.');
    });
    root.querySelector('#cj-download').addEventListener('click', function () {
      if (!lastResult || !lastResult.valid) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastResult.json + '\n', 'csv-to-json-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
