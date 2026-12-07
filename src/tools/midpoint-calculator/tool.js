(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNum(text) {
    if (text === '' || text === null || typeof text === 'undefined') { return null; }
    var n = Number(text);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function calcMidpoint(x1, y1, x2, y2) {
    if (x1 == null || y1 == null || x2 == null || y2 == null) { return null; }
    return { x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
  }

  function midpointSummary(x1, y1, x2, y2) {
    var m = calcMidpoint(x1, y1, x2, y2);
    if (!m) { return ''; }
    return 'The midpoint of (' + formatNum(x1) + ', ' + formatNum(y1) + ') and (' + formatNum(x2) + ', ' + formatNum(y2) + ') is (' + formatNum(m.x) + ', ' + formatNum(m.y) + ').';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, calcMidpoint: calcMidpoint, midpointSummary: midpointSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="midpoint-calculator"]');
    if (!root) { return; }
    var x1Field = root.querySelector('#midpoint-calculator-x1');
    var y1Field = root.querySelector('#midpoint-calculator-y1');
    var x2Field = root.querySelector('#midpoint-calculator-x2');
    var y2Field = root.querySelector('#midpoint-calculator-y2');
    var result = root.querySelector('#midpoint-calculator-result');
    var status = root.querySelector('#midpoint-calculator-status');
    var visual = root.querySelector('#midpoint-calculator-visual');
    if (!x1Field || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type two points to see the bars.';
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
        row.className = 'midpoint-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'midpoint-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'midpoint-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var x1 = parseNum(x1Field.value);
      var y1 = parseNum(y1Field.value);
      var x2 = parseNum(x2Field.value);
      var y2 = parseNum(y2Field.value);
      if (x1 == null || y1 == null || x2 == null || y2 == null) {
        result.textContent = 'Type a number in each of the four boxes. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var m = calcMidpoint(x1, y1, x2, y2);
      lastSummary = midpointSummary(x1, y1, x2, y2);
      result.textContent = lastSummary;
      var items = [
        { label: 'Midpoint x', value: m.x },
        { label: 'Midpoint y', value: m.y }
      ];
      renderBars(items);
    }

    function loadExample() {
      x1Field.value = '0';
      y1Field.value = '0';
      x2Field.value = '4';
      y2Field.value = '6';
      compute();
      if (status) { status.textContent = 'Example loaded. The midpoint of (0, 0) and (4, 6) is (2, 3).'; }
    }

    function clearAll() {
      x1Field.value = '';
      y1Field.value = '';
      x2Field.value = '';
      y2Field.value = '';
      lastSummary = '';
      result.textContent = 'Type two points to find the midpoint between them.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    var allInputs = root.querySelectorAll('input');
    for (var k = 0; k < allInputs.length; k++) {
      allInputs[k].addEventListener('input', compute);
    }

    root.querySelector('#midpoint-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#midpoint-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#midpoint-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'midpoint-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#midpoint-calculator-clear').addEventListener('click', clearAll);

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
