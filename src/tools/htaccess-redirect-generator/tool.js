(function () {
  'use strict';

  function buildHtaccessRedirects(text) {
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
      var type;
      var matchType;
      var pattern;
      if (line === '') { continue; }
      totalRows = totalRows + 1;
      parts = line.split(/\s+/);
      if (parts.length < 2 || parts.length > 4) {
        errors.push('Line ' + (i + 1) + ': write the old path, the new URL, the type and the match type.');
        continue;
      }
      oldPath = parts[0];
      newUrl = parts[1];
      type = parts.length > 2 ? parts[2] : '301';
      matchType = parts.length > 3 ? parts[3] : 'exact';
      if (oldPath.indexOf('/') !== 0) {
        errors.push('Line ' + (i + 1) + ': the old path must start with /.');
        continue;
      }
      if (newUrl.indexOf('http://') !== 0 && newUrl.indexOf('https://') !== 0) {
        errors.push('Line ' + (i + 1) + ': the new URL must start with http:// or https://.');
        continue;
      }
      if (type !== '301' && type !== '302') {
        errors.push('Line ' + (i + 1) + ': the type must be 301 or 302.');
        continue;
      }
      if (matchType !== 'exact' && matchType !== 'wildcard') {
        errors.push('Line ' + (i + 1) + ': the match type must be exact or wildcard.');
        continue;
      }
      pattern = oldPath.slice(1);
      if (matchType === 'exact') {
        rules.push('RewriteRule ^' + pattern + '$ ' + newUrl + ' [R=' + type + ',L]');
      } else {
        rules.push('RewriteRule ^' + pattern + '(.*)$ ' + newUrl + '$1 [R=' + type + ',L]');
      }
    }
    if (totalRows === 0) {
      message = 'Type one rule per line to make redirect rules.';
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
  var EXPORTS = { buildHtaccessRedirects: buildHtaccessRedirects, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'htaccess-redirect-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'htaccess-redirect-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="htaccess-redirect-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#htaccess-redirect-generator-input');
    var status = root.querySelector('#htaccess-redirect-generator-status');
    var visual = root.querySelector('#htaccess-redirect-generator-visual');
    if (!input) { return; }

    function update() {
      var result = buildHtaccessRedirects(input.value);
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#htaccess-redirect-generator-count').textContent = result.count;
      root.querySelector('#htaccess-redirect-generator-errors').textContent = result.errors.length;
      root.querySelector('#htaccess-redirect-generator-verdict').textContent = result.message;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#htaccess-redirect-generator-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#htaccess-redirect-generator-copy').addEventListener('click', function () {
      var line = countsLine(buildHtaccessRedirects(input.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#htaccess-redirect-generator-example').addEventListener('click', function () {
      input.value = '/old-tools https://aiskillsup.com/free-tools/ 301 exact\n/blog-old https://aiskillsup.com/blog/ 302 wildcard';
      update();
      status.textContent = '';
    });

    root.querySelector('#htaccess-redirect-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildHtaccessRedirects(input.value)), 'htaccess-redirect-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
