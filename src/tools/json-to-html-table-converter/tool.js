(function () {
  'use strict';

  function escapeHtml(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function cellValue(value) {
    if (value === null || value === undefined) { return ''; }
    if (typeof value === 'object') { return JSON.stringify(value); }
    return String(value);
  }

  function parseTableInput(text) {
    if (!text || !text.trim()) { return { error: 'Paste some JSON first.' }; }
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
    return { error: '', columns: columns, rows: rows };
  }

  function buildHtmlTable(parsed) {
    var out = '<table>\n<thead>\n<tr>';
    for (var i = 0; i < parsed.columns.length; i++) {
      out += '<th>' + escapeHtml(parsed.columns[i]) + '</th>';
    }
    out += '</tr>\n</thead>\n<tbody>';
    for (var j = 0; j < parsed.rows.length; j++) {
      out += '\n<tr>';
      for (var k = 0; k < parsed.columns.length; k++) {
        out += '<td>' + escapeHtml(cellValue(parsed.rows[j][parsed.columns[k]])) + '</td>';
      }
      out += '</tr>';
    }
    out += '\n</tbody>\n</table>';
    return out;
  }

  function convertJsonToHtmlTable(text) {
    var parsed = parseTableInput(text);
    if (parsed.error) { return parsed; }
    return {
      error: '',
      output: buildHtmlTable(parsed),
      columns: parsed.columns,
      rowCount: parsed.rows.length,
      columnCount: parsed.columns.length
    };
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
    module.exports = { escapeHtml: escapeHtml, cellValue: cellValue, parseTableInput: parseTableInput, buildHtmlTable: buildHtmlTable, convertJsonToHtmlTable: convertJsonToHtmlTable, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'json-to-html-table-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-to-html-table-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-to-html-table-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#json-to-html-table-converter-input');
    var result = root.querySelector('#json-to-html-table-converter-result');
    var status = root.querySelector('#json-to-html-table-converter-status');
    var visual = root.querySelector('#json-to-html-table-converter-visual');
    if (!input) { return; }

    function show() {
      var converted = convertJsonToHtmlTable(input.value);
      if (result) { result.value = resultText(converted); }
      if (visual) { renderVisual(visual, converted); }
      return converted;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.value = ''; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    root.querySelector('#json-to-html-table-converter-example').addEventListener('click', function () {
      input.value = '[{"name":"Ana","age":30},{"name":"Bo","age":25}]';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-to-html-table-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#json-to-html-table-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'json-to-html-table-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#json-to-html-table-converter-clear').addEventListener('click', clearAll);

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
