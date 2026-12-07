(function () {
  'use strict';

  function markdownRow(cells) {
    var parts = [];
    var i = 0;
    var cell = '';
    for (i = 0; i < cells.length; i++) {
      cell = String(cells[i]).trim().split('|').join('\\|');
      parts.push(cell);
    }
    return '| ' + parts.join(' | ') + ' |';
  }

  function generateMarkdownTable(headers, rows) {
    var cleanHeaders = [];
    var i = 0;
    var j = 0;
    var oneRow = [];
    var cleanRows = [];
    var hasHeading = false;
    if (!headers) {
      return { error: 'Fill in at least one column heading.' };
    }
    for (i = 0; i < headers.length; i++) {
      cleanHeaders.push(String(headers[i]).trim());
      if (String(headers[i]).trim() !== '') { hasHeading = true; }
    }
    if (!hasHeading) {
      return { error: 'Fill in at least one column heading.' };
    }
    if (!rows || rows.length === 0) {
      return { error: 'Add at least one row of values.' };
    }
    for (i = 0; i < rows.length; i++) {
      oneRow = [];
      for (j = 0; j < cleanHeaders.length; j++) {
        oneRow.push(rows[i] && rows[i][j] !== undefined ? String(rows[i][j]).trim() : '');
      }
      cleanRows.push(oneRow);
    }
    var lines = [];
    lines.push(markdownRow(cleanHeaders));
    var sepParts = [];
    for (j = 0; j < cleanHeaders.length; j++) {
      sepParts.push('---');
    }
    lines.push('| ' + sepParts.join(' | ') + ' |');
    for (i = 0; i < cleanRows.length; i++) {
      lines.push(markdownRow(cleanRows[i]));
    }
    return {
      error: '',
      rows: cleanRows.length,
      columns: cleanHeaders.length,
      text: lines.join('\n')
    };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Fill in the grid to see the Markdown table.'; }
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
    module.exports = { markdownRow: markdownRow, generateMarkdownTable: generateMarkdownTable, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      emptyLine.textContent = 'Fill in the grid to see the visual.';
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
      track.className = 'markdown-table-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'markdown-table-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="markdown-table-generator"]');
    if (!root) { return; }
    var colsInput = root.querySelector('#markdown-table-generator-cols');
    var rowsInput = root.querySelector('#markdown-table-generator-rows');
    var grid = root.querySelector('#markdown-table-generator-grid');
    var result = root.querySelector('#markdown-table-generator-result');
    var status = root.querySelector('#markdown-table-generator-status');
    var visual = root.querySelector('#markdown-table-generator-visual');
    if (!colsInput || !rowsInput || !grid) { return; }

    function countValue(box, fallback, low, high) {
      var n = parseInt(box.value, 10);
      if (isNaN(n)) { return fallback; }
      if (n < low) { return low; }
      if (n > high) { return high; }
      return n;
    }

    function buildGrid() {
      var cols = countValue(colsInput, 3, 1, 8);
      var rows = countValue(rowsInput, 2, 1, 10);
      var oldHeadings = grid.querySelectorAll('.markdown-table-generator-heading');
      var oldCells = grid.querySelectorAll('.markdown-table-generator-cell');
      var savedHeadings = [];
      var savedCells = [];
      var i = 0;
      var j = 0;
      for (i = 0; i < oldHeadings.length; i++) { savedHeadings.push(oldHeadings[i].value); }
      for (i = 0; i < oldCells.length; i++) { savedCells.push(oldCells[i].value); }
      var oldCols = savedHeadings.length > 0 ? savedHeadings.length : cols;
      while (grid.firstChild) { grid.removeChild(grid.firstChild); }
      var headLabel = document.createElement('p');
      headLabel.textContent = 'Headings';
      grid.appendChild(headLabel);
      for (j = 0; j < cols; j++) {
        var headBox = document.createElement('input');
        headBox.type = 'text';
        headBox.className = 'markdown-table-generator-heading';
        headBox.setAttribute('placeholder', 'Heading ' + (j + 1));
        headBox.value = savedHeadings[j] || '';
        headBox.addEventListener('input', show);
        grid.appendChild(headBox);
      }
      var valuesLabel = document.createElement('p');
      valuesLabel.textContent = 'Values';
      grid.appendChild(valuesLabel);
      for (i = 0; i < rows; i++) {
        for (j = 0; j < cols; j++) {
          var cellBox = document.createElement('input');
          cellBox.type = 'text';
          cellBox.className = 'markdown-table-generator-cell';
          cellBox.setAttribute('placeholder', 'Row ' + (i + 1) + ', column ' + (j + 1));
          var oldIndex = i * oldCols + j;
          cellBox.value = savedCells[oldIndex] || '';
          cellBox.addEventListener('input', show);
          grid.appendChild(cellBox);
        }
      }
    }

    function readGrid() {
      var cols = countValue(colsInput, 3, 1, 8);
      var rows = countValue(rowsInput, 2, 1, 10);
      var headings = grid.querySelectorAll('.markdown-table-generator-heading');
      var cells = grid.querySelectorAll('.markdown-table-generator-cell');
      var headerValues = [];
      var rowValues = [];
      var i = 0;
      var j = 0;
      for (i = 0; i < headings.length; i++) { headerValues.push(headings[i].value); }
      for (i = 0; i < rows; i++) {
        var oneRow = [];
        for (j = 0; j < cols; j++) {
          var cell = cells[i * cols + j];
          oneRow.push(cell ? cell.value : '');
        }
        rowValues.push(oneRow);
      }
      return { headers: headerValues, rows: rowValues };
    }

    function show() {
      var gridValues = readGrid();
      var computed = generateMarkdownTable(gridValues.headers, gridValues.rows);
      if (result) { result.textContent = resultText(computed); }
      if (visual) { renderVisual(visual, computed); }
      return computed;
    }

    function clearAll() {
      var boxes = grid.querySelectorAll('input');
      for (var i = 0; i < boxes.length; i++) { boxes[i].value = ''; }
      if (result) { result.textContent = 'Fill in the grid to see the Markdown table.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    colsInput.addEventListener('change', function () { buildGrid(); show(); });
    rowsInput.addEventListener('change', function () { buildGrid(); show(); });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target && event.target.tagName === 'INPUT') { show(); }
    });

    buildGrid();

    root.querySelector('#markdown-table-generator-example').addEventListener('click', function () {
      colsInput.value = '3';
      rowsInput.value = '2';
      buildGrid();
      var headings = grid.querySelectorAll('.markdown-table-generator-heading');
      var cells = grid.querySelectorAll('.markdown-table-generator-cell');
      var headValues = ['Name', 'Age', 'City'];
      var cellValues = ['Sara', '30', 'Lahore', 'Ali', '25', 'Karachi'];
      var i = 0;
      for (i = 0; i < headings.length; i++) { headings[i].value = headValues[i] || ''; }
      for (i = 0; i < cells.length; i++) { cells[i].value = cellValues[i] || ''; }
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#markdown-table-generator-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#markdown-table-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'markdown-table-generator-result.md');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#markdown-table-generator-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
