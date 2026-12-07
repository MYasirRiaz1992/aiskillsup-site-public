(function () {
  'use strict';

  function gcd(a, b) {
    var x = Math.abs(a);
    var y = Math.abs(b);
    while (y !== 0) {
      var t = y;
      y = x % y;
      x = t;
    }
    return x;
  }

  function countDecimals(n) {
    var s = String(n);
    var i = s.indexOf('.');
    return i < 0 ? 0 : s.length - i - 1;
  }

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function simplifyRatio(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number' || !isFinite(a) || !isFinite(b) || a === 0 || b === 0) { return null; }
    var scale = Math.pow(10, Math.max(countDecimals(a), countDecimals(b)));
    var x = Math.round(a * scale);
    var y = Math.round(b * scale);
    var g = gcd(x, y);
    if (g === 0) { return null; }
    return { first: x / g, second: y / g };
  }

  function ratioSummary(a, b) {
    var r = simplifyRatio(a, b);
    if (!r) { return ''; }
    return 'The ratio ' + formatNum(a) + ':' + formatNum(b) + ' simplifies to ' + r.first + ':' + r.second + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gcd: gcd, countDecimals: countDecimals, formatNum: formatNum, simplifyRatio: simplifyRatio, ratioSummary: ratioSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="ratio-calculator"]');
    if (!root) { return; }
    var firstField = root.querySelector('#ratio-calculator-first');
    var secondField = root.querySelector('#ratio-calculator-second');
    var result = root.querySelector('#ratio-calculator-result');
    var status = root.querySelector('#ratio-calculator-status');
    var visual = root.querySelector('#ratio-calculator-visual');
    if (!firstField || !secondField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type two numbers to see the bars.';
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
        row.className = 'ratio-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'ratio-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'ratio-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var a = Number(firstField.value);
      var b = Number(secondField.value);
      if (firstField.value === '' || secondField.value === '' || !isFinite(a) || !isFinite(b)) {
        result.textContent = 'Type two numbers, for example 12 and 18.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (a === 0 || b === 0) {
        result.textContent = 'Both numbers must not be zero. Type two numbers that are not zero, for example 12 and 18.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var r = simplifyRatio(a, b);
      lastSummary = ratioSummary(a, b);
      result.textContent = lastSummary;
      renderBars([
        { label: 'First number', value: a },
        { label: 'Second number', value: b },
        { label: 'Simplified first', value: r.first },
        { label: 'Simplified second', value: r.second }
      ]);
    }

    function loadExample() {
      firstField.value = '12';
      secondField.value = '18';
      compute();
      if (status) { status.textContent = 'Example loaded. The ratio 12:18 simplifies to 2:3.'; }
    }

    function clearAll() {
      firstField.value = '';
      secondField.value = '';
      lastSummary = '';
      result.textContent = 'Type two numbers to simplify their ratio.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    firstField.addEventListener('input', compute);
    secondField.addEventListener('input', compute);

    root.querySelector('#ratio-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#ratio-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#ratio-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'ratio-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#ratio-calculator-clear').addEventListener('click', clearAll);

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
