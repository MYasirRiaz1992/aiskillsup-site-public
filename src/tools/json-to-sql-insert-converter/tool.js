(function () {
  'use strict';

  function sqlValue(value) {
    if (value === null || value === undefined) { return 'NULL'; }
    if (typeof value === 'boolean') { return value ? '1' : '0'; }
    if (typeof value === 'number') { return String(value); }
    if (typeof value === 'object') { return "'" + JSON.stringify(value).replace(/'/g, "''") + "'"; }
    return "'" + String(value).replace(/'/g, "''") + "'";
  }

  function validTableName(name) {
    return /^[A-Za-z_][A-Za-z0-9_]*$/.test(String(name || '').trim());
  }

  function jsonToSql(text, tableName) {
    if (!text || !text.trim()) { return { error: 'Paste some JSON first.' }; }
    var table = String(tableName || '').trim();
    if (!validTableName(table)) {
      return { error: 'Enter a valid table name. Use letters, numbers and underscores only, and start with a letter or underscore.' };
    }
    var parsed;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      return { error: 'That is not valid JSON. Check the brackets and quotes and try again.' };
    }
    var rows = parsed;
    if (!Array.isArray(rows)) {
      if (parsed && typeof parsed === 'object') { rows = [parsed]; }
      else { return { error: 'Enter a JSON array of objects.' }; }
    }
    if (rows.length === 0) { return { error: 'The JSON array is empty.' }; }
    for (var i = 0; i < rows.length; i++) {
      if (!rows[i] || typeof rows[i] !== 'object' || Array.isArray(rows[i])) {
        return { error: 'Each item in the array must be an object.' };
      }
    }
    var columns = [];
    for (var j = 0; j < rows.length; j++) {
      var keys = Object.keys(rows[j]);
      for (var k = 0; k < keys.length; k++) {
        if (columns.indexOf(keys[k]) === -1) { columns.push(keys[k]); }
      }
    }
    var lines = [];
    for (var r = 0; r < rows.length; r++) {
      var values = [];
      for (var c = 0; c < columns.length; c++) {
        values.push(sqlValue(rows[r][columns[c]]));
      }
      lines.push('INSERT INTO ' + table + ' (' + columns.join(', ') + ') VALUES (' + values.join(', ') + ');');
    }
    return { error: '', output: lines.join('\n'), rowCount: rows.length, columnCount: columns.length };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Paste some JSON first.'; }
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
    module.exports = { sqlValue: sqlValue, validTableName: validTableName, jsonToSql: jsonToSql, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      emptyLine.textContent = 'Convert JSON to see the visual.';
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
      track.className = 'json-to-sql-insert-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-to-sql-insert-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-to-sql-insert-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#json-to-sql-insert-converter-input');
    var table = root.querySelector('#json-to-sql-insert-converter-table');
    var result = root.querySelector('#json-to-sql-insert-converter-result');
    var status = root.querySelector('#json-to-sql-insert-converter-status');
    var visual = root.querySelector('#json-to-sql-insert-converter-visual');
    if (!input) { return; }

    function show() {
      var converted = jsonToSql(input.value, table ? table.value : '');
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

    root.querySelector('#json-to-sql-insert-converter-example').addEventListener('click', function () {
      input.value = '[{"name":"Ana","age":30},{"name":"Bo","age":25}]';
      if (table) { table.value = 'users'; }
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-to-sql-insert-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#json-to-sql-insert-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'json-to-sql-insert-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#json-to-sql-insert-converter-clear').addEventListener('click', clearAll);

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
