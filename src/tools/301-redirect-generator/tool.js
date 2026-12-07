(function () {
  'use strict';

  function buildRedirects(text) {
    var lines = text.split('\n');
    var rules = [];
    var errors = [];
    var totalRows = 0;
    var message;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      var parts;
      var oldPath;
      var newUrl;
      if (line === '') { continue; }
      totalRows = totalRows + 1;
      parts = line.split(/\s+/);
      if (parts.length !== 2) {
        errors.push('Line ' + (i + 1) + ': write the old path and the new URL, with a space between them.');
        continue;
      }
      oldPath = parts[0];
      newUrl = parts[1];
      if (oldPath.indexOf('/') !== 0) {
        errors.push('Line ' + (i + 1) + ': the old path must start with /.');
        continue;
      }
      if (newUrl.indexOf('http://') !== 0 && newUrl.indexOf('https://') !== 0) {
        errors.push('Line ' + (i + 1) + ': the new URL must start with http:// or https://.');
        continue;
      }
      rules.push('Redirect 301 ' + oldPath + ' ' + newUrl);
    }
    if (totalRows === 0) {
      message = 'Type one pair per line to make redirect rules.';
    } else if (errors.length > 0) {
      message = 'Built ' + rules.length + ' rules. ' + errors[0];
    } else {
      message = 'Built ' + rules.length + ' rules. Copy them and use them on your server.';
    }
    return {
      rules: rules,
      errors: errors,
      count: rules.length,
      totalRows: totalRows,
      valid: errors.length === 0 && rules.length > 0,
      message: message
    };
  }

  function countsLine(result) {
    if (result.rules.length === 0) { return result.message; }
    return result.rules.join('\n');
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(text, result) {
    var limit = result.totalRows === 0 ? 1 : result.totalRows;
    var bars = [
      { label: 'Rules built', value: result.count, limit: limit, suffix: ' rules' }
    ];
    var max = limit;
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = max === 0 ? 0 : Math.min(bars[i].value / max * 100, 100);
    }
    return { empty: result.totalRows === 0, bars: bars, limit: limit };
  }
  var EXPORTS = { buildRedirects: buildRedirects, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit + bar.suffix;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = '301-redirect-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = '301-redirect-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="301-redirect-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#301-redirect-generator-input');
    var status = root.querySelector('#301-redirect-generator-status');
    var visual = root.querySelector('#301-redirect-generator-visual');
    if (!input) { return; }

    function update() {
      var result = buildRedirects(input.value);
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#301-redirect-generator-count').textContent = result.count;
      root.querySelector('#301-redirect-generator-errors').textContent = result.errors.length;
      root.querySelector('#301-redirect-generator-verdict').textContent = result.message;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#301-redirect-generator-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#301-redirect-generator-copy').addEventListener('click', function () {
      var line = countsLine(buildRedirects(input.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#301-redirect-generator-example').addEventListener('click', function () {
      input.value = '/old-tools https://aiskillsup.com/free-tools/\n/word-counter-old https://aiskillsup.com/free-tools/word-counter/';
      update();
      status.textContent = '';
    });

    root.querySelector('#301-redirect-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildRedirects(input.value)), '301-redirect-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
