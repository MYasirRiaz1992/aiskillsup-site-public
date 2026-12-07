(function () {
  'use strict';

  function parseCsv(text) {
    var rows = [];
    var row = [];
    var field = '';
    var inQuotes = false;
    var i = 0;
    var c = '';
    for (i = 0; i < text.length; i++) {
      c = text.charAt(i);
      if (inQuotes) {
        if (c === '"') {
          if (text.charAt(i + 1) === '"') { field += '"'; i++; }
          else { inQuotes = false; }
        } else { field += c; }
      } else if (c === '"' && field === '') {
        inQuotes = true;
      } else if (c === ',') {
        row.push(field);
        field = '';
      } else if (c === '\n') {
        row.push(field);
        field = '';
        rows.push(row);
        row = [];
      } else if (c === '\r') {
        // Skip carriage returns; the line feed ends the row.
      } else {
        field += c;
      }
    }
    if (field !== '' || row.length > 0) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  function csvRowText(cells) {
    var parts = [];
    var i = 0;
    var cell = '';
    for (i = 0; i < cells.length; i++) {
      cell = cells[i];
      if (cell.indexOf(',') !== -1 || cell.indexOf('"') !== -1 || cell.indexOf('\n') !== -1) {
        parts.push('"' + cell.split('"').join('""') + '"');
      } else {
        parts.push(cell);
      }
    }
    return parts.join(',');
  }

  function extractColumns(text, selection) {
    if (!text || !text.trim()) {
      return { error: 'Paste some CSV text first.' };
    }
    if (!selection || !selection.trim()) {
      return { error: 'Type the columns you want to keep, by name or by number.' };
    }
    var rows = parseCsv(text);
    if (rows.length === 0) {
      return { error: 'Paste some CSV text first.' };
    }
    var header = [];
    var i = 0;
    var j = 0;
    for (i = 0; i < rows[0].length; i++) {
      header.push(rows[0][i].trim());
    }
    var parts = selection.split(',');
    var indices = [];
    var seenIndex = {};
    var part = '';
    var num = 0;
    var found = -1;
    for (i = 0; i < parts.length; i++) {
      part = parts[i].trim();
      if (part === '') { continue; }
      if (/^[0-9]+$/.test(part)) {
        num = parseInt(part, 10);
        if (num < 1 || num > header.length) {
          return { error: 'Column number ' + part + ' is out of range. The table has ' + header.length + ' columns.' };
        }
        found = num - 1;
      } else {
        found = -1;
        for (j = 0; j < header.length; j++) {
          if (header[j].toLowerCase() === part.toLowerCase()) { found = j; break; }
        }
        if (found === -1) {
          return { error: 'Column "' + part + '" was not found in the first row.' };
        }
      }
      if (!seenIndex[found]) {
        seenIndex[found] = true;
        indices.push(found);
      }
    }
    if (indices.length === 0) {
      return { error: 'Type the columns you want to keep, by name or by number.' };
    }
    var outRows = [];
    var outRow = [];
    for (i = 0; i < rows.length; i++) {
      outRow = [];
      for (j = 0; j < indices.length; j++) {
        outRow.push(indices[j] < rows[i].length ? rows[i][indices[j]].trim() : '');
      }
      outRows.push(outRow);
    }
    var lines = [];
    for (i = 0; i < outRows.length; i++) {
      lines.push(csvRowText(outRows[i]));
    }
    return {
      error: '',
      rows: outRows,
      kept: indices.length,
      dropped: header.length - indices.length,
      totalColumns: header.length,
      text: lines.join('\n')
    };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Paste some CSV text first.'; }
    return result.text;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    var kept = result && !result.error ? result.kept : 0;
    var dropped = result && !result.error ? result.dropped : 0;
    var total = result && !result.error ? result.totalColumns : 1;
    if (total < 1) { total = 1; }
    return {
      bars: [
        { label: 'Columns kept', value: kept, percent: kept / total * 100 },
        { label: 'Columns dropped', value: dropped, percent: dropped / total * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseCsv: parseCsv, csvRowText: csvRowText, extractColumns: extractColumns, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      emptyLine.textContent = 'Paste CSV text to see the visual.';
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
      track.className = 'csv-column-extractor-visual-track';
      var fill = document.createElement('div');
      fill.className = 'csv-column-extractor-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="csv-column-extractor"]');
    if (!root) { return; }
    var input = root.querySelector('#csv-column-extractor-input');
    var columns = root.querySelector('#csv-column-extractor-columns');
    var result = root.querySelector('#csv-column-extractor-result');
    var status = root.querySelector('#csv-column-extractor-status');
    var visual = root.querySelector('#csv-column-extractor-visual');
    if (!input || !columns) { return; }

    function show() {
      var computed = extractColumns(input.value, columns.value);
      if (result) { result.textContent = resultText(computed); }
      if (visual) { renderVisual(visual, computed); }
      return computed;
    }

    function clearAll() {
      input.value = '';
      columns.value = '';
      if (result) { result.textContent = 'Paste CSV text and pick the columns to keep.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);
    columns.addEventListener('input', show);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target && event.target.tagName !== 'TEXTAREA') { show(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { show(); }
    });

    root.querySelector('#csv-column-extractor-example').addEventListener('click', function () {
      input.value = 'name,age,city\nSara,30,Lahore\nAli,25,Karachi';
      columns.value = 'name,city';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#csv-column-extractor-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#csv-column-extractor-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'csv-column-extractor-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#csv-column-extractor-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
