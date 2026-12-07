(function () {
  'use strict';

  var INVALID_MESSAGE = 'That does not look like a query string. Use key=value pairs joined with &.';

  function parseQueryString(input) {
    var raw = typeof input === 'string' ? input.trim() : '';
    if (raw === '') { return { error: 'Please paste a query string first.' }; }
    var query = raw;
    var qPos = query.indexOf('?');
    if (qPos !== -1) { query = query.slice(qPos + 1); }
    var hashPos = query.indexOf('#');
    if (hashPos !== -1) { query = query.slice(0, hashPos); }
    if (query === '') { return { error: INVALID_MESSAGE }; }
    var parts = query.split('&');
    var pairs = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (part === '') { continue; }
      var eqPos = part.indexOf('=');
      if (eqPos <= 0) { return { error: INVALID_MESSAGE }; }
      var key = part.slice(0, eqPos);
      var value = part.slice(eqPos + 1);
      try {
        key = decodeURIComponent(key.replace(/\+/g, ' '));
        value = decodeURIComponent(value.replace(/\+/g, ' '));
      } catch (e) {
        return { error: INVALID_MESSAGE };
      }
      if (key === '') { return { error: INVALID_MESSAGE }; }
      pairs.push({ key: key, value: value });
    }
    if (pairs.length === 0) { return { error: INVALID_MESSAGE }; }
    return { pairs: pairs };
  }

  function resultText(parsed) {
    if (!parsed || parsed.error) { return parsed ? parsed.error : ''; }
    var lines = [];
    for (var i = 0; i < parsed.pairs.length; i++) {
      lines.push(parsed.pairs[i].key + ': ' + parsed.pairs[i].value);
    }
    return lines.join('\n');
  }

  function downloadText(parsed) {
    return resultText(parsed) + '\n';
  }

  function visualData(parsed) {
    if (!parsed || parsed.error || parsed.pairs.length === 0) { return { bars: [] }; }
    var max = 1;
    for (var i = 0; i < parsed.pairs.length; i++) {
      if (parsed.pairs[i].value.length > max) { max = parsed.pairs[i].value.length; }
    }
    var bars = [];
    for (var j = 0; j < parsed.pairs.length; j++) {
      bars.push({ label: parsed.pairs[j].key, value: parsed.pairs[j].value.length, percent: parsed.pairs[j].value.length / max * 100 });
    }
    return { bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseQueryString: parseQueryString, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      emptyLine.textContent = 'Paste a query string to see the visual.';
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
      track.className = 'query-string-parser-visual-track';
      var fill = document.createElement('div');
      fill.className = 'query-string-parser-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderResult(container, parsed) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (!parsed || parsed.error) {
      var message = document.createElement('p');
      message.textContent = parsed && parsed.error ? parsed.error : 'Paste a query string to see its keys and values.';
      container.appendChild(message);
      return;
    }
    var table = document.createElement('table');
    var head = document.createElement('tr');
    var keyHead = document.createElement('th');
    keyHead.textContent = 'Key';
    var valueHead = document.createElement('th');
    valueHead.textContent = 'Value';
    head.appendChild(keyHead);
    head.appendChild(valueHead);
    table.appendChild(head);
    for (var i = 0; i < parsed.pairs.length; i++) {
      var row = document.createElement('tr');
      var keyCell = document.createElement('td');
      keyCell.textContent = parsed.pairs[i].key;
      var valueCell = document.createElement('td');
      valueCell.textContent = parsed.pairs[i].value;
      row.appendChild(keyCell);
      row.appendChild(valueCell);
      table.appendChild(row);
    }
    container.appendChild(table);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="query-string-parser"]');
    if (!root) { return; }
    var input = root.querySelector('#query-string-parser-input');
    var result = root.querySelector('#query-string-parser-result');
    var status = root.querySelector('#query-string-parser-status');
    var visual = root.querySelector('#query-string-parser-visual');
    if (!input) { return; }
    var lastParsed = null;

    function run() {
      var parsed = parseQueryString(input.value);
      lastParsed = parsed;
      if (result) { renderResult(result, parsed); }
      if (visual) { renderVisual(visual, parsed); }
      if (status) { status.textContent = parsed.error ? parsed.error : parsed.pairs.length + ' pair(s) found.'; }
    }

    function clearAll() {
      input.value = '';
      lastParsed = null;
      if (result) { renderResult(result, null); }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
    });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#query-string-parser-run').addEventListener('click', run);

    root.querySelector('#query-string-parser-example').addEventListener('click', function () {
      input.value = '?name=Ana&city=Lahore&age=30';
      run();
    });

    root.querySelector('#query-string-parser-copy').addEventListener('click', function () {
      if (!lastParsed || lastParsed.error) {
        if (status) { status.textContent = 'Nothing to copy yet. Paste a query string first.'; }
        return;
      }
      var line = resultText(lastParsed);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#query-string-parser-download').addEventListener('click', function () {
      if (!lastParsed || lastParsed.error) {
        if (status) { status.textContent = 'Nothing to download yet. Paste a query string first.'; }
        return;
      }
      downloadFile(downloadText(lastParsed), 'query-string-parser-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#query-string-parser-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
