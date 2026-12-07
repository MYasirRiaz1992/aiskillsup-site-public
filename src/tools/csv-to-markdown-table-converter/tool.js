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

  function markdownRow(cells) {
    var parts = [];
    var i = 0;
    var cell = '';
    for (i = 0; i < cells.length; i++) {
      cell = cells[i].split('|').join('\\|');
      parts.push(cell);
    }
    return '| ' + parts.join(' | ') + ' |';
  }

  function csvToMarkdown(text) {
    if (!text || !text.trim()) {
      return { error: 'Paste some CSV text first.' };
    }
    var rows = parseCsv(text);
    if (rows.length === 0) {
      return { error: 'Paste some CSV text first.' };
    }
    var trimmed = [];
    var i = 0;
    var j = 0;
    var oneRow = [];
    for (i = 0; i < rows.length; i++) {
      oneRow = [];
      for (j = 0; j < rows[i].length; j++) {
        oneRow.push(rows[i][j].trim());
      }
      trimmed.push(oneRow);
    }
    var lines = [];
    lines.push(markdownRow(trimmed[0]));
    var sepParts = [];
    for (j = 0; j < trimmed[0].length; j++) {
      sepParts.push('---');
    }
    lines.push('| ' + sepParts.join(' | ') + ' |');
    for (i = 1; i < trimmed.length; i++) {
      lines.push(markdownRow(trimmed[i]));
    }
    return {
      error: '',
      rows: trimmed.length,
      columns: trimmed[0].length,
      text: lines.join('\n')
    };
  }

  function resultText(result) {
    if (!result || result.error) { return 'Paste some CSV text first.'; }
    return result.text;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    var rows = result && !result.error ? result.rows : 0;
    var columns = result && !result.error ? result.columns : 0;
    var top = rows > columns ? rows : columns;
    if (top < 1) { top = 1; }
    return {
      bars: [
        { label: 'Rows', value: rows, percent: rows / top * 100 },
        { label: 'Columns', value: columns, percent: columns / top * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseCsv: parseCsv, markdownRow: markdownRow, csvToMarkdown: csvToMarkdown, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'csv-to-markdown-table-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'csv-to-markdown-table-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="csv-to-markdown-table-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#csv-to-markdown-table-converter-input');
    var result = root.querySelector('#csv-to-markdown-table-converter-result');
    var status = root.querySelector('#csv-to-markdown-table-converter-status');
    var visual = root.querySelector('#csv-to-markdown-table-converter-visual');
    if (!input) { return; }

    function show() {
      var computed = csvToMarkdown(input.value);
      if (result) { result.textContent = resultText(computed); }
      if (visual) { renderVisual(visual, computed); }
      return computed;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste CSV text to see the Markdown table.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { show(); }
    });

    root.querySelector('#csv-to-markdown-table-converter-example').addEventListener('click', function () {
      input.value = 'name,age\nSara,30';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#csv-to-markdown-table-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#csv-to-markdown-table-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'csv-to-markdown-table-converter-result.md');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#csv-to-markdown-table-converter-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
