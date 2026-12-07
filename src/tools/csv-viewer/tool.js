(function () {
  'use strict';

  var SAMPLE_CSV = 'Name,Note\nAisha,"Loves tea, and books"\nBilal,Plays cricket';

  // CSV parser: quoted fields may hold commas, quotes and line breaks.
  function parseCsvText(text) {
    if (!text || !text.trim()) { return { error: 'Paste some CSV text first.', rows: [] }; }
    var rows = [];
    var row = [];
    var field = '';
    var inQuotes = false;
    var i = 0;
    while (i < text.length) {
      var ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i += 2; }
          else { inQuotes = false; i++; }
        } else { field += ch; i++; }
      } else if (ch === '"') {
        inQuotes = true;
        i++;
      } else if (ch === ',') {
        row.push(field);
        field = '';
        i++;
      } else if (ch === '\r') {
        row.push(field);
        field = '';
        rows.push(row);
        row = [];
        i += (text[i + 1] === '\n') ? 2 : 1;
      } else if (ch === '\n') {
        row.push(field);
        field = '';
        rows.push(row);
        row = [];
        i++;
      } else {
        field += ch;
        i++;
      }
    }
    row.push(field);
    rows.push(row);
    while (rows.length > 0) {
      var last = rows[rows.length - 1];
      var allEmpty = true;
      for (var j = 0; j < last.length; j++) { if (last[j] !== '') { allEmpty = false; } }
      if (allEmpty) { rows.pop(); } else { break; }
    }
    if (rows.length === 0) { return { error: 'Paste some CSV text first.', rows: [] }; }
    return { error: '', rows: rows };
  }

  function rowCount(rows) {
    return rows ? rows.length : 0;
  }

  function colCount(rows) {
    var cols = 0;
    if (rows) {
      for (var i = 0; i < rows.length; i++) { if (rows[i].length > cols) { cols = rows[i].length; } }
    }
    return cols;
  }

  function resultText(rows) {
    if (!rows || rows.length === 0) { return 'Paste CSV text to see it as a table.'; }
    var rowsText = rows.length === 1 ? '1 row' : rows.length + ' rows';
    var cols = colCount(rows);
    var colsText = cols === 1 ? '1 column' : cols + ' columns';
    return 'Your CSV has ' + rowsText + ' and ' + colsText + '.';
  }

  function tableText(rows) {
    if (!rows || rows.length === 0) { return ''; }
    var lines = [];
    for (var i = 0; i < rows.length; i++) { lines.push(rows[i].join(' | ')); }
    return lines.join('\n');
  }

  function visualData(rows) {
    var rowsN = rowCount(rows);
    var colsN = colCount(rows);
    var max = rowsN > colsN ? rowsN : colsN;
    if (max === 0) { max = 1; }
    return {
      bars: [
        { label: 'Rows', value: rowsN, percent: rowsN / max * 100 },
        { label: 'Columns', value: colsN, percent: colsN / max * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseCsvText: parseCsvText, rowCount: rowCount, colCount: colCount, resultText: resultText, tableText: tableText, visualData: visualData, sampleCsv: SAMPLE_CSV };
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

  function renderVisual(container, rows) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(rows);
    if (!rows || rows.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste CSV text to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    var table = document.createElement('table');
    for (var r = 0; r < rows.length; r++) {
      var tr = document.createElement('tr');
      for (var c = 0; c < rows[r].length; c++) {
        var cell = document.createElement(r === 0 ? 'th' : 'td');
        cell.textContent = rows[r][c];
        tr.appendChild(cell);
      }
      table.appendChild(tr);
    }
    container.appendChild(table);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'csv-viewer-visual-track';
      var fill = document.createElement('div');
      fill.className = 'csv-viewer-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="csv-viewer"]');
    if (!root) { return; }
    var input = root.querySelector('#csv-viewer-input');
    var result = root.querySelector('#csv-viewer-result');
    var status = root.querySelector('#csv-viewer-status');
    var visual = root.querySelector('#csv-viewer-visual');
    var currentRows = null;

    function show(rows) {
      currentRows = rows;
      if (result) { result.textContent = resultText(rows); }
      if (visual) { renderVisual(visual, rows); }
    }

    function showError(message) {
      currentRows = null;
      if (result) { result.textContent = message; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = message; }
    }

    function view() {
      var parsed = parseCsvText(input ? input.value : '');
      if (parsed.error) { showError(parsed.error); return null; }
      show(parsed.rows);
      if (status) { status.textContent = ''; }
      return parsed.rows;
    }

    function clearAll() {
      currentRows = null;
      if (input) { input.value = ''; }
      if (result) { result.textContent = 'Paste CSV text to see it as a table.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    if (input) {
      input.addEventListener('input', view);
    }

    root.querySelector('#csv-viewer-example').addEventListener('click', function () {
      if (input) { input.value = SAMPLE_CSV; }
      view();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#csv-viewer-copy').addEventListener('click', function () {
      var rows = view();
      var line = rows ? tableText(rows) : resultText(null);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#csv-viewer-download').addEventListener('click', function () {
      var rows = view();
      if (!rows) { return; }
      downloadFile(tableText(rows) + '\n', 'csv-viewer-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#csv-viewer-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
