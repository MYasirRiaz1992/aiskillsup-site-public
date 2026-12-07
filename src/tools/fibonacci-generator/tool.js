(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseCount(text) {
    if (typeof text !== 'string') { return null; }
    var trimmed = text.replace(/^\s+|\s+$/g, '');
    if (trimmed === '') { return null; }
    var n = Number(trimmed);
    if (!isFinite(n)) { return null; }
    if (n < 1 || n > 50 || Math.floor(n) !== n) { return null; }
    return n;
  }

  function fibonacciList(count) {
    if (typeof count !== 'number' || !isFinite(count) || count < 1 || count > 50 || Math.floor(count) !== count) { return null; }
    var terms = [];
    for (var i = 0; i < count; i++) {
      if (i === 0) { terms.push(0); }
      else if (i === 1) { terms.push(1); }
      else { terms.push(terms[i - 1] + terms[i - 2]); }
    }
    return { terms: terms, nthTerm: terms[count - 1] };
  }

  function fibonacciSummary(count) {
    var s = fibonacciList(count);
    if (!s) { return ''; }
    var list = [];
    for (var i = 0; i < s.terms.length; i++) { list.push(formatNum(s.terms[i])); }
    return 'The first ' + count + ' Fibonacci numbers are ' + list.join(', ') + '. The ' + count + 'th term is ' + formatNum(s.nthTerm) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseCount: parseCount, fibonacciList: fibonacciList, fibonacciSummary: fibonacciSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="fibonacci-generator"]');
    if (!root) { return; }
    var countField = root.querySelector('#fibonacci-generator-count');
    var result = root.querySelector('#fibonacci-generator-result');
    var status = root.querySelector('#fibonacci-generator-status');
    var visual = root.querySelector('#fibonacci-generator-visual');
    if (!countField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a number of terms to see the bars.';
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
        row.className = 'fibonacci-generator-bar-row';
        var label = document.createElement('p');
        label.className = 'fibonacci-generator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'fibonacci-generator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var count = parseCount(countField.value);
      if (count === null) {
        result.textContent = 'Type a whole number of terms from 1 to 50. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var s = fibonacciList(count);
      lastSummary = fibonacciSummary(count);
      result.textContent = lastSummary;
      var items = [];
      for (var i = 0; i < s.terms.length; i++) {
        items.push({ label: 'Term ' + (i + 1), value: s.terms[i] });
      }
      renderBars(items);
    }

    function loadExample() {
      countField.value = '8';
      compute();
      if (status) { status.textContent = 'Example loaded. The first 8 Fibonacci numbers are 0, 1, 1, 2, 3, 5, 8, 13.'; }
    }

    function clearAll() {
      countField.value = '';
      lastSummary = '';
      result.textContent = 'Type how many Fibonacci terms you want.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    countField.addEventListener('input', compute);

    root.querySelector('#fibonacci-generator-example').addEventListener('click', loadExample);

    root.querySelector('#fibonacci-generator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#fibonacci-generator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'fibonacci-generator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#fibonacci-generator-clear').addEventListener('click', clearAll);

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
