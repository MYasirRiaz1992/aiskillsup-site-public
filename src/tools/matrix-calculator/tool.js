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

  function addMatrices(a, b) {
    return [
      [a[0][0] + b[0][0], a[0][1] + b[0][1]],
      [a[1][0] + b[1][0], a[1][1] + b[1][1]]
    ];
  }

  function multiplyMatrices(a, b) {
    return [
      [a[0][0] * b[0][0] + a[0][1] * b[1][0], a[0][0] * b[0][1] + a[0][1] * b[1][1]],
      [a[1][0] * b[0][0] + a[1][1] * b[1][0], a[1][0] * b[0][1] + a[1][1] * b[1][1]]
    ];
  }

  function matrixToText(m) {
    return '[[' + formatNum(m[0][0]) + ', ' + formatNum(m[0][1]) + '], [' + formatNum(m[1][0]) + ', ' + formatNum(m[1][1]) + ']]';
  }

  function matrixSummary(a, b) {
    var sum = addMatrices(a, b);
    var product = multiplyMatrices(a, b);
    return 'Sum: ' + matrixToText(sum) + '. Product: ' + matrixToText(product) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, addMatrices: addMatrices, multiplyMatrices: multiplyMatrices, matrixToText: matrixToText, matrixSummary: matrixSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="matrix-calculator"]');
    if (!root) { return; }
    var ids = ['a11', 'a12', 'a21', 'a22', 'b11', 'b12', 'b21', 'b22'];
    var fields = {};
    for (var k = 0; k < ids.length; k++) {
      fields[ids[k]] = root.querySelector('#matrix-calculator-' + ids[k]);
    }
    var result = root.querySelector('#matrix-calculator-result');
    var status = root.querySelector('#matrix-calculator-status');
    var visual = root.querySelector('#matrix-calculator-visual');
    if (!fields.a11 || !result) { return; }

    var lastSummary = '';

    function renderGrid(title, m) {
      var heading = document.createElement('p');
      heading.textContent = title;
      visual.appendChild(heading);
      var grid = document.createElement('div');
      grid.className = 'matrix-calculator-grid';
      grid.setAttribute('role', 'img');
      grid.setAttribute('aria-label', title + ' ' + matrixToText(m));
      for (var r = 0; r < 2; r++) {
        for (var c = 0; c < 2; c++) {
          var cell = document.createElement('div');
          cell.className = 'matrix-calculator-cell';
          cell.textContent = formatNum(m[r][c]);
          grid.appendChild(cell);
        }
      }
      visual.appendChild(grid);
    }

    function renderVisual(sum, product) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!sum || !product) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the eight numbers to see the result grids.';
        visual.appendChild(emptyLine);
        return;
      }
      renderGrid('Sum', sum);
      renderGrid('Product', product);
    }

    function compute() {
      var vals = [];
      for (var k = 0; k < ids.length; k++) {
        vals.push(parseNum(fields[ids[k]].value));
      }
      var bad = false;
      for (var m = 0; m < vals.length; m++) {
        if (vals[m] === null) { bad = true; }
      }
      if (bad) {
        result.textContent = 'Type numbers in all eight boxes. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderVisual(null, null);
        return;
      }
      var a = [[vals[0], vals[1]], [vals[2], vals[3]]];
      var b = [[vals[4], vals[5]], [vals[6], vals[7]]];
      var sum = addMatrices(a, b);
      var product = multiplyMatrices(a, b);
      lastSummary = matrixSummary(a, b);
      result.textContent = lastSummary;
      renderVisual(sum, product);
    }

    function loadExample() {
      var defaults = ['1', '2', '3', '4', '5', '6', '7', '8'];
      for (var k = 0; k < ids.length; k++) { fields[ids[k]].value = defaults[k]; }
      compute();
      if (status) { status.textContent = 'Example loaded. The sum is [[6, 8], [10, 12]] and the product is [[19, 22], [43, 50]].'; }
    }

    function clearAll() {
      for (var k = 0; k < ids.length; k++) { fields[ids[k]].value = ''; }
      lastSummary = '';
      result.textContent = 'Type the eight numbers to add and multiply the two matrices.';
      if (status) { status.textContent = ''; }
      renderVisual(null, null);
    }

    for (var n = 0; n < ids.length; n++) {
      fields[ids[n]].addEventListener('input', compute);
    }

    root.querySelector('#matrix-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#matrix-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#matrix-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'matrix-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#matrix-calculator-clear').addEventListener('click', clearAll);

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
