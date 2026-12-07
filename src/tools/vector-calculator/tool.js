(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNumber(text) {
    if (typeof text !== 'string') { return null; }
    var t = text.trim();
    if (t === '') { return null; }
    var n = Number(t);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function vectorAdd(a, b) {
    return { x: a.x + b.x, y: a.y + b.y };
  }

  function vectorDot(a, b) {
    return a.x * b.x + a.y * b.y;
  }

  function vectorLength(v) {
    return Math.sqrt(v.x * v.x + v.y * v.y);
  }

  function formatVector(v) {
    return '(' + formatNum(v.x) + ', ' + formatNum(v.y) + ')';
  }

  function vectorSummary(a, b) {
    var sum = vectorAdd(a, b);
    return 'The sum is ' + formatVector(sum) + '. The dot product is ' + formatNum(vectorDot(a, b)) + '. The length of the first vector is ' + formatNum(vectorLength(a)) + ' and the length of the second vector is ' + formatNum(vectorLength(b)) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNumber: parseNumber, vectorAdd: vectorAdd, vectorDot: vectorDot, vectorLength: vectorLength, formatVector: formatVector, vectorSummary: vectorSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="vector-calculator"]');
    if (!root) { return; }
    var axField = root.querySelector('#vector-calculator-ax');
    var ayField = root.querySelector('#vector-calculator-ay');
    var bxField = root.querySelector('#vector-calculator-bx');
    var byField = root.querySelector('#vector-calculator-by');
    var result = root.querySelector('#vector-calculator-result');
    var status = root.querySelector('#vector-calculator-status');
    var visual = root.querySelector('#vector-calculator-visual');
    if (!axField || !ayField || !bxField || !byField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the parts of two vectors to see the bars.';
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
        row.className = 'vector-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'vector-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'vector-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var ax = parseNumber(axField.value);
      var ay = parseNumber(ayField.value);
      var bx = parseNumber(bxField.value);
      var by = parseNumber(byField.value);
      if (ax === null || ay === null || bx === null || by === null) {
        result.textContent = 'Type a number in every box. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var a = { x: ax, y: ay };
      var b = { x: bx, y: by };
      lastSummary = vectorSummary(a, b);
      result.textContent = lastSummary;
      renderBars([
        { label: 'Length of first vector', value: vectorLength(a) },
        { label: 'Length of second vector', value: vectorLength(b) },
        { label: 'Length of sum', value: vectorLength(vectorAdd(a, b)) },
        { label: 'Dot product', value: vectorDot(a, b) }
      ]);
    }

    function loadExample() {
      axField.value = '1';
      ayField.value = '2';
      bxField.value = '3';
      byField.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. (1, 2) + (3, 4) is (4, 6) and the dot product is 11.'; }
    }

    function clearAll() {
      axField.value = '';
      ayField.value = '';
      bxField.value = '';
      byField.value = '';
      lastSummary = '';
      result.textContent = 'Type the parts of two vectors to add them and find the dot product.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    axField.addEventListener('input', compute);
    ayField.addEventListener('input', compute);
    bxField.addEventListener('input', compute);
    byField.addEventListener('input', compute);

    root.querySelector('#vector-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#vector-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#vector-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'vector-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#vector-calculator-clear').addEventListener('click', clearAll);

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
