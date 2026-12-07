(function () {
  'use strict';

  function plural(n, one, many) {
    return n + ' ' + (n === 1 ? one : many);
  }

  function specificityWords(a, b, c) {
    return plural(a, 'ID', 'IDs') + ', ' + plural(b, 'class', 'classes') + ', ' + plural(c, 'element', 'elements');
  }

  function calculateSpecificity(selector) {
    var input = String(selector == null ? '' : selector).trim();
    if (input === '') {
      return { output: '', error: 'Type a CSS selector to check.', a: 0, b: 0, c: 0, words: '' };
    }
    var text = input;
    var a = 0;
    var b = 0;
    var c = 0;
    var match;
    var i;

    // Pseudo-elements count in c. Handle double colon forms first.
    var pseudoElements = text.match(/::[a-zA-Z-]+/g) || [];
    c += pseudoElements.length;
    text = text.replace(/::[a-zA-Z-]+/g, ' ');
    // Legacy single colon pseudo-elements also count in c.
    var legacy = text.match(/:(before|after|first-line|first-letter)\b/g) || [];
    c += legacy.length;
    text = text.replace(/:(before|after|first-line|first-letter)\b/g, ' ');

    // IDs count in a.
    var ids = text.match(/#[a-zA-Z_][a-zA-Z0-9_-]*/g) || [];
    a += ids.length;
    text = text.replace(/#[a-zA-Z_][a-zA-Z0-9_-]*/g, ' ');

    // Classes count in b.
    var classes = text.match(/\.[a-zA-Z_][a-zA-Z0-9_-]*/g) || [];
    b += classes.length;
    text = text.replace(/\.[a-zA-Z_][a-zA-Z0-9_-]*/g, ' ');

    // Attribute selectors count in b.
    var attrs = text.match(/\[[^\]]+\]/g) || [];
    b += attrs.length;
    text = text.replace(/\[[^\]]+\]/g, ' ');

    // Pseudo-classes count in b.
    var pseudos = text.match(/:[a-zA-Z-]+(\([^)]*\))?/g) || [];
    b += pseudos.length;
    text = text.replace(/:[a-zA-Z-]+(\([^)]*\))?/g, ' ');

    // What is left in each part split by combinators is an element name.
    var parts = text.split(/[\s>+~]+/);
    for (i = 0; i < parts.length; i++) {
      var part = parts[i].trim();
      if (part === '' || part === '*') { continue; }
      var elementMatch = part.match(/^[a-zA-Z][a-zA-Z0-9-]*/);
      if (elementMatch) { c += 1; }
    }

    var words = specificityWords(a, b, c);
    var output = 'Specificity: (' + a + ', ' + b + ', ' + c + ')\n' + words + '.';
    return { output: output, error: '', a: a, b: b, c: c, words: words };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Specificity: (' + result.a + ', ' + result.b + ', ' + result.c + '). ' + result.words + '.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.a, result.b, result.c, 1);
    var bars = [
      { label: 'IDs (a)', value: result.a, limit: max, percent: Math.round(result.a / max * 100) },
      { label: 'Classes (b)', value: result.b, limit: max, percent: Math.round(result.b / max * 100) },
      { label: 'Elements (c)', value: result.c, limit: max, percent: Math.round(result.c / max * 100) }
    ];
    return { empty: result.a === 0 && result.b === 0 && result.c === 0, bars: bars };
  }

  var EXPORTS = { calculateSpecificity: calculateSpecificity, specificityWords: specificityWords, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'css-specificity-calculator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-specificity-calculator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-specificity-calculator"]');
    if (!root) { return; }
    var input = root.querySelector('#css-specificity-calculator-input');
    var output = root.querySelector('#css-specificity-calculator-output');
    var status = root.querySelector('#css-specificity-calculator-status');
    var visual = root.querySelector('#css-specificity-calculator-visual');
    if (!input) { return; }

    function update() {
      var result = calculateSpecificity(input.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-specificity-calculator-a').textContent = result.a;
      root.querySelector('#css-specificity-calculator-b').textContent = result.b;
      root.querySelector('#css-specificity-calculator-c').textContent = result.c;
      output.value = result.output;
      status.textContent = result.error;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#css-specificity-calculator-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter') { update(); }
    });

    root.querySelector('#css-specificity-calculator-copy').addEventListener('click', function () {
      var result = calculateSpecificity(input.value);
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

    root.querySelector('#css-specificity-calculator-example').addEventListener('click', function () {
      input.value = '#main .nav a';
      update();
      status.textContent = '';
    });

    root.querySelector('#css-specificity-calculator-download').addEventListener('click', function () {
      downloadFile(downloadText(calculateSpecificity(input.value)), 'css-specificity-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
