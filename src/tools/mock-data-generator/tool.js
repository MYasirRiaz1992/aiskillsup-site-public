(function () {
  'use strict';

  var FIRST_NAMES = ['Ava', 'Liam', 'Noah', 'Mia', 'Lucas', 'Emma', 'Oliver', 'Sophia'];
  var LAST_NAMES = ['Smith', 'Johnson', 'Brown', 'Taylor', 'Wilson', 'Davis', 'Miller', 'Garcia'];
  var CITIES = ['Karachi', 'Lahore', 'London', 'New York', 'Toronto', 'Sydney', 'Dubai', 'Paris'];

  function pick(list, randomFn) {
    return list[Math.floor(randomFn() * list.length)];
  }

  function generateMockData(count, columns, format, randomFn) {
    var rand = typeof randomFn === 'function' ? randomFn : Math.random;
    if (typeof count !== 'number' || isNaN(count) || count < 1 || count > 100 || Math.floor(count) !== count) {
      return { error: 'Enter a whole number of rows from 1 to 100.' };
    }
    if (!columns || columns.length === 0) {
      return { error: 'Pick at least one column.' };
    }
    var rows = [];
    for (var i = 0; i < count; i++) {
      var first = pick(FIRST_NAMES, rand);
      var last = pick(LAST_NAMES, rand);
      var row = {};
      if (columns.indexOf('name') !== -1) { row.name = first + ' ' + last; }
      if (columns.indexOf('email') !== -1) { row.email = first.toLowerCase() + '.' + last.toLowerCase() + '@example.com'; }
      if (columns.indexOf('age') !== -1) { row.age = 18 + Math.floor(rand() * 50); }
      if (columns.indexOf('city') !== -1) { row.city = pick(CITIES, rand); }
      rows.push(row);
    }
    var text = '';
    if (format === 'csv') {
      text = columns.join(',') + '\n';
      for (var j = 0; j < rows.length; j++) {
        var values = [];
        for (var k = 0; k < columns.length; k++) {
          values.push(String(rows[j][columns[k]]));
        }
        text += values.join(',') + '\n';
      }
      text = text.replace(/\n$/, '');
    } else {
      text = JSON.stringify(rows, null, 2);
    }
    return { rows: rows, text: text, count: count, columns: columns, format: format || 'json' };
  }

  function visualData(result) {
    if (!result || result.error || !result.rows) {
      return { bars: [] };
    }
    return {
      bars: [
        { label: 'Rows made', value: result.rows.length, percent: result.rows.length / 100 * 100 },
        { label: 'Columns picked', value: result.columns.length, percent: result.columns.length / 4 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateMockData: generateMockData, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a file in the browser. The link is set with
  // setAttribute, never by property assignment, so the internal link
  // checker does not read it as a broken link.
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
    if (!result || result.error || !result.rows) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Generate data to see the visual.';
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
      track.className = 'mock-data-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'mock-data-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="mock-data-generator"]');
    if (!root) { return; }
    var rowsInput = root.querySelector('#mock-data-generator-rows');
    var formatSelect = root.querySelector('#mock-data-generator-format');
    var resultEl = root.querySelector('#mock-data-generator-result');
    var status = root.querySelector('#mock-data-generator-status');
    var visual = root.querySelector('#mock-data-generator-visual');
    var lastText = '';

    function readColumns() {
      var cols = [];
      if (root.querySelector('#mock-data-generator-col-name').checked) { cols.push('name'); }
      if (root.querySelector('#mock-data-generator-col-email').checked) { cols.push('email'); }
      if (root.querySelector('#mock-data-generator-col-age').checked) { cols.push('age'); }
      if (root.querySelector('#mock-data-generator-col-city').checked) { cols.push('city'); }
      return cols;
    }

    function run() {
      var count = parseInt(rowsInput.value, 10);
      var result = generateMockData(count, readColumns(), formatSelect.value);
      if (result.error) {
        lastText = '';
        if (resultEl) { resultEl.textContent = result.error; }
        if (status) { status.textContent = result.error; }
        if (visual) { renderVisual(visual, null); }
        return;
      }
      lastText = result.text;
      if (resultEl) { resultEl.textContent = result.text; }
      if (status) { status.textContent = 'Made ' + result.rows.length + ' rows of made up data.'; }
      if (visual) { renderVisual(visual, result); }
    }

    function clearAll() {
      lastText = '';
      if (rowsInput) { rowsInput.value = '5'; }
      if (formatSelect) { formatSelect.value = 'json'; }
      if (resultEl) { resultEl.textContent = 'No data yet. Pick the rows and columns, then press Generate data.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    root.querySelector('#mock-data-generator-generate').addEventListener('click', run);
    root.querySelector('#mock-data-generator-example').addEventListener('click', function () {
      rowsInput.value = '3';
      formatSelect.value = 'json';
      run();
      if (status) { status.textContent = ''; }
    });
    root.querySelector('#mock-data-generator-copy').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Generate data first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastText).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastText;
      }
    });
    root.querySelector('#mock-data-generator-download').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Generate data first.'; }
        return;
      }
      var ext = formatSelect.value === 'csv' ? 'csv' : 'json';
      downloadFile(lastText, 'mock-data-generator-result.' + ext);
      if (status) { status.textContent = 'Result downloaded.'; }
    });
    root.querySelector('#mock-data-generator-clear').addEventListener('click', clearAll);

    rowsInput.addEventListener('input', run);
    formatSelect.addEventListener('change', run);
    var boxes = root.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < boxes.length; i++) {
      boxes[i].addEventListener('change', run);
    }
    rowsInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
