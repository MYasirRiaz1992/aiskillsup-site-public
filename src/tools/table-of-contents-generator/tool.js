(function () {
  'use strict';

  function trimText(value) {
    if (typeof value !== 'string') { return ''; }
    return value.replace(/^\s+|\s+$/g, '');
  }

  function parseHeadings(text) {
    if (typeof text !== 'string') { return []; }
    var rawLines = text.split('\n');
    var out = [];
    for (var i = 0; i < rawLines.length; i++) {
      var line = trimText(rawLines[i]);
      if (!line) { continue; }
      var level = 1;
      var heading = line;
      if (line === '#' || line === '##' || line === '###') { continue; }
      if (line.indexOf('### ') === 0) { level = 3; heading = trimText(line.slice(4)); }
      else if (line.indexOf('## ') === 0) { level = 2; heading = trimText(line.slice(3)); }
      else if (line.indexOf('# ') === 0) { level = 1; heading = trimText(line.slice(2)); }
      if (!heading) { continue; }
      out.push({ level: level, text: heading });
    }
    return out;
  }

  function buildToc(text) {
    var headings = parseHeadings(text);
    if (headings.length === 0) { return ''; }
    var counts = [0, 0, 0];
    var lines = [];
    for (var i = 0; i < headings.length; i++) {
      var level = headings[i].level;
      for (var k = 0; k < level - 1; k++) {
        if (counts[k] === 0) { counts[k] = 1; }
      }
      counts[level - 1] += 1;
      for (var d = level; d < 3; d++) { counts[d] = 0; }
      var parts = [];
      for (var p = 0; p < level; p++) { parts.push(String(counts[p])); }
      var number = parts.join('.');
      if (level === 1) { number += '.'; }
      lines.push(number + ' ' + headings[i].text);
    }
    return lines.join('\n');
  }

  function tocStats(text) {
    var headings = parseHeadings(text);
    var level1 = 0;
    var level2 = 0;
    var level3 = 0;
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].level === 1) { level1 += 1; }
      else if (headings[i].level === 2) { level2 += 1; }
      else { level3 += 1; }
    }
    return { total: headings.length, level1: level1, level2: level2, level3: level3 };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { trimText: trimText, parseHeadings: parseHeadings, buildToc: buildToc, tocStats: tocStats };
  }

  if (typeof document === 'undefined') { return; }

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

  function init() {
    var root = document.querySelector('[data-tool-shell="table-of-contents-generator"]');
    if (!root) { return; }
    var headingsField = root.querySelector('#table-of-contents-generator-headings');
    var result = root.querySelector('#table-of-contents-generator-result');
    var status = root.querySelector('#table-of-contents-generator-status');
    var visual = root.querySelector('#table-of-contents-generator-visual');
    if (!headingsField || !result) { return; }

    var lastText = '';

    function renderVisual(stats) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!stats || stats.total === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Paste headings to see the outline counts.';
        visual.appendChild(emptyLine);
        return;
      }
      var counts = [
        'Total headings: ' + stats.total,
        'Level 1 headings: ' + stats.level1,
        'Level 2 headings: ' + stats.level2,
        'Level 3 headings: ' + stats.level3
      ];
      for (var i = 0; i < counts.length; i++) {
        var line = document.createElement('p');
        line.textContent = counts[i];
        visual.appendChild(line);
      }
    }

    function compute() {
      var built = buildToc(headingsField.value);
      if (!built) {
        result.textContent = 'Paste headings, one per line, to build a table of contents. Use # for level 1, ## for level 2 and ### for level 3.';
        lastText = '';
        renderVisual(null);
        return;
      }
      lastText = built;
      result.textContent = built;
      renderVisual(tocStats(headingsField.value));
    }

    function loadExample() {
      headingsField.value = '# Intro\n## Setup\n## Usage\n# End';
      compute();
      if (status) { status.textContent = 'Example loaded. Four headings turned into a numbered list.'; }
    }

    function clearAll() {
      headingsField.value = '';
      lastText = '';
      result.textContent = 'Paste headings, one per line, to build a table of contents.';
      if (status) { status.textContent = ''; }
      renderVisual(null);
    }

    headingsField.addEventListener('input', compute);

    root.querySelector('#table-of-contents-generator-example').addEventListener('click', loadExample);

    root.querySelector('#table-of-contents-generator-copy').addEventListener('click', function () {
      var line = lastText || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#table-of-contents-generator-download').addEventListener('click', function () {
      var line = lastText || result.textContent;
      downloadFile(line + '\n', 'table-of-contents-generator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#table-of-contents-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    compute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
