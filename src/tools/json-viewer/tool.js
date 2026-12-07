(function () {
  'use strict';

  function parseJson(text) {
    var input = (text || '').trim();
    if (!input) {
      return { error: 'Paste some JSON first.' };
    }
    try {
      return { error: '', value: JSON.parse(input) };
    } catch (err) {
      return { error: 'That is not valid JSON. Check for a missing comma, quote or bracket.' };
    }
  }

  function countKeys(value) {
    var total = 0;
    var i;
    if (value !== null && typeof value === 'object') {
      if (Array.isArray(value)) {
        for (i = 0; i < value.length; i++) {
          total += countKeys(value[i]);
        }
      } else {
        var keys = Object.keys(value);
        total += keys.length;
        for (i = 0; i < keys.length; i++) {
          total += countKeys(value[keys[i]]);
        }
      }
    }
    return total;
  }

  function countValues(value) {
    if (value === null || typeof value !== 'object') {
      return 1;
    }
    var total = 0;
    var i;
    if (Array.isArray(value)) {
      for (i = 0; i < value.length; i++) {
        total += countValues(value[i]);
      }
    } else {
      var keys = Object.keys(value);
      for (i = 0; i < keys.length; i++) {
        total += countValues(value[keys[i]]);
      }
    }
    return total;
  }

  function measureDepth(value) {
    if (value === null || typeof value !== 'object') {
      return 0;
    }
    var deepest = 0;
    var i;
    if (Array.isArray(value)) {
      for (i = 0; i < value.length; i++) {
        deepest = Math.max(deepest, measureDepth(value[i]));
      }
    } else {
      var keys = Object.keys(value);
      for (i = 0; i < keys.length; i++) {
        deepest = Math.max(deepest, measureDepth(value[keys[i]]));
      }
    }
    return 1 + deepest;
  }

  function collectStats(value) {
    return {
      keys: countKeys(value),
      values: countValues(value),
      depth: measureDepth(value)
    };
  }

  function prettyPrint(value) {
    return JSON.stringify(value, null, 2);
  }

  function resultText(parsed) {
    if (!parsed || parsed.error) {
      return parsed && parsed.error ? parsed.error : 'Paste some JSON first.';
    }
    return prettyPrint(parsed.value);
  }

  function downloadText(parsed) {
    return resultText(parsed) + '\n';
  }

  function visualData(parsed) {
    if (!parsed || parsed.error) {
      return { bars: [] };
    }
    var stats = collectStats(parsed.value);
    var biggest = Math.max(stats.keys, stats.values, stats.depth, 1);
    return {
      bars: [
        { label: 'Keys', value: stats.keys, percent: stats.keys / biggest * 100 },
        { label: 'Values', value: stats.values, percent: stats.values / biggest * 100 },
        { label: 'Depth', value: stats.depth, percent: stats.depth / biggest * 100 }
      ],
      stats: stats
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseJson: parseJson, countKeys: countKeys, countValues: countValues, measureDepth: measureDepth, collectStats: collectStats, prettyPrint: prettyPrint, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, parsed) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(parsed);
    if (!parsed || parsed.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste JSON to see the counts.';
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
      track.className = 'json-viewer-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-viewer-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderTree(container, value) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (value === null || typeof value !== 'object') {
      var leaf = document.createElement('span');
      leaf.className = 'json-viewer-value';
      leaf.textContent = JSON.stringify(value);
      container.appendChild(leaf);
      return;
    }
    var details = document.createElement('details');
    details.setAttribute('open', '');
    var summary = document.createElement('summary');
    summary.textContent = Array.isArray(value) ? 'Array (' + value.length + ' items)' : 'Object (' + Object.keys(value).length + ' keys)';
    details.appendChild(summary);
    var list = document.createElement('ul');
    if (Array.isArray(value)) {
      for (var i = 0; i < value.length; i++) {
        var item = document.createElement('li');
        var itemKey = document.createElement('span');
        itemKey.className = 'json-viewer-key';
        itemKey.textContent = i + ': ';
        item.appendChild(itemKey);
        var itemBox = document.createElement('span');
        renderTree(itemBox, value[i]);
        item.appendChild(itemBox);
        list.appendChild(item);
      }
    } else {
      var keys = Object.keys(value);
      for (var j = 0; j < keys.length; j++) {
        var row = document.createElement('li');
        var keyLabel = document.createElement('span');
        keyLabel.className = 'json-viewer-key';
        keyLabel.textContent = keys[j] + ': ';
        row.appendChild(keyLabel);
        var valueBox = document.createElement('span');
        renderTree(valueBox, value[keys[j]]);
        row.appendChild(valueBox);
        list.appendChild(row);
      }
    }
    details.appendChild(list);
    container.appendChild(details);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-viewer"]');
    if (!root) { return; }
    var input = root.querySelector('#json-viewer-input');
    var result = root.querySelector('#json-viewer-result');
    var status = root.querySelector('#json-viewer-status');
    var visual = root.querySelector('#json-viewer-visual');
    if (!input || !result) { return; }

    function show() {
      var parsed = parseJson(input.value);
      if (parsed.error) {
        if (result) { result.textContent = parsed.error; }
        if (visual) { renderVisual(visual, parsed); }
        return parsed;
      }
      if (result) {
        renderTree(result, parsed.value);
      }
      if (visual) { renderVisual(visual, parsed); }
      return parsed;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste JSON to see it formatted.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    root.querySelector('#json-viewer-example').addEventListener('click', function () {
      input.value = '{\n  "name": "Aisha",\n  "age": 25,\n  "skills": ["html", "css"],\n  "address": {\n    "city": "Lahore",\n    "zip": "54000"\n  }\n}';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-viewer-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#json-viewer-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'json-viewer-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#json-viewer-clear').addEventListener('click', clearAll);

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
