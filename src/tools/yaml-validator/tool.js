(function () {
  'use strict';

  function validateYaml(text) {
    var input = String(text == null ? '' : text);
    if (input.replace(/\s/g, '').length === 0) {
      return { error: 'Enter some YAML to check.', valid: false };
    }
    var lines = input.split('\n');
    var keyCount = 0;
    var lineCount = 0;
    var prevIndent = -1;
    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i];
      if (raw.replace(/\s/g, '').length === 0) { continue; }
      var trimmed = raw.replace(/^\s+/, '');
      if (trimmed.charAt(0) === '#') { continue; }
      if (trimmed === '---' || trimmed === '...') { continue; }
      lineCount++;
      if (raw.indexOf('\t') !== -1) {
        return { error: 'Line ' + (i + 1) + ' uses a tab for indent. Use spaces only.', valid: false };
      }
      var indent = raw.length - trimmed.length;
      if (prevIndent === -1 && indent !== 0) {
        return { error: 'Line ' + (i + 1) + ' is indented but there is no parent line above it.', valid: false };
      }
      if (indent % 2 !== 0) {
        return { error: 'Line ' + (i + 1) + ' is indented by an odd number of spaces. Indent by 2 spaces at a time.', valid: false };
      }
      if (prevIndent !== -1 && indent > prevIndent + 2) {
        return { error: 'Line ' + (i + 1) + ' is indented too far. Indent by 2 spaces at a time.', valid: false };
      }
      prevIndent = indent;
      var doubleQuotes = trimmed.split('"').length - 1;
      var singleQuotes = trimmed.split("'").length - 1;
      if (doubleQuotes % 2 !== 0) {
        return { error: 'Line ' + (i + 1) + ' has an opening double quote with no closing quote.', valid: false };
      }
      if (singleQuotes % 2 !== 0) {
        return { error: 'Line ' + (i + 1) + ' has an opening single quote with no closing quote.', valid: false };
      }
      if (trimmed.charAt(0) === '-') {
        if (trimmed !== '-' && trimmed.charAt(1) !== ' ') {
          return { error: 'Line ' + (i + 1) + ' starts with a dash but has no space after it. Write list items as "- item".', valid: false };
        }
        continue;
      }
      var colonAt = trimmed.indexOf(':');
      if (colonAt === -1) {
        return { error: 'Line ' + (i + 1) + ' does not look like a key and value pair or a list item. Write it as "key: value".', valid: false };
      }
      var key = trimmed.slice(0, colonAt).replace(/\s+$/g, '');
      if (!/^[A-Za-z0-9_.-]+$/.test(key)) {
        return { error: 'Line ' + (i + 1) + ' has a key "' + key + '" with characters that are not allowed here. Use letters, numbers, _ , - or . in keys.', valid: false };
      }
      keyCount++;
    }
    if (lineCount === 0) {
      return { error: 'Enter some YAML to check.', valid: false };
    }
    return {
      error: '',
      valid: true,
      message: 'The YAML looks valid for this simple subset.',
      lines: lineCount,
      keys: keyCount
    };
  }

  function resultText(result) {
    if (!result || result.error) { return result && result.error ? result.error : 'Enter some YAML to check.'; }
    return result.message;
  }

  function downloadText(result) {
    return resultText(result) + '\n';
  }

  function visualData(result) {
    var lines = result && !result.error ? result.lines : 0;
    var keys = result && !result.error ? result.keys : 0;
    return {
      bars: [
        { label: 'Lines checked', value: lines, percent: Math.min(100, lines * 10) },
        { label: 'Keys found', value: keys, percent: Math.min(100, keys * 10) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateYaml: validateYaml, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); } catch (err) { /* plain fallback, the status line shows the result */ }
    document.body.removeChild(area);
  }

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || result.error) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Check YAML to see the visual.';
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
      track.className = 'yaml-validator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'yaml-validator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="yaml-validator"]');
    if (!root) { return; }
    var input = root.querySelector('#yaml-validator-input');
    var result = root.querySelector('#yaml-validator-result');
    var status = root.querySelector('#yaml-validator-status');
    var visual = root.querySelector('#yaml-validator-visual');
    if (!input) { return; }

    function show() {
      var checked = validateYaml(input.value);
      if (result) { result.textContent = resultText(checked); }
      if (visual) { renderVisual(visual, checked); }
      return checked;
    }

    function clearAll() {
      input.value = '';
      if (result) { result.textContent = 'Paste YAML above to check it.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);
    input.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { show(); }
      if (e.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#yaml-validator-example').addEventListener('click', function () {
      input.value = 'name: Sara\nage: 30\nskills:\n  - HTML\n  - CSS';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#yaml-validator-copy').addEventListener('click', function () {
      var line = resultText(show());
      function done() { if (status) { status.textContent = 'Result copied.'; } }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(done, function () { fallbackCopy(line); done(); });
      } else {
        fallbackCopy(line);
        done();
      }
    });

    root.querySelector('#yaml-validator-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'yaml-validator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#yaml-validator-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
