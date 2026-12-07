(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function gcd(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') { return null; }
    if (!isFinite(a) || !isFinite(b)) { return null; }
    if (Math.floor(a) !== a || Math.floor(b) !== b) { return null; }
    if (a === 0 && b === 0) { return null; }
    var x = Math.abs(a);
    var y = Math.abs(b);
    while (y !== 0) {
      var t = y;
      y = x % y;
      x = t;
    }
    return x;
  }

  function lcm(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') { return null; }
    if (!isFinite(a) || !isFinite(b)) { return null; }
    if (Math.floor(a) !== a || Math.floor(b) !== b) { return null; }
    if (a === 0 || b === 0) { return null; }
    var g = gcd(a, b);
    if (g === null) { return null; }
    return Math.abs(a * b) / g;
  }

  function lcmSummary(a, b) {
    var value = lcm(a, b);
    if (value === null) { return ''; }
    return 'The LCM of ' + formatNum(a) + ' and ' + formatNum(b) + ' is ' + formatNum(value) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, gcd: gcd, lcm: lcm, lcmSummary: lcmSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="lcm-calculator"]');
    if (!root) { return; }
    var firstField = root.querySelector('#lcm-calculator-first');
    var secondField = root.querySelector('#lcm-calculator-second');
    var result = root.querySelector('#lcm-calculator-result');
    var status = root.querySelector('#lcm-calculator-status');
    var visual = root.querySelector('#lcm-calculator-visual');
    if (!firstField || !secondField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type two whole numbers to see the bars.';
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
        row.className = 'lcm-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'lcm-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'lcm-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var firstText = firstField.value;
      var secondText = secondField.value;
      if (firstText === '' || secondText === '') {
        result.textContent = 'Type two whole numbers. Both boxes need a number.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var a = Number(firstText);
      var b = Number(secondText);
      if (!isFinite(a) || !isFinite(b) || Math.floor(a) !== a || Math.floor(b) !== b) {
        result.textContent = 'Type whole numbers only. Decimals and words cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (a === 0 || b === 0) {
        result.textContent = 'Neither number can be 0. The LCM with 0 is not defined.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var value = lcm(a, b);
      lastSummary = lcmSummary(a, b);
      result.textContent = lastSummary;
      renderBars([
        { label: 'First number', value: Math.abs(a) },
        { label: 'Second number', value: Math.abs(b) },
        { label: 'LCM', value: value }
      ]);
    }

    function loadExample() {
      firstField.value = '4';
      secondField.value = '6';
      compute();
      if (status) { status.textContent = 'Example loaded. The LCM of 4 and 6 is 12.'; }
    }

    function clearAll() {
      firstField.value = '';
      secondField.value = '';
      lastSummary = '';
      result.textContent = 'Type two whole numbers to find their LCM.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    firstField.addEventListener('input', compute);
    secondField.addEventListener('input', compute);

    root.querySelector('#lcm-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#lcm-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#lcm-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'lcm-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#lcm-calculator-clear').addEventListener('click', clearAll);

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
