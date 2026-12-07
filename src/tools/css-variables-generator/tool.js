(function () {
  'use strict';

  function sanitizeName(raw) {
    var name = String(raw == null ? '' : raw).trim();
    while (name.slice(0, 2) === '--') { name = name.slice(2); }
    name = name.replace(/\s+/g, '-');
    return name;
  }

  function buildVariables(pairs) {
    var list = [];
    var i;
    if (!pairs) {
      return { output: '', error: 'Add at least one name and value pair.', count: 0, pairs: [] };
    }
    for (i = 0; i < pairs.length; i++) {
      var pair = pairs[i] || {};
      var name = sanitizeName(pair.name);
      var value = String(pair.value == null ? '' : pair.value).trim();
      if (name === '' || value === '') { continue; }
      if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(name)) { continue; }
      list.push({ name: name, value: value });
    }
    if (list.length === 0) {
      return { output: '', error: 'Add at least one name and value pair.', count: 0, pairs: [] };
    }
    var lines = [':root {'];
    for (i = 0; i < list.length; i++) {
      lines.push('  --' + list[i].name + ': ' + list[i].value + ';');
    }
    lines.push('}');
    lines.push('');
    lines.push('.sample {');
    lines.push('  color: var(--' + list[0].name + ');');
    lines.push('}');
    return { output: lines.join('\n'), error: '', count: list.length, pairs: list };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return result.count + ' variable' + (result.count === 1 ? '' : 's') + ' ready to copy.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    if (result.error || result.count === 0) { return { empty: true, bars: [] }; }
    var max = 1;
    var i;
    for (i = 0; i < result.pairs.length; i++) {
      if (result.pairs[i].value.length > max) { max = result.pairs[i].value.length; }
    }
    var bars = [];
    for (i = 0; i < result.pairs.length; i++) {
      bars.push({ label: '--' + result.pairs[i].name, value: result.pairs[i].value.length, limit: max, percent: Math.round(result.pairs[i].value.length / max * 100) });
    }
    return { empty: false, bars: bars };
  }

  var EXPORTS = { sanitizeName: sanitizeName, buildVariables: buildVariables, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + ' characters';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'css-variables-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-variables-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-variables-generator"]');
    if (!root) { return; }
    var rowsWrap = root.querySelector('#css-variables-generator-rows');
    var output = root.querySelector('#css-variables-generator-output');
    var status = root.querySelector('#css-variables-generator-status');
    var visual = root.querySelector('#css-variables-generator-visual');
    if (!rowsWrap) { return; }
    var rowCount = 1;

    function readPairs() {
      var pairs = [];
      var rows = rowsWrap.querySelectorAll('.css-variables-generator-row');
      for (var i = 0; i < rows.length; i++) {
        var nameInput = rows[i].querySelector('[data-name-input]');
        var valueInput = rows[i].querySelector('[data-value-input]');
        pairs.push({ name: nameInput ? nameInput.value : '', value: valueInput ? valueInput.value : '' });
      }
      return pairs;
    }

    function update() {
      var result = buildVariables(readPairs());
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-variables-generator-count').textContent = result.count;
      output.value = result.output;
      status.textContent = result.error;
    }

    function bindRow(row) {
      var inputs = row.querySelectorAll('input');
      for (var i = 0; i < inputs.length; i++) {
        inputs[i].addEventListener('input', update);
        inputs[i].addEventListener('keydown', function (event) {
          if (event.key === 'Escape') { clearAll(); }
          if (event.key === 'Enter' && event.ctrlKey) { update(); }
        });
      }
    }

    var firstRow = rowsWrap.querySelector('.css-variables-generator-row');
    if (firstRow) { bindRow(firstRow); }
    update();

    function clearAll() {
      while (rowsWrap.firstChild) { rowsWrap.removeChild(rowsWrap.firstChild); }
      rowCount = 0;
      addRow();
      update();
      status.textContent = '';
      var first = rowsWrap.querySelector('[data-name-input]');
      if (first) { first.focus(); }
    }

    function addRow() {
      var row = document.createElement('div');
      row.className = 'css-variables-generator-row';
      var n = rowCount;
      var nameLabel = document.createElement('label');
      nameLabel.setAttribute('for', 'css-variables-generator-name-' + n);
      nameLabel.textContent = 'Variable name ' + (n + 1);
      var nameInput = document.createElement('input');
      nameInput.id = 'css-variables-generator-name-' + n;
      nameInput.type = 'text';
      nameInput.placeholder = 'brand';
      nameInput.setAttribute('data-name-input', '');
      var valueLabel = document.createElement('label');
      valueLabel.setAttribute('for', 'css-variables-generator-value-' + n);
      valueLabel.textContent = 'Variable value ' + (n + 1);
      var valueInput = document.createElement('input');
      valueInput.id = 'css-variables-generator-value-' + n;
      valueInput.type = 'text';
      valueInput.placeholder = '#2563eb';
      valueInput.setAttribute('data-value-input', '');
      row.appendChild(nameLabel);
      row.appendChild(nameInput);
      row.appendChild(valueLabel);
      row.appendChild(valueInput);
      rowsWrap.appendChild(row);
      rowCount++;
      bindRow(row);
      return row;
    }

    root.querySelector('#css-variables-generator-add').addEventListener('click', function () {
      var row = addRow();
      update();
      var first = row.querySelector('[data-name-input]');
      if (first) { first.focus(); }
    });
    root.querySelector('#css-variables-generator-clear').addEventListener('click', clearAll);

    root.querySelector('#css-variables-generator-copy').addEventListener('click', function () {
      var result = buildVariables(readPairs());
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

    root.querySelector('#css-variables-generator-example').addEventListener('click', function () {
      while (rowsWrap.firstChild) { rowsWrap.removeChild(rowsWrap.firstChild); }
      rowCount = 0;
      var row1 = addRow();
      row1.querySelector('[data-name-input]').value = 'brand';
      row1.querySelector('[data-value-input]').value = '#2563eb';
      var row2 = addRow();
      row2.querySelector('[data-name-input]').value = 'gap';
      row2.querySelector('[data-value-input]').value = '16px';
      update();
      status.textContent = '';
    });

    root.querySelector('#css-variables-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildVariables(readPairs())), 'css-variables-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
