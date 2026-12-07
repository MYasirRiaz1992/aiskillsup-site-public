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
    return a * d - b * c;
  }

  function inverse2x2(a, b, c, d) {
    if (typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number' || typeof d !== 'number') { return null; }
    if (!isFinite(a) || !isFinite(b) || !isFinite(c) || !isFinite(d)) { return null; }
    var det = determinant2x2(a, b, c, d);
    if (det === 0) { return null; }
    var clean = function (n) { return n === 0 ? 0 : n; };
    return [
      [clean(d / det), clean(-b / det)],
      [clean(-c / det), clean(a / det)]
    ];
  }

  function matrixToText(m) {
    return '[[' + formatNum(m[0][0]) + ', ' + formatNum(m[0][1]) + '], [' + formatNum(m[1][0]) + ', ' + formatNum(m[1][1]) + ']]';
  }

  function inverseSummary(a, b, c, d) {
    var inv = inverse2x2(a, b, c, d);
    if (inv === null) {
      if (determinant2x2(a, b, c, d) === 0) { return 'There is no inverse, because the determinant is 0. Change one of the numbers so the determinant is not 0.'; }
      return 'Type numbers in all four boxes to find the inverse matrix.';
    }
    return 'The inverse is ' + matrixToText(inv) + '. The determinant is ' + formatNum(determinant2x2(a, b, c, d)) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, determinant2x2: determinant2x2, inverse2x2: inverse2x2, matrixToText: matrixToText, inverseSummary: inverseSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="inverse-matrix-calculator"]');
    if (!root) { return; }
    var aField = root.querySelector('#inverse-matrix-calculator-a');
    var bField = root.querySelector('#inverse-matrix-calculator-b');
    var cField = root.querySelector('#inverse-matrix-calculator-c');
    var dField = root.querySelector('#inverse-matrix-calculator-d');
    var result = root.querySelector('#inverse-matrix-calculator-result');
    var status = root.querySelector('#inverse-matrix-calculator-status');
    var visual = root.querySelector('#inverse-matrix-calculator-visual');
    if (!aField || !result) { return; }

    var lastSummary = '';

    function renderVisual(a, b, c, d, inv) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!inv) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the four numbers to see the inverse grid.';
        visual.appendChild(emptyLine);
        return;
      }
      var detLine = document.createElement('p');
      detLine.textContent = 'The determinant is ' + formatNum(determinant2x2(a, b, c, d)) + '. Swap a and d, change the sign of b and c, then divide each number by the determinant.';
      visual.appendChild(detLine);
      var heading = document.createElement('p');
      heading.textContent = 'Inverse matrix';
      visual.appendChild(heading);
      var grid = document.createElement('div');
      grid.className = 'inverse-matrix-calculator-grid';
      grid.setAttribute('role', 'img');
      grid.setAttribute('aria-label', 'Inverse matrix ' + matrixToText(inv));
      for (var r = 0; r < 2; r++) {
        for (var col = 0; col < 2; col++) {
          var cell = document.createElement('div');
          cell.className = 'inverse-matrix-calculator-cell';
          cell.textContent = formatNum(inv[r][col]);
          grid.appendChild(cell);
        }
      }
      visual.appendChild(grid);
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
      var inv = inverse2x2(a, b, c, d);
      if (inv === null) {
        result.textContent = inverseSummary(a, b, c, d);
        lastSummary = '';
        renderVisual(null, null, null, null, null);
        return;
      }
      lastSummary = inverseSummary(a, b, c, d);
      result.textContent = lastSummary;
      renderVisual(a, b, c, d, inv);
    }

    function loadExample() {
      aField.value = '1';
      bField.value = '2';
      cField.value = '3';
      dField.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. The inverse of [[1, 2], [3, 4]] is [[-2, 1], [1.5, -0.5]].'; }
    }

    function clearAll() {
      aField.value = '';
      bField.value = '';
      cField.value = '';
      dField.value = '';
      lastSummary = '';
      result.textContent = 'Type the four numbers to find the inverse matrix.';
      if (status) { status.textContent = ''; }
      renderVisual(null, null, null, null, null);
    }

    aField.addEventListener('input', compute);
    bField.addEventListener('input', compute);
    cField.addEventListener('input', compute);
    dField.addEventListener('input', compute);

    root.querySelector('#inverse-matrix-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#inverse-matrix-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#inverse-matrix-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'inverse-matrix-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#inverse-matrix-calculator-clear').addEventListener('click', clearAll);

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
