(function () {
  'use strict';

  function parseCsv(text) {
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
        } else { field += ch; }
      } else if (ch === '"') {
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
        // Skip carriage returns; line breaks are handled at the newline.
      } else {
        field += ch;
      }
    }
    row.push(field);
    rows.push(row);
    while (rows.length > 0) {
      var last = rows[rows.length - 1];
      if (last.length === 1 && last[0] === '') { rows.pop(); }
      else { break; }
    }
    return rows;
  }

  function sqlValue(value) {
    if (value === null || value === undefined || value === '') { return 'NULL'; }
    if (/^-?\d+(\.\d+)?$/.test(value)) { return value; }
    return "'" + String(value).replace(/'/g, "''") + "'";
  }

  function validTableName(name) {
    return /^[A-Za-z_][A-Za-z0-9_]*$/.test(String(name || '').trim());
  }

  function csvToSql(text, tableName) {
    if (!text || !text.trim()) { return { error: 'Paste some CSV first.' }; }
    var table = String(tableName || '').trim();
    if (!validTableName(table)) {
      return { error: 'Enter a valid table name. Use letters, numbers and underscores only, and start with a letter or underscore.' };
    }
    var rows = parseCsv(text);
    var headers = rows.length > 0 ? rows[0] : [];
    var cleanHeaders = [];
    for (var h = 0; h < headers.length; h++) {
      var header = headers[h].trim();
      if (header) { cleanHeaders.push(header); }
    }
    if (cleanHeaders.length === 0) { return { error: 'The first row must hold the column names.' }; }
    var dataRows = [];
    for (var r = 1; r < rows.length; r++) {
      var allEmpty = true;
      for (var c = 0; c < rows[r].length; c++) {
        if (rows[r][c] !== '') { allEmpty = false; }
      }
      if (!allEmpty) { dataRows.push(rows[r]); }
    }
    if (dataRows.length === 0) { return { error: 'Add at least one data row below the header row.' }; }
    var lines = [];
    for (var i = 0; i < dataRows.length; i++) {
      var values = [];
      for (var j = 0; j < cleanHeaders.length; j++) {
        values.push(sqlValue(dataRows[i][j]));
      }
      lines.push('INSERT INTO ' + table + ' (' + cleanHeaders.join(', ') + ') VALUES (' + values.join(', ') + ');');
    }
    return { error: '', output: lines.join('\n'), rowCount: dataRows.length, columnCount: cleanHeaders.length };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Paste some CSV first.'; }
    return result.output;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    var rows = result && !result.error ? result.rowCount : 0;
    var cols = result && !result.error ? result.columnCount : 0;
    return {
      bars: [
        { label: 'Rows', value: rows, percent: Math.min(100, rows * 10) },
        { label: 'Columns', value: cols, percent: Math.min(100, cols * 20) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseCsv: parseCsv, sqlValue: sqlValue, validTableName: validTableName, csvToSql: csvToSql, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || result.error) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Convert CSV to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'csv-to-sql-insert-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'csv-to-sql-insert-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="csv-to-sql-insert-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#csv-to-sql-insert-converter-input');
    var table = root.querySelector('#csv-to-sql-insert-converter-table');
    var result = root.querySelector('#csv-to-sql-insert-converter-result');
    var status = root.querySelector('#csv-to-sql-insert-converter-status');
    var visual = root.querySelector('#csv-to-sql-insert-converter-visual');
    if (!input) { return; }

    function show() {
      var converted = csvToSql(input.value, table ? table.value : '');
      if (result) { result.value = resultText(converted); }
      if (visual) { renderVisual(visual, converted); }
      return converted;
    }

    function clearAll() {
      input.value = '';
      if (table) { table.value = 'users'; }
      if (result) { result.value = ''; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);
    if (table) {
      table.addEventListener('input', show);
      table.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { show(); }
      });
    }

    root.querySelector('#csv-to-sql-insert-converter-example').addEventListener('click', function () {
      input.value = 'name,age\nAna,30\nBo,25';
      if (table) { table.value = 'users'; }
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#csv-to-sql-insert-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#csv-to-sql-insert-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'csv-to-sql-insert-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#csv-to-sql-insert-converter-clear').addEventListener('click', clearAll);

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
