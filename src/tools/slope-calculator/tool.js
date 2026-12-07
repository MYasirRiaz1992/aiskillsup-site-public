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

  function calcSlope(x1, y1, x2, y2) {
    if (x1 == null || y1 == null || x2 == null || y2 == null) { return null; }
    if (x1 === x2 && y1 === y2) { return null; }
    if (x1 === x2) { return { vertical: true }; }
    var m = (y2 - y1) / (x2 - x1);
    var b = y1 - m * x1;
    return { vertical: false, slope: m, intercept: b };
  }

  function slopeSummary(x1, y1, x2, y2) {
    var s = calcSlope(x1, y1, x2, y2);
    if (!s) { return ''; }
    if (s.vertical) {
      return 'The line through (' + formatNum(x1) + ', ' + formatNum(y1) + ') and (' + formatNum(x2) + ', ' + formatNum(y2) + ') is vertical, so the slope is not defined. The line is x = ' + formatNum(x1) + '.';
    }
    var line = 'y = ' + formatNum(s.slope) + 'x';
    if (s.intercept > 0) { line += ' + ' + formatNum(s.intercept); }
    if (s.intercept < 0) { line += ' - ' + formatNum(Math.abs(s.intercept)); }
    return 'The slope between (' + formatNum(x1) + ', ' + formatNum(y1) + ') and (' + formatNum(x2) + ', ' + formatNum(y2) + ') is ' + formatNum(s.slope) + '. The line equation is ' + line + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, calcSlope: calcSlope, slopeSummary: slopeSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="slope-calculator"]');
    if (!root) { return; }
    var x1Field = root.querySelector('#slope-calculator-x1');
    var y1Field = root.querySelector('#slope-calculator-y1');
    var x2Field = root.querySelector('#slope-calculator-x2');
    var y2Field = root.querySelector('#slope-calculator-y2');
    var result = root.querySelector('#slope-calculator-result');
    var status = root.querySelector('#slope-calculator-status');
    var visual = root.querySelector('#slope-calculator-visual');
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
        row.className = 'slope-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'slope-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'slope-calculator-bar';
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
      if (x1 === x2 && y1 === y2) {
        result.textContent = 'The two points are the same, so there is no line and no slope. Type a second point that is different from the first.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = slopeSummary(x1, y1, x2, y2);
      result.textContent = lastSummary;
      var s = calcSlope(x1, y1, x2, y2);
      var items = [
        { label: 'x1', value: x1 },
        { label: 'y1', value: y1 },
        { label: 'x2', value: x2 },
        { label: 'y2', value: y2 }
      ];
      if (s && !s.vertical) { items.push({ label: 'Slope', value: s.slope }); }
      renderBars(items);
    }

    function loadExample() {
      x1Field.value = '0';
      y1Field.value = '0';
      x2Field.value = '2';
      y2Field.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. The slope between (0, 0) and (2, 4) is 2.'; }
    }

    function clearAll() {
      x1Field.value = '';
      y1Field.value = '';
      x2Field.value = '';
      y2Field.value = '';
      lastSummary = '';
      result.textContent = 'Type two points to find the slope.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    var allInputs = root.querySelectorAll('input');
    for (var k = 0; k < allInputs.length; k++) {
      allInputs[k].addEventListener('input', compute);
    }

    root.querySelector('#slope-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#slope-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#slope-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'slope-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#slope-calculator-clear').addEventListener('click', clearAll);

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
