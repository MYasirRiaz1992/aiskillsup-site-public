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

  function solveSystem(a1, b1, c1, a2, b2, c2) {
    var nums = [a1, b1, c1, a2, b2, c2];
    for (var i = 0; i < nums.length; i++) {
      if (typeof nums[i] !== 'number' || !isFinite(nums[i])) { return null; }
    }
    var det = a1 * b2 - a2 * b1;
    if (det === 0) { return null; }
    var x = (c1 * b2 - c2 * b1) / det;
    var y = (a1 * c2 - a2 * c1) / det;
    if (x === 0) { x = 0; }
    if (y === 0) { y = 0; }
    return { x: x, y: y, det: det };
  }

  function solveSystemSummary(a1, b1, c1, a2, b2, c2) {
    var s = solveSystem(a1, b1, c1, a2, b2, c2);
    if (s === null) {
      var det = a1 * b2 - a2 * b1;
      if (det === 0) { return 'There is no single answer, because the two lines are parallel. The determinant is 0, so change one of the numbers.'; }
      return 'Type numbers for all six boxes to solve the two equations.';
    }
    return 'x = ' + formatNum(s.x) + ' and y = ' + formatNum(s.y) + '.';
  }

  function systemSteps(a1, b1, c1, a2, b2, c2) {
    var s = solveSystem(a1, b1, c1, a2, b2, c2);
    if (s === null) { return []; }
    return [
      'Step 1: the determinant is ' + formatNum(a1) + ' times ' + formatNum(b2) + ' minus ' + formatNum(a2) + ' times ' + formatNum(b1) + ', which is ' + formatNum(s.det) + '.',
      'Step 2: x = ' + formatNum(s.x) + '.',
      'Step 3: y = ' + formatNum(s.y) + '.'
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, solveSystem: solveSystem, solveSystemSummary: solveSystemSummary, systemSteps: systemSteps };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="system-of-equations-solver"]');
    if (!root) { return; }
    var ids = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'];
    var fields = {};
    for (var k = 0; k < ids.length; k++) {
      fields[ids[k]] = root.querySelector('#system-of-equations-solver-' + ids[k]);
    }
    var result = root.querySelector('#system-of-equations-solver-result');
    var status = root.querySelector('#system-of-equations-solver-status');
    var visual = root.querySelector('#system-of-equations-solver-visual');
    if (!fields.a1 || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the six numbers to see the steps and the bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var maxAbs = 0;
      for (var i = 0; i < items.length; i++) {
        var v = Math.abs(items[i].value);
        if (v > maxAbs) { maxAbs = v; }
      }
      if (maxAbs === 0) { maxAbs = 1; }
      for (var j = 0; j < items.length; j++) {
        var row = document.createElement('div');
        row.className = 'system-of-equations-solver-bar-row';
        var label = document.createElement('p');
        label.className = 'system-of-equations-solver-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'system-of-equations-solver-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function renderVisual(a1, b1, c1, a2, b2, c2, s) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!s) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the six numbers to see the steps and the bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var steps = systemSteps(a1, b1, c1, a2, b2, c2);
      for (var i = 0; i < steps.length; i++) {
        var line = document.createElement('p');
        line.textContent = steps[i];
        visual.appendChild(line);
      }
      renderBars([{ label: 'x', value: s.x }, { label: 'y', value: s.y }]);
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
        result.textContent = 'Type numbers in all six boxes, for example x + y = 5 and x - y = 1. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderVisual(null, null, null, null, null, null, null);
        return;
      }
      var s = solveSystem(vals[0], vals[1], vals[2], vals[3], vals[4], vals[5]);
      if (s === null) {
        result.textContent = solveSystemSummary(vals[0], vals[1], vals[2], vals[3], vals[4], vals[5]);
        lastSummary = '';
        renderVisual(null, null, null, null, null, null, null);
        return;
      }
      lastSummary = solveSystemSummary(vals[0], vals[1], vals[2], vals[3], vals[4], vals[5]);
      result.textContent = lastSummary;
      renderVisual(vals[0], vals[1], vals[2], vals[3], vals[4], vals[5], s);
    }

    function loadExample() {
      fields.a1.value = '1';
      fields.b1.value = '1';
      fields.c1.value = '5';
      fields.a2.value = '1';
      fields.b2.value = '-1';
      fields.c2.value = '1';
      compute();
      if (status) { status.textContent = 'Example loaded. x + y = 5 and x - y = 1 gives x = 3 and y = 2.'; }
    }

    function clearAll() {
      for (var k = 0; k < ids.length; k++) { fields[ids[k]].value = ''; }
      lastSummary = '';
      result.textContent = 'Type the six numbers to solve the two equations for x and y.';
      if (status) { status.textContent = ''; }
      renderVisual(null, null, null, null, null, null, null);
    }

    for (var n = 0; n < ids.length; n++) {
      fields[ids[n]].addEventListener('input', compute);
    }

    root.querySelector('#system-of-equations-solver-example').addEventListener('click', loadExample);

    root.querySelector('#system-of-equations-solver-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#system-of-equations-solver-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'system-of-equations-solver-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#system-of-equations-solver-clear').addEventListener('click', clearAll);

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
