(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function nthRoot(x, n) {
    if (typeof x !== 'number' || !isFinite(x)) { return null; }
    if (typeof n !== 'number' || !isFinite(n)) { return null; }
    if (Math.floor(n) !== n) { return null; }
    if (n < 2) { return null; }
    if (x < 0 && n % 2 === 0) { return null; }
    if (x === 0) { return 0; }
    var sign = x < 0 ? -1 : 1;
    return sign * Math.pow(Math.abs(x), 1 / n);
  }

  function nthRootSummary(x, n) {
    var r = nthRoot(x, n);
    if (r === null) { return ''; }
    return 'The ' + n + 'th root of ' + formatNum(x) + ' is ' + formatNum(r) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, nthRoot: nthRoot, nthRootSummary: nthRootSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="nth-root-calculator"]');
    if (!root) { return; }
    var numberField = root.querySelector('#nth-root-calculator-number');
    var degreeField = root.querySelector('#nth-root-calculator-degree');
    var result = root.querySelector('#nth-root-calculator-result');
    var status = root.querySelector('#nth-root-calculator-status');
    var visual = root.querySelector('#nth-root-calculator-visual');
    if (!numberField || !degreeField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a number and a root degree to see the bars.';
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
        row.className = 'nth-root-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'nth-root-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'nth-root-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var x = Number(numberField.value);
      var n = Number(degreeField.value);
      if (numberField.value === '' || degreeField.value === '' || !isFinite(x) || !isFinite(n)) {
        result.textContent = 'Type a number and a root degree, for example 81 and 4. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (Math.floor(n) !== n || n < 2) {
        result.textContent = 'The root degree must be a whole number of 2 or more.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (x < 0 && n % 2 === 0) {
        result.textContent = 'An even root of a negative number is not a real number. Use an odd root degree, or a positive number.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = nthRootSummary(x, n);
      result.textContent = lastSummary;
      renderBars([
        { label: 'Number', value: x },
        { label: n + 'th root', value: nthRoot(x, n) }
      ]);
    }

    function loadExample() {
      numberField.value = '81';
      degreeField.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. The 4th root of 81 is 3.'; }
    }

    function clearAll() {
      numberField.value = '';
      degreeField.value = '';
      lastSummary = '';
      result.textContent = 'Type a number and a root degree to find the nth root.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numberField.addEventListener('input', compute);
    degreeField.addEventListener('input', compute);

    root.querySelector('#nth-root-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#nth-root-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#nth-root-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'nth-root-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#nth-root-calculator-clear').addEventListener('click', clearAll);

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
