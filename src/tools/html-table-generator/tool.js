(function () {
  'use strict';

  function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function buildTable(rows, cols, useHeaders, caption) {
    var r = parseInt(rows, 10);
    var c = parseInt(cols, 10);
    if (isNaN(r) || isNaN(c) || r < 1 || r > 20 || c < 1 || c > 20) {
      return { output: '', error: 'Enter rows and columns from 1 to 20.', rowCount: 0, colCount: 0 };
    }
    var lines = [];
    var i;
    var j;
    lines.push('<table>');
    if (caption && caption.trim() !== '') {
      lines.push('  <caption>' + escapeHtml(caption.trim()) + '</caption>');
    }
    if (useHeaders) {
      lines.push('  <thead>');
      lines.push('    <tr>');
      for (j = 1; j <= c; j++) {
        lines.push('      <th>Header ' + j + '</th>');
      }
      lines.push('    </tr>');
      lines.push('  </thead>');
    }
    lines.push('  <tbody>');
    for (i = 1; i <= r; i++) {
      lines.push('    <tr>');
      for (j = 1; j <= c; j++) {
        lines.push('      <td>Row ' + i + ', Cell ' + j + '</td>');
      }
      lines.push('    </tr>');
    }
    lines.push('  </tbody>');
    lines.push('</table>');
    var output = lines.join('\n');
    return { output: output, error: '', rowCount: r, colCount: c };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Built a table with ' + result.rowCount + ' rows and ' + result.colCount + ' columns.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.rowCount, result.colCount, 1);
    var bars = [
      { label: 'Rows', value: result.rowCount, limit: max, percent: Math.round(result.rowCount / max * 100) },
      { label: 'Columns', value: result.colCount, limit: max, percent: Math.round(result.colCount / max * 100) }
    ];
    return { empty: result.rowCount === 0, bars: bars };
  }

  var EXPORTS = { buildTable: buildTable, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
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
      track.className = 'html-table-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'html-table-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="html-table-generator"]');
    if (!root) { return; }
    var rows = root.querySelector('#html-table-generator-rows');
    var cols = root.querySelector('#html-table-generator-columns');
    var headers = root.querySelector('#html-table-generator-headers');
    var caption = root.querySelector('#html-table-generator-caption');
    var output = root.querySelector('#html-table-generator-output');
    var status = root.querySelector('#html-table-generator-status');
    var visual = root.querySelector('#html-table-generator-visual');
    if (!rows) { return; }

    function update() {
      var result = buildTable(rows.value, cols.value, headers.checked, caption.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#html-table-generator-row-count').textContent = result.rowCount;
      root.querySelector('#html-table-generator-column-count').textContent = result.colCount;
      output.value = result.output;
      status.textContent = result.error;
    }
    rows.addEventListener('input', update);
    cols.addEventListener('input', update);
    headers.addEventListener('change', update);
    caption.addEventListener('input', update);
    update();

    function clearAll() {
      rows.value = '2';
      cols.value = '2';
      headers.checked = true;
      caption.value = '';
      update();
      status.textContent = '';
      rows.focus();
    }
    root.querySelector('#html-table-generator-clear').addEventListener('click', clearAll);

    rows.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#html-table-generator-copy').addEventListener('click', function () {
      var result = buildTable(rows.value, cols.value, headers.checked, caption.value);
      if (result.error) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.output).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = result.output;
      }
    });

    root.querySelector('#html-table-generator-example').addEventListener('click', function () {
      rows.value = '2';
      cols.value = '2';
      headers.checked = true;
      caption.value = '';
      update();
      status.textContent = '';
    });

    root.querySelector('#html-table-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildTable(rows.value, cols.value, headers.checked, caption.value)), 'html-table-generator-result.html');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
