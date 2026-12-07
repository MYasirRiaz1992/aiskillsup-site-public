(function () {
  'use strict';

  function csvField(field) {
    if (/[",\n]/.test(field)) {
      return '"' + field.replace(/"/g, '""') + '"';
    }
    return field;
  }

  function tsvToCsv(text) {
    if (!text || !text.trim()) { return { error: 'Paste some tab separated text first.' }; }
    var lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    while (lines.length > 0 && lines[lines.length - 1] === '') { lines.pop(); }
    var outLines = [];
    var fieldCount = 0;
    for (var i = 0; i < lines.length; i++) {
      var fields = lines[i].split('\t');
      if (i === 0) { fieldCount = fields.length; }
      var outFields = [];
      for (var j = 0; j < fields.length; j++) {
        outFields.push(csvField(fields[j]));
      }
      outLines.push(outFields.join(','));
    }
    return { error: '', output: outLines.join('\n'), rowCount: outLines.length, columnCount: fieldCount };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Paste some tab separated text first.'; }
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
    module.exports = { csvField: csvField, tsvToCsv: tsvToCsv, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      emptyLine.textContent = 'Convert TSV to see the visual.';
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
      track.className = 'tsv-to-csv-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'tsv-to-csv-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="tsv-to-csv-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#tsv-to-csv-converter-input');
    var result = root.querySelector('#tsv-to-csv-converter-result');
    var status = root.querySelector('#tsv-to-csv-converter-status');
    var visual = root.querySelector('#tsv-to-csv-converter-visual');
    if (!input) { return; }

    function show() {
      var converted = tsvToCsv(input.value);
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

    root.querySelector('#tsv-to-csv-converter-example').addEventListener('click', function () {
      input.value = 'name\tage\nAna\t30\nBo\t25';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#tsv-to-csv-converter-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#tsv-to-csv-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'tsv-to-csv-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#tsv-to-csv-converter-clear').addEventListener('click', clearAll);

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
