(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNum(text) {
    if (typeof text !== 'string' || text.trim() === '') { return null; }
    var n = Number(text);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function determinant2x2(a, b, c, d) {
    if (typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number' || typeof d !== 'number') { return null; }
    if (!isFinite(a) || !isFinite(b) || !isFinite(c) || !isFinite(d)) { return null; }
    return a * d - b * c;
  }

  function determinantSummary(a, b, c, d) {
    var det = determinant2x2(a, b, c, d);
    if (det === null) { return 'Type numbers in all four boxes to find the determinant.'; }
    return 'The determinant is ' + formatNum(det) + '.';
  }

  function determinantSteps(a, b, c, d) {
    var det = determinant2x2(a, b, c, d);
    if (det === null) { return []; }
    return [
      'Step 1: ' + formatNum(a) + ' times ' + formatNum(d) + ' is ' + formatNum(a * d) + '.',
      'Step 2: ' + formatNum(b) + ' times ' + formatNum(c) + ' is ' + formatNum(b * c) + '.',
      'Step 3: ' + formatNum(a * d) + ' minus ' + formatNum(b * c) + ' is ' + formatNum(det) + '.'
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, determinant2x2: determinant2x2, determinantSummary: determinantSummary, determinantSteps: determinantSteps };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="determinant-calculator"]');
    if (!root) { return; }
    var aField = root.querySelector('#determinant-calculator-a');
    var bField = root.querySelector('#determinant-calculator-b');
    var cField = root.querySelector('#determinant-calculator-c');
    var dField = root.querySelector('#determinant-calculator-d');
    var result = root.querySelector('#determinant-calculator-result');
    var status = root.querySelector('#determinant-calculator-status');
    var visual = root.querySelector('#determinant-calculator-visual');
    if (!aField || !result) { return; }

    var lastSummary = '';

    function renderVisual(a, b, c, d, det) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (det === null) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the four numbers to see the steps and the bar.';
        visual.appendChild(emptyLine);
        return;
      }
      var steps = determinantSteps(a, b, c, d);
      for (var i = 0; i < steps.length; i++) {
        var line = document.createElement('p');
        line.textContent = steps[i];
        visual.appendChild(line);
      }
      var row = document.createElement('div');
      row.className = 'determinant-calculator-bar-row';
      var label = document.createElement('p');
      label.className = 'determinant-calculator-bar-label';
      label.textContent = 'Determinant: ' + formatNum(det);
      row.appendChild(label);
      var bar = document.createElement('div');
      bar.className = 'determinant-calculator-bar';
      var width = Math.min(100, Math.abs(det) * 10);
      if (det !== 0 && width < 4) { width = 4; }
      bar.style.width = width + '%';
      bar.setAttribute('role', 'img');
      bar.setAttribute('aria-label', 'Determinant ' + formatNum(det));
      row.appendChild(bar);
      visual.appendChild(row);
    }

    function compute() {
      var a = parseNum(aField.value);
      var b = parseNum(bField.value);
      var c = parseNum(cField.value);
      var d = parseNum(dField.value);
      if (a === null || b === null || c === null || d === null) {
        result.textContent = 'Type numbers in all four boxes, for example 1, 2, 3, 4. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderVisual(null, null, null, null, null);
        return;
      }
      var det = determinant2x2(a, b, c, d);
      lastSummary = determinantSummary(a, b, c, d);
      result.textContent = lastSummary;
      renderVisual(a, b, c, d, det);
    }

    function loadExample() {
      aField.value = '1';
      bField.value = '2';
      cField.value = '3';
      dField.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. The determinant of [[1, 2], [3, 4]] is -2.'; }
    }

    function clearAll() {
      aField.value = '';
      bField.value = '';
      cField.value = '';
      dField.value = '';
      lastSummary = '';
      result.textContent = 'Type the four numbers to find the determinant.';
      if (status) { status.textContent = ''; }
      renderVisual(null, null, null, null, null);
    }

    aField.addEventListener('input', compute);
    bField.addEventListener('input', compute);
    cField.addEventListener('input', compute);
    dField.addEventListener('input', compute);

    root.querySelector('#determinant-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#determinant-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#determinant-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'determinant-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#determinant-calculator-clear').addEventListener('click', clearAll);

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
