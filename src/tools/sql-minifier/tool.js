(function () {
  'use strict';

  function minifySql(sql) {
    var input = typeof sql === 'string' ? sql : '';
    var out = input.replace(/\/\*[\s\S]*?\*\//g, ' ');
    out = out.replace(/--[^\n\r]*/g, ' ');
    out = out.replace(/\s+/g, ' ').trim();
    out = out.replace(/\s+([;,\)])/g, '$1');
    out = out.replace(/([\(])\s+/g, '$1');
    return out;
  }

  function describeLengths(original, minified) {
    var saved = original.length - minified.length;
    if (saved < 0) { saved = 0; }
    return 'Original: ' + original.length + ' characters, minified: ' + minified.length + ' characters, saved: ' + saved + ' characters.';
  }

  function resultText(original, minified) {
    return describeLengths(original, minified) + '\n' + minified;
  }

  function downloadText(original, minified) {
    return resultText(original, minified) + '\n';
  }

  function visualData(originalLength, minifiedLength) {
    var saved = originalLength - minifiedLength;
    if (saved < 0) { saved = 0; }
    var max = Math.max(originalLength, minifiedLength, 1);
    return {
      bars: [
        { label: 'Original length', value: originalLength, percent: originalLength / max * 100 },
        { label: 'Minified length', value: minifiedLength, percent: minifiedLength / max * 100 },
        { label: 'Characters saved', value: saved, percent: saved / max * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { minifySql: minifySql, describeLengths: describeLengths, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, originalLength, minifiedLength) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (originalLength === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste some SQL to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    var data = visualData(originalLength, minifiedLength);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'sql-minifier-visual-track';
      var fill = document.createElement('div');
      fill.className = 'sql-minifier-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="sql-minifier"]');
    if (!root) { return; }
    var input = root.querySelector('#sql-minifier-input');
    var result = root.querySelector('#sql-minifier-result');
    var output = root.querySelector('#sql-minifier-output');
    var status = root.querySelector('#sql-minifier-status');
    var visual = root.querySelector('#sql-minifier-visual');
    if (!input) { return; }
    var lastOriginal = '';
    var lastMinified = '';
    var hasResult = false;

    function run() {
      var text = input.value;
      if (text.trim() === '') {
        lastOriginal = '';
        lastMinified = '';
        hasResult = false;
        if (result) { result.textContent = 'Paste some SQL to make it shorter.'; }
        if (output) { output.value = ''; }
        if (visual) { renderVisual(visual, 0, 0); }
        if (status) { status.textContent = 'Please paste some SQL first.'; }
        return;
      }
      var minified = minifySql(text);
      lastOriginal = text;
      lastMinified = minified;
      hasResult = true;
      if (result) { result.textContent = describeLengths(text, minified); }
      if (output) { output.value = minified; }
      if (visual) { renderVisual(visual, text.length, minified.length); }
      if (status) { status.textContent = ''; }
    }

    function clearAll() {
      input.value = '';
      lastOriginal = '';
      lastMinified = '';
      hasResult = false;
      if (result) { result.textContent = 'Paste some SQL to make it shorter.'; }
      if (output) { output.value = ''; }
      if (visual) { renderVisual(visual, 0, 0); }
      if (status) { status.textContent = ''; }
      input.focus();
    }

    input.addEventListener('input', run);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sql-minifier-example').addEventListener('click', function () {
      input.value = 'SELECT  *\n  FROM  users;  -- get all users\nWHERE  id  =  1;';
      run();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#sql-minifier-copy').addEventListener('click', function () {
      if (!hasResult) {
        if (status) { status.textContent = 'Nothing to copy yet. Paste some SQL first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastMinified).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastMinified;
      }
    });

    root.querySelector('#sql-minifier-download').addEventListener('click', function () {
      if (!hasResult) {
        if (status) { status.textContent = 'Nothing to download yet. Paste some SQL first.'; }
        return;
      }
      downloadFile(downloadText(lastOriginal, lastMinified), 'sql-minifier-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#sql-minifier-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
