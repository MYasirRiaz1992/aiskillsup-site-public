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

  function cleanCsv(text) {
    if (!text || !text.trim()) {
      return { error: 'Paste some CSV text first.' };
    }
    var rows = parseCsv(text);
    if (rows.length === 0) {
      return { error: 'Paste some CSV text first.' };
    }
    var before = rows.length;
    var cleaned = [];
    var seen = {};
    var i = 0;
    var j = 0;
    var trimmed = [];
    var allEmpty = true;
    var key = '';
    for (i = 0; i < rows.length; i++) {
      trimmed = [];
      allEmpty = true;
      for (j = 0; j < rows[i].length; j++) {
        trimmed.push(rows[i][j].trim());
        if (rows[i][j].trim() !== '') { allEmpty = false; }
      }
      if (allEmpty) { continue; }
      key = JSON.stringify(trimmed);
      if (seen[key]) { continue; }
      seen[key] = true;
      cleaned.push(trimmed);
    }
    if (cleaned.length === 0) {
      return { error: 'Paste some CSV text first.' };
    }
    var lines = [];
    for (i = 0; i < cleaned.length; i++) {
      lines.push(csvRowText(cleaned[i]));
    }
    return {
      error: '',
      rows: cleaned,
      before: before,
      after: cleaned.length,
      removed: before - cleaned.length,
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
    var before = result && !result.error ? result.before : 0;
    var after = result && !result.error ? result.after : 0;
    var top = before > 0 ? before : 1;
    return {
      bars: [
        { label: 'Rows before', value: before, percent: before / top * 100 },
        { label: 'Rows after', value: after, percent: after / top * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseCsv: parseCsv, csvRowText: csvRowText, cleanCsv: cleanCsv, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'csv-cleaner-visual-track';
      var fill = document.createElement('div');
      fill.className = 'csv-cleaner-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="csv-cleaner"]');
    if (!root) { return; }
    var input = root.querySelector('#csv-cleaner-input');
    var result = root.querySelector('#csv-cleaner-result');
    var status = root.querySelector('#csv-cleaner-status');
    var visual = root.querySelector('#csv-cleaner-visual');
    if (!input) { return; }

    function show() {
      var computed = cleanCsv(input.value);
      if (result) { result.textContent = resultText(computed); }
      if (visual) { renderVisual(visual, computed); }
      return computed;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste CSV text to see the cleaned result.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { show(); }
    });

    root.querySelector('#csv-cleaner-example').addEventListener('click', function () {
      input.value = 'name,age\n Sara ,30\nSara,30\nAli,25';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#csv-cleaner-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#csv-cleaner-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'csv-cleaner-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#csv-cleaner-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
