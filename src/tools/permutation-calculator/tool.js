(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function permutation(n, r) {
    if (typeof n !== 'number' || !isFinite(n)) { return null; }
    if (typeof r !== 'number' || !isFinite(r)) { return null; }
    if (Math.floor(n) !== n || Math.floor(r) !== r) { return null; }
    if (n < 0 || r < 0) { return null; }
    if (r > n) { return null; }
    var result = 1;
    for (var i = 0; i < r; i++) {
      result = result * (n - i);
    }
    return result;
  }

  function permutationSummary(n, r) {
    var p = permutation(n, r);
    if (p === null) { return ''; }
    return 'P(' + formatNum(n) + ',' + formatNum(r) + ') is ' + formatNum(p) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, permutation: permutation, permutationSummary: permutationSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="permutation-calculator"]');
    if (!root) { return; }
    var nField = root.querySelector('#permutation-calculator-n');
    var rField = root.querySelector('#permutation-calculator-r');
    var result = root.querySelector('#permutation-calculator-result');
    var status = root.querySelector('#permutation-calculator-status');
    var visual = root.querySelector('#permutation-calculator-visual');
    if (!nField || !rField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type n and r to see the bars.';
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
        row.className = 'permutation-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'permutation-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'permutation-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var n = Number(nField.value);
      var r = Number(rField.value);
      if (nField.value === '' || rField.value === '' || !isFinite(n) || !isFinite(r)) {
        result.textContent = 'Type n and r, for example 5 and 2. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (Math.floor(n) !== n || Math.floor(r) !== r) {
        result.textContent = 'Both n and r must be whole numbers.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (n < 0 || r < 0) {
        result.textContent = 'Both n and r must be 0 or more. Negative numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (r > n) {
        result.textContent = 'r must not be larger than n. You cannot order more items than you have.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = permutationSummary(n, r);
      result.textContent = lastSummary;
      renderBars([
        { label: 'n', value: n },
        { label: 'r', value: r },
        { label: 'P(n,r)', value: permutation(n, r) }
      ]);
    }

    function loadExample() {
      nField.value = '5';
      rField.value = '2';
      compute();
      if (status) { status.textContent = 'Example loaded. P(5,2) is 20.'; }
    }

    function clearAll() {
      nField.value = '';
      rField.value = '';
      lastSummary = '';
      result.textContent = 'Type n and r to find the number of permutations.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    nField.addEventListener('input', compute);
    rField.addEventListener('input', compute);

    root.querySelector('#permutation-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#permutation-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#permutation-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'permutation-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#permutation-calculator-clear').addEventListener('click', clearAll);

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
