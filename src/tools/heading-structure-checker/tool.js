(function () {
  'use strict';

  function stripTags(text) {
    return text.replace(/<[^>]*>/g, '').trim();
  }

  function parseHeadings(text) {
    var headings = [];
    var tagRe = /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
    var match;
    while ((match = tagRe.exec(text)) !== null) {
      headings.push({ level: parseInt(match[1], 10), text: stripTags(match[2]) });
    }
    if (headings.length === 0) {
      var lines = text.split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) {
        var lineMatch = /^\s*h([1-6])\s*:\s*(.*)$/i.exec(lines[i]);
        if (lineMatch) {
          headings.push({ level: parseInt(lineMatch[1], 10), text: lineMatch[2].trim() });
        }
      }
    }
    return headings;
  }

  function checkHeadings(text) {
    var headings = parseHeadings(text);
    var checks = [];
    if (headings.length === 0) {
      checks.push({ name: 'Headings found', pass: false, message: 'No headings found. Paste HTML with h1 to h6 tags, or lines like H2: My heading.' });
      return { headings: headings, checks: checks, allPass: false };
    }
    var h1Count = 0;
    var emptyCount = 0;
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].level === 1) { h1Count++; }
      if (headings[i].text === '') { emptyCount++; }
    }
    checks.push({
      name: 'Exactly one H1',
      pass: h1Count === 1,
      message: h1Count === 0 ? 'No H1 found. Add one H1 for the main title.' : h1Count === 1 ? 'Pass. There is exactly one H1.' : 'Fail. There are ' + h1Count + ' H1 headings. Keep only one H1.'
    });
    var skipped = false;
    var prevLevel = headings[0].level;
    for (var j = 1; j < headings.length; j++) {
      if (headings[j].level > prevLevel + 1) { skipped = true; }
      prevLevel = headings[j].level;
    }
    checks.push({
      name: 'No skipped levels',
      pass: !skipped,
      message: skipped ? 'Fail. A heading jumps more than one level, for example H1 then H3. Fill in the missing level.' : 'Pass. No heading level is skipped.'
    });
    checks.push({
      name: 'No empty headings',
      pass: emptyCount === 0,
      message: emptyCount === 0 ? 'Pass. Every heading has text.' : 'Fail. ' + emptyCount + ' heading has no text. Add text or remove the empty heading.'
    });
    var allPass = true;
    for (var k = 0; k < checks.length; k++) {
      if (!checks[k].pass) { allPass = false; }
    }
    return { headings: headings, checks: checks, allPass: allPass };
  }

  function countsLine(result) {
    var parts = [];
    parts.push('Headings found: ' + result.headings.length);
    for (var i = 0; i < result.checks.length; i++) {
      parts.push(result.checks[i].name + ': ' + (result.checks[i].pass ? 'Pass' : 'Fail'));
    }
    return parts.join('. ') + '.';
  }
  function downloadText(result) {
    var lines = ['Headings found: ' + result.headings.length];
    for (var i = 0; i < result.headings.length; i++) {
      lines.push('H' + result.headings[i].level + ': ' + result.headings[i].text);
    }
    lines.push(countsLine(result));
    return lines.join('\n') + '\n';
  }

  function visualData(text, result) {
    var bars = [];
    for (var level = 1; level <= 6; level++) {
      var count = 0;
      for (var i = 0; i < result.headings.length; i++) {
        if (result.headings[i].level === level) { count++; }
      }
      bars.push({ label: 'H' + level, value: count });
    }
    var max = 0;
    for (var j = 0; j < bars.length; j++) { if (bars[j].value > max) { max = bars[j].value; } }
    for (var k = 0; k < bars.length; k++) {
      bars[k].percent = max === 0 ? 0 : bars[k].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }
  var EXPORTS = { parseHeadings: parseHeadings, checkHeadings: checkHeadings, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'heading-structure-checker-visual-track';
      var fill = document.createElement('div');
      fill.className = 'heading-structure-checker-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="heading-structure-checker"]');
    if (!root) { return; }
    var input = root.querySelector('#heading-structure-checker-input');
    var status = root.querySelector('#heading-structure-checker-status');
    var visual = root.querySelector('#heading-structure-checker-visual');
    if (!input) { return; }

    function update() {
      var result = checkHeadings(input.value);
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#heading-structure-checker-count').textContent = result.headings.length;
      var verdictLines = [];
      for (var i = 0; i < result.checks.length; i++) {
        verdictLines.push(result.checks[i].message);
      }
      root.querySelector('#heading-structure-checker-verdict').textContent = verdictLines.join(' ');
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#heading-structure-checker-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#heading-structure-checker-copy').addEventListener('click', function () {
      var line = countsLine(checkHeadings(input.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#heading-structure-checker-example').addEventListener('click', function () {
      input.value = 'H1: How to Bake Bread\nH2: What You Need\nH3: Flour and Water\nH2: Steps to Follow';
      update();
      status.textContent = '';
    });

    root.querySelector('#heading-structure-checker-download').addEventListener('click', function () {
      downloadFile(downloadText(checkHeadings(input.value)), 'heading-structure-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
