(function () {
  'use strict';

  function parseCsvLine(line) {
    var cells = [];
    var current = '';
    var inQuotes = false;
    var i;
    var ch;
    for (i = 0; i < line.length; i = i + 1) {
      ch = line[i];
      if (inQuotes) {
        if (ch === '"') {
          if (line[i + 1] === '"') { current += '"'; i = i + 1; }
          else { inQuotes = false; }
        } else { current += ch; }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        cells.push(current);
        current = '';
      } else {
        current += ch;
      }
    }
    cells.push(current);
    return cells;
  }

  function csvCell(cell) {
    if (cell.indexOf(',') !== -1 || cell.indexOf('"') !== -1 || cell.indexOf('\n') !== -1) {
      return '"' + cell.split('"').join('""') + '"';
    }
    return cell;
  }

  function sortCsv(text, columnIndex, direction, sortType, hasHeader) {
    if (typeof text !== 'string' || text.trim() === '') { throw new Error('Paste some CSV text first.'); }
    if (typeof columnIndex !== 'number' || isNaN(columnIndex) || columnIndex < 0) { throw new Error('Enter a column number of 1 or more.'); }
    var dir = direction === 'desc' ? 'desc' : 'asc';
    var type = sortType === 'text' || sortType === 'number' ? sortType : 'auto';
    var lines = text.split(/\r\n|\r|\n/).filter(function (line) { return line.trim() !== ''; });
    if (lines.length === 0) { throw new Error('Paste some CSV text first.'); }
    var rows = lines.map(function (line) { return parseCsvLine(line); });
    var header = null;
    var body = rows;
    if (hasHeader) {
      header = rows[0];
      body = rows.slice(1);
      if (body.length === 0) { throw new Error('Add at least one row under the header.'); }
    }
    var maxCols = 0;
    rows.forEach(function (row) { if (row.length > maxCols) { maxCols = row.length; } });
    if (columnIndex >= maxCols) { throw new Error('That column number is larger than the widest row. Use a smaller number.'); }
    function compare(a, b) {
      var x = a[columnIndex] === undefined ? '' : a[columnIndex];
      var y = b[columnIndex] === undefined ? '' : b[columnIndex];
      var xn = Number(x);
      var yn = Number(y);
      var bothNum = x !== '' && y !== '' && !isNaN(xn) && !isNaN(yn);
      var out;
      if (type === 'number') {
        out = bothNum ? xn - yn : (x < y ? -1 : (x > y ? 1 : 0));
      } else if (type === 'text') {
        out = x < y ? -1 : (x > y ? 1 : 0);
      } else {
        out = bothNum ? xn - yn : (x < y ? -1 : (x > y ? 1 : 0));
      }
      return dir === 'desc' ? -out : out;
    }
    var sorted = body.slice().sort(compare);
    var outRows = header ? [header].concat(sorted) : sorted;
    return outRows.map(function (row) { return row.map(csvCell).join(','); }).join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sortCsv: sortCsv, parseCsvLine: parseCsvLine };
  }

  if (typeof document === 'undefined') { return; }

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
    var root = document.querySelector('[data-tool-shell="csv-sorter"]');
    if (!root) { return; }
    var input = root.querySelector('#cs-input');
    var columnInput = root.querySelector('#cs-column');
    var directionInput = root.querySelector('#cs-direction');
    var sortTypeInput = root.querySelector('#cs-sort-type');
    var headerInput = root.querySelector('#cs-header');
    var result = root.querySelector('#cs-result');
    var error = root.querySelector('#cs-error');
    var status = root.querySelector('#cs-status');
    if (!input || !columnInput || !directionInput || !sortTypeInput || !headerInput || !result || !error || !status) { return; }

    function sortNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        result.textContent = sortCsv(input.value, Number(columnInput.value) - 1, directionInput.value, sortTypeInput.value, headerInput.checked);
      } catch (e) {
        result.textContent = '';
        error.textContent = e.message;
      }
    }

    function clearAll() {
      input.value = '';
      columnInput.value = '1';
      directionInput.value = 'asc';
      sortTypeInput.value = 'auto';
      headerInput.checked = true;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cs-sort').addEventListener('click', sortNow);
    root.querySelector('#cs-clear').addEventListener('click', clearAll);
    root.querySelector('#cs-example').addEventListener('click', function () {
      input.value = 'name,age\nSara,28\nAli,30';
      columnInput.value = '1';
      directionInput.value = 'asc';
      sortTypeInput.value = 'auto';
      headerInput.checked = true;
      sortNow();
    });
    root.querySelector('#cs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'csv-sorter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
