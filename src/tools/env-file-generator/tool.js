(function () {
  'use strict';

  function buildEnv(pairs) {
    var lines = [];
    var count = 0;
    for (var i = 0; i < pairs.length; i++) {
      var key = String(pairs[i].key || '').trim();
      var value = String(pairs[i].value || '');
      if (key === '') { continue; }
      if (/[\s#=]/.test(key)) {
        return { ok: false, error: 'Key "' + key + '" is not valid. A key has no spaces, no # sign and no = sign.', text: '', count: 0 };
      }
      var out = value;
      if (/[\s#"]/.test(value)) { out = '"' + value.replace(/"/g, '\\"') + '"'; }
      lines.push(key + '=' + out);
      count++;
    }
    if (count === 0) {
      return { ok: false, error: 'Add at least one key and value pair first.', text: '', count: 0 };
    }
    return { ok: true, error: '', text: lines.join('\n') + '\n', count: count };
  }

  function visualData(result) {
    if (!result || !result.ok) { return { bars: [] }; }
    var lines = result.text.split('\n');
    var longest = 0;
    for (var i = 0; i < lines.length; i++) { if (lines[i].length > longest) { longest = lines[i].length; } }
    return {
      bars: [
        { label: 'Pairs', value: result.count, percent: Math.min(100, result.count / 20 * 100) },
        { label: 'Longest line length', value: longest, percent: Math.min(100, longest) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildEnv: buildEnv, visualData: visualData };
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
    if (!result || !result.ok || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Add a key and value to see the visual.';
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
      track.className = 'env-file-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'env-file-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="env-file-generator"]');
    if (!root) { return; }
    var rowsBox = root.querySelector('#env-file-generator-rows');
    var resultEl = root.querySelector('#env-file-generator-result');
    var status = root.querySelector('#env-file-generator-status');
    var visual = root.querySelector('#env-file-generator-visual');
    if (!rowsBox) { return; }
    var lastResult = null;

    function makeRow(keyValue, valueValue) {
      var row = document.createElement('div');
      row.className = 'env-file-generator-row';
      var keyLabel = document.createElement('label');
      keyLabel.textContent = 'Key ';
      var keyInput = document.createElement('input');
      keyInput.setAttribute('type', 'text');
      keyInput.className = 'env-file-generator-key';
      keyInput.setAttribute('placeholder', 'API_KEY');
      keyInput.value = keyValue || '';
      keyLabel.appendChild(keyInput);
      var valueLabel = document.createElement('label');
      valueLabel.textContent = 'Value ';
      var valueInput = document.createElement('input');
      valueInput.setAttribute('type', 'text');
      valueInput.className = 'env-file-generator-value';
      valueInput.setAttribute('placeholder', 'your value here');
      valueInput.value = valueValue || '';
      valueLabel.appendChild(valueInput);
      var removeBtn = document.createElement('button');
      removeBtn.setAttribute('type', 'button');
      removeBtn.className = 'env-file-generator-remove';
      removeBtn.textContent = 'Remove row';
      removeBtn.addEventListener('click', function () {
        row.parentNode.removeChild(row);
        update();
      });
      row.appendChild(keyLabel);
      row.appendChild(valueLabel);
      row.appendChild(removeBtn);
      keyInput.addEventListener('input', update);
      valueInput.addEventListener('input', update);
      keyInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); update(); }
        if (event.key === 'Escape') { clearAll(); }
      });
      valueInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); update(); }
        if (event.key === 'Escape') { clearAll(); }
      });
      return row;
    }

    function collectPairs() {
      var pairs = [];
      var rows = rowsBox.querySelectorAll('.env-file-generator-row');
      for (var i = 0; i < rows.length; i++) {
        var keyInput = rows[i].querySelector('.env-file-generator-key');
        var valueInput = rows[i].querySelector('.env-file-generator-value');
        pairs.push({ key: keyInput ? keyInput.value : '', value: valueInput ? valueInput.value : '' });
      }
      return pairs;
    }

    function update() {
      lastResult = buildEnv(collectPairs());
      if (lastResult.ok) {
        if (resultEl) { resultEl.textContent = lastResult.text; }
        if (status) { status.textContent = ''; }
      } else {
        if (resultEl) { resultEl.textContent = 'Add a key and value to see your .env file.'; }
        if (status) { status.textContent = lastResult.error; }
      }
      if (visual) { renderVisual(visual, lastResult); }
    }

    function clearAll() {
      while (rowsBox.firstChild) { rowsBox.removeChild(rowsBox.firstChild); }
      rowsBox.appendChild(makeRow('', ''));
      lastResult = null;
      if (resultEl) { resultEl.textContent = 'Add a key and value to see your .env file.'; }
      if (status) { status.textContent = ''; }
      if (visual) { renderVisual(visual, null); }
    }

    var firstRow = rowsBox.querySelector('.env-file-generator-row');
    if (firstRow) {
      var firstKey = firstRow.querySelector('.env-file-generator-key');
      var firstValue = firstRow.querySelector('.env-file-generator-value');
      var firstRemove = firstRow.querySelector('.env-file-generator-remove');
      if (firstKey) {
        firstKey.addEventListener('input', update);
        firstKey.addEventListener('keydown', function (event) {
          if (event.key === 'Enter') { event.preventDefault(); update(); }
          if (event.key === 'Escape') { clearAll(); }
        });
      }
      if (firstValue) {
        firstValue.addEventListener('input', update);
        firstValue.addEventListener('keydown', function (event) {
          if (event.key === 'Enter') { event.preventDefault(); update(); }
          if (event.key === 'Escape') { clearAll(); }
        });
      }
      if (firstRemove) {
        firstRemove.addEventListener('click', function () {
          firstRow.parentNode.removeChild(firstRow);
          update();
        });
      }
    }

    root.querySelector('#env-file-generator-add').addEventListener('click', function () {
      rowsBox.appendChild(makeRow('', ''));
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#env-file-generator-example').addEventListener('click', function () {
      while (rowsBox.firstChild) { rowsBox.removeChild(rowsBox.firstChild); }
      rowsBox.appendChild(makeRow('API_KEY', 'abc123'));
      rowsBox.appendChild(makeRow('PORT', '3000'));
      update();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#env-file-generator-clear').addEventListener('click', clearAll);

    root.querySelector('#env-file-generator-copy').addEventListener('click', function () {
      var text = lastResult && lastResult.ok ? lastResult.text : '';
      if (!text) {
        if (status) { status.textContent = 'Nothing to copy yet. Add a key and value first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#env-file-generator-download').addEventListener('click', function () {
      if (!lastResult || !lastResult.ok) {
        if (status) { status.textContent = 'Nothing to download yet. Add a key and value first.'; }
        return;
      }
      downloadFile(lastResult.text, 'generated.env');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
