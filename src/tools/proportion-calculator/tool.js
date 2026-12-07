(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function solveProportion(a, b, c) {
    if (typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number' || !isFinite(a) || !isFinite(b) || !isFinite(c) || a === 0) { return null; }
    return b * c / a;
  }

  function proportionSummary(a, b, c) {
    var x = solveProportion(a, b, c);
    if (x === null) { return ''; }
    return 'In the proportion ' + formatNum(a) + '/' + formatNum(b) + ' = ' + formatNum(c) + '/x, x is ' + formatNum(x) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, solveProportion: solveProportion, proportionSummary: proportionSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="proportion-calculator"]');
    if (!root) { return; }
    var aField = root.querySelector('#proportion-calculator-a');
    var bField = root.querySelector('#proportion-calculator-b');
    var cField = root.querySelector('#proportion-calculator-c');
    var result = root.querySelector('#proportion-calculator-result');
    var status = root.querySelector('#proportion-calculator-status');
    var visual = root.querySelector('#proportion-calculator-visual');
    if (!aField || !bField || !cField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a, b and c to see the bars.';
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
        row.className = 'proportion-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'proportion-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'proportion-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var a = Number(aField.value);
      var b = Number(bField.value);
      var c = Number(cField.value);
      if (aField.value === '' || bField.value === '' || cField.value === '' || !isFinite(a) || !isFinite(b) || !isFinite(c)) {
        result.textContent = 'Type a, b and c, for example 1, 2 and 3.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (a === 0) {
        result.textContent = 'a must not be zero, because the rule divides by a. Type a value for a that is not zero.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var x = solveProportion(a, b, c);
      lastSummary = proportionSummary(a, b, c);
      result.textContent = lastSummary;
      renderBars([
        { label: 'a', value: a },
        { label: 'b', value: b },
        { label: 'c', value: c },
        { label: 'x', value: x }
      ]);
    }

    function loadExample() {
      aField.value = '1';
      bField.value = '2';
      cField.value = '3';
      compute();
      if (status) { status.textContent = 'Example loaded. In 1/2 = 3/x, x is 6.'; }
    }

    function clearAll() {
      aField.value = '';
      bField.value = '';
      cField.value = '';
      lastSummary = '';
      result.textContent = 'Type a, b and c to solve the proportion a over b equals c over x.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    aField.addEventListener('input', compute);
    bField.addEventListener('input', compute);
    cField.addEventListener('input', compute);

    root.querySelector('#proportion-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#proportion-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#proportion-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'proportion-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#proportion-calculator-clear').addEventListener('click', clearAll);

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
