(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNum(text) {
    if (typeof text !== 'string') { return null; }
    if (text.trim() === '') { return null; }
    var n = Number(text);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function triangleArea(base, height) {
    if (typeof base !== 'number' || typeof height !== 'number') { return null; }
    if (!isFinite(base) || !isFinite(height)) { return null; }
    if (base <= 0 || height <= 0) { return null; }
    return 0.5 * base * height;
  }

  function trianglePerimeter(a, b, c) {
    if (typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number') { return null; }
    if (!isFinite(a) || !isFinite(b) || !isFinite(c)) { return null; }
    if (a <= 0 || b <= 0 || c <= 0) { return null; }
    return a + b + c;
  }

  function triangleSummary(base, height, a, b, c) {
    var area = triangleArea(base, height);
    if (area === null) { return ''; }
    var line = 'With base ' + formatNum(base) + ' and height ' + formatNum(height) + ', the area is ' + formatNum(area) + '.';
    var perimeter = trianglePerimeter(a, b, c);
    if (perimeter !== null) {
      line += ' With sides ' + formatNum(a) + ', ' + formatNum(b) + ' and ' + formatNum(c) + ', the perimeter is ' + formatNum(perimeter) + '.';
    }
    return line;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, triangleArea: triangleArea, trianglePerimeter: trianglePerimeter, triangleSummary: triangleSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="triangle-calculator"]');
    if (!root) { return; }
    var baseField = root.querySelector('#triangle-calculator-base');
    var heightField = root.querySelector('#triangle-calculator-height');
    var sideAField = root.querySelector('#triangle-calculator-side-a');
    var sideBField = root.querySelector('#triangle-calculator-side-b');
    var sideCField = root.querySelector('#triangle-calculator-side-c');
    var result = root.querySelector('#triangle-calculator-result');
    var status = root.querySelector('#triangle-calculator-status');
    var visual = root.querySelector('#triangle-calculator-visual');
    if (!baseField || !heightField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the base and height to see the bars.';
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
        row.className = 'triangle-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'triangle-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'triangle-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var base = parseNum(baseField.value);
      var height = parseNum(heightField.value);
      var a = parseNum(sideAField.value);
      var b = parseNum(sideBField.value);
      var c = parseNum(sideCField.value);
      if (base === null || height === null || base <= 0 || height <= 0) {
        result.textContent = 'Type a base and a height that are above 0, for example 10 and 5. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = triangleSummary(base, height, a, b, c);
      result.textContent = lastSummary;
      var items = [
        { label: 'Base', value: base },
        { label: 'Height', value: height },
        { label: 'Area', value: triangleArea(base, height) }
      ];
      var perimeter = trianglePerimeter(a, b, c);
      if (perimeter !== null) {
        items.push({ label: 'Perimeter', value: perimeter });
      }
      renderBars(items);
    }

    function loadExample() {
      baseField.value = '10';
      heightField.value = '5';
      sideAField.value = '3';
      sideBField.value = '4';
      sideCField.value = '5';
      compute();
      if (status) { status.textContent = 'Example loaded. With base 10 and height 5, the area is 25. With sides 3, 4 and 5, the perimeter is 12.'; }
    }

    function clearAll() {
      baseField.value = '';
      heightField.value = '';
      sideAField.value = '';
      sideBField.value = '';
      sideCField.value = '';
      lastSummary = '';
      result.textContent = 'Type the base and height of a triangle to find its area.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    baseField.addEventListener('input', compute);
    heightField.addEventListener('input', compute);
    sideAField.addEventListener('input', compute);
    sideBField.addEventListener('input', compute);
    sideCField.addEventListener('input', compute);

    root.querySelector('#triangle-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#triangle-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#triangle-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'triangle-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#triangle-calculator-clear').addEventListener('click', clearAll);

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
