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

  function solveLinear(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number' || !isFinite(a) || !isFinite(b)) { return null; }
    if (a === 0) { return null; }
    var x = -b / a;
    return x === 0 ? 0 : x;
  }

  function solveLinearSummary(a, b) {
    var x = solveLinear(a, b);
    if (x === null) {
      if (a === 0) { return 'There is no single answer when a is 0, because the x term is gone. Type a number other than 0 for a.'; }
      return 'Type numbers for a and b to solve the equation.';
    }
    return 'x = ' + formatNum(x) + '.';
  }

  function linearSteps(a, b) {
    var x = solveLinear(a, b);
    if (x === null) { return []; }
    return [
      'Step 1: ' + formatNum(a) + 'x + ' + formatNum(b) + ' = 0.',
      'Step 2: ' + formatNum(a) + 'x = ' + formatNum(-b) + '.',
      'Step 3: x = ' + formatNum(-b) + ' divided by ' + formatNum(a) + ', which is ' + formatNum(x) + '.'
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, solveLinear: solveLinear, solveLinearSummary: solveLinearSummary, linearSteps: linearSteps };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="linear-equation-solver"]');
    if (!root) { return; }
    var aField = root.querySelector('#linear-equation-solver-a');
    var bField = root.querySelector('#linear-equation-solver-b');
    var result = root.querySelector('#linear-equation-solver-result');
    var status = root.querySelector('#linear-equation-solver-status');
    var visual = root.querySelector('#linear-equation-solver-visual');
    if (!aField || !bField || !result) { return; }

    var lastSummary = '';

    function renderVisual(a, b, x) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (x === null) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a and b to see the steps and the bar.';
        visual.appendChild(emptyLine);
        return;
      }
      var steps = linearSteps(a, b);
      for (var i = 0; i < steps.length; i++) {
        var line = document.createElement('p');
        line.textContent = steps[i];
        visual.appendChild(line);
      }
      var row = document.createElement('div');
      row.className = 'linear-equation-solver-bar-row';
      var label = document.createElement('p');
      label.className = 'linear-equation-solver-bar-label';
      label.textContent = 'x: ' + formatNum(x);
      row.appendChild(label);
      var bar = document.createElement('div');
      bar.className = 'linear-equation-solver-bar';
      var width = Math.min(100, Math.abs(x) * 10);
      if (x !== 0 && width < 4) { width = 4; }
      bar.style.width = width + '%';
      bar.setAttribute('role', 'img');
      bar.setAttribute('aria-label', 'x ' + formatNum(x));
      row.appendChild(bar);
      visual.appendChild(row);
    }

    function compute() {
      var a = parseNum(aField.value);
      var b = parseNum(bField.value);
      if (a === null || b === null) {
        result.textContent = 'Type numbers for a and b, for example a is 2 and b is 4. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderVisual(null, null, null);
        return;
      }
      if (a === 0) {
        result.textContent = solveLinearSummary(a, b);
        lastSummary = '';
        renderVisual(null, null, null);
        return;
      }
      var x = solveLinear(a, b);
      lastSummary = solveLinearSummary(a, b);
      result.textContent = lastSummary;
      renderVisual(a, b, x);
    }

    function loadExample() {
      aField.value = '2';
      bField.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. 2x + 4 = 0 gives x = -2.'; }
    }

    function clearAll() {
      aField.value = '';
      bField.value = '';
      lastSummary = '';
      result.textContent = 'Type a and b to solve ax plus b equals 0 for x.';
      if (status) { status.textContent = ''; }
      renderVisual(null, null, null);
    }

    aField.addEventListener('input', compute);
    bField.addEventListener('input', compute);

    root.querySelector('#linear-equation-solver-example').addEventListener('click', loadExample);

    root.querySelector('#linear-equation-solver-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#linear-equation-solver-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'linear-equation-solver-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#linear-equation-solver-clear').addEventListener('click', clearAll);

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
