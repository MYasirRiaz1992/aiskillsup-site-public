(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseValue(text) {
    if (typeof text !== 'string') { return null; }
    var trimmed = text.replace(/^\s+|\s+$/g, '');
    if (trimmed === '') { return null; }
    var n = Number(trimmed);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function parseCount(text) {
    var n = parseValue(text);
    if (n === null) { return null; }
    if (n < 1 || n > 100 || Math.floor(n) !== n) { return null; }
    return n;
  }

  function arithmeticSequence(first, diff, count) {
    if (typeof first !== 'number' || !isFinite(first)) { return null; }
    if (typeof diff !== 'number' || !isFinite(diff)) { return null; }
    if (typeof count !== 'number' || !isFinite(count) || count < 1 || count > 100 || Math.floor(count) !== count) { return null; }
    var terms = [];
    for (var i = 0; i < count; i++) { terms.push(first + i * diff); }
    var nthTerm = terms[count - 1];
    var sum = count / 2 * (2 * first + (count - 1) * diff);
    return { terms: terms, nthTerm: nthTerm, sum: sum };
  }

  function arithmeticSummary(first, diff, count) {
    var s = arithmeticSequence(first, diff, count);
    if (!s) { return ''; }
    var list = [];
    for (var i = 0; i < s.terms.length; i++) { list.push(formatNum(s.terms[i])); }
    return 'The ' + count + 'th term is ' + formatNum(s.nthTerm) + '. The sum of the first ' + count + ' terms is ' + formatNum(s.sum) + '. The terms are ' + list.join(', ') + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseValue: parseValue, parseCount: parseCount, arithmeticSequence: arithmeticSequence, arithmeticSummary: arithmeticSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="arithmetic-sequence-calculator"]');
    if (!root) { return; }
    var firstField = root.querySelector('#arithmetic-sequence-calculator-first');
    var diffField = root.querySelector('#arithmetic-sequence-calculator-difference');
    var countField = root.querySelector('#arithmetic-sequence-calculator-count');
    var result = root.querySelector('#arithmetic-sequence-calculator-result');
    var status = root.querySelector('#arithmetic-sequence-calculator-status');
    var visual = root.querySelector('#arithmetic-sequence-calculator-visual');
    if (!firstField || !diffField || !countField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type your values to see the bars.';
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
        row.className = 'arithmetic-sequence-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'arithmetic-sequence-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'arithmetic-sequence-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var first = parseValue(firstField.value);
      var diff = parseValue(diffField.value);
      var count = parseCount(countField.value);
      if (first === null || diff === null || count === null) {
        result.textContent = 'Type the first term, the common difference and a whole number of terms from 1 to 100. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var s = arithmeticSequence(first, diff, count);
      lastSummary = arithmeticSummary(first, diff, count);
      result.textContent = lastSummary;
      var items = [];
      for (var i = 0; i < s.terms.length; i++) {
        items.push({ label: 'Term ' + (i + 1), value: s.terms[i] });
      }
      renderBars(items);
    }

    function loadExample() {
      firstField.value = '2';
      diffField.value = '3';
      countField.value = '5';
      compute();
      if (status) { status.textContent = 'Example loaded. The 5th term of 2, 5, 8, 11, 14 is 14, and the sum is 40.'; }
    }

    function clearAll() {
      firstField.value = '';
      diffField.value = '';
      countField.value = '';
      lastSummary = '';
      result.textContent = 'Type the first term, the common difference and how many terms you want.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    firstField.addEventListener('input', compute);
    diffField.addEventListener('input', compute);
    countField.addEventListener('input', compute);

    root.querySelector('#arithmetic-sequence-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#arithmetic-sequence-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#arithmetic-sequence-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'arithmetic-sequence-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#arithmetic-sequence-calculator-clear').addEventListener('click', clearAll);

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
