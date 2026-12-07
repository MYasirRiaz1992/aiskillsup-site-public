(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function factorial(n) {
    if (typeof n !== 'number' || !isFinite(n)) { return null; }
    if (Math.floor(n) !== n) { return null; }
    if (n < 0) { return null; }
    if (n > 170) { return null; }
    var result = 1;
    for (var i = 2; i <= n; i++) {
      result = result * i;
    }
    return result;
  }

  function factorialSummary(n) {
    var r = factorial(n);
    if (r === null) { return ''; }
    return formatNum(n) + '! is ' + formatNum(r) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, factorial: factorial, factorialSummary: factorialSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="factorial-calculator"]');
    if (!root) { return; }
    var numberField = root.querySelector('#factorial-calculator-number');
    var result = root.querySelector('#factorial-calculator-result');
    var status = root.querySelector('#factorial-calculator-status');
    var visual = root.querySelector('#factorial-calculator-visual');
    if (!numberField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a whole number to see the bars.';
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
        row.className = 'factorial-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'factorial-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'factorial-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var n = Number(numberField.value);
      if (numberField.value === '' || !isFinite(n)) {
        result.textContent = 'Type a whole number, for example 5. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (Math.floor(n) !== n) {
        result.textContent = 'The number must be a whole number. A factorial is only defined for whole numbers.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (n < 0) {
        result.textContent = 'The number must not be negative. A factorial is only defined for 0 and positive whole numbers.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (n > 170) {
        result.textContent = 'The number must be 170 or less. Above 170 the answer is too large for a browser number and becomes Infinity.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = factorialSummary(n);
      result.textContent = lastSummary;
      renderBars([
        { label: 'Number', value: n },
        { label: 'Factorial', value: factorial(n) }
      ]);
    }

    function loadExample() {
      numberField.value = '5';
      compute();
      if (status) { status.textContent = 'Example loaded. 5! is 120.'; }
    }

    function clearAll() {
      numberField.value = '';
      lastSummary = '';
      result.textContent = 'Type a whole number to find its factorial.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numberField.addEventListener('input', compute);

    root.querySelector('#factorial-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#factorial-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#factorial-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'factorial-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#factorial-calculator-clear').addEventListener('click', clearAll);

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
