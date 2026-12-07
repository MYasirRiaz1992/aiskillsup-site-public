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
    if (n < 1 || n > 50 || Math.floor(n) !== n) { return null; }
    return n;
  }

  function geometricSequence(first, ratio, count) {
    if (typeof first !== 'number' || !isFinite(first)) { return null; }
    if (typeof ratio !== 'number' || !isFinite(ratio)) { return null; }
    if (typeof count !== 'number' || !isFinite(count) || count < 1 || count > 50 || Math.floor(count) !== count) { return null; }
    var terms = [];
    for (var i = 0; i < count; i++) { terms.push(first * Math.pow(ratio, i)); }
    var nthTerm = terms[count - 1];
    var sum = 0;
    if (ratio === 1) {
      sum = first * count;
    } else {
      sum = first * (Math.pow(ratio, count) - 1) / (ratio - 1);
    }
    return { terms: terms, nthTerm: nthTerm, sum: sum };
  }

  function geometricSummary(first, ratio, count) {
    var s = geometricSequence(first, ratio, count);
    if (!s) { return ''; }
    var list = [];
    for (var i = 0; i < s.terms.length; i++) { list.push(formatNum(s.terms[i])); }
    return 'The ' + count + 'th term is ' + formatNum(s.nthTerm) + '. The sum of the first ' + count + ' terms is ' + formatNum(s.sum) + '. The terms are ' + list.join(', ') + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseValue: parseValue, parseCount: parseCount, geometricSequence: geometricSequence, geometricSummary: geometricSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="geometric-sequence-calculator"]');
    if (!root) { return; }
    var firstField = root.querySelector('#geometric-sequence-calculator-first');
    var ratioField = root.querySelector('#geometric-sequence-calculator-ratio');
    var countField = root.querySelector('#geometric-sequence-calculator-count');
    var result = root.querySelector('#geometric-sequence-calculator-result');
    var status = root.querySelector('#geometric-sequence-calculator-status');
    var visual = root.querySelector('#geometric-sequence-calculator-visual');
    if (!firstField || !ratioField || !countField || !result) { return; }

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
        row.className = 'geometric-sequence-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'geometric-sequence-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'geometric-sequence-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var first = parseValue(firstField.value);
      var ratio = parseValue(ratioField.value);
      var count = parseCount(countField.value);
      if (first === null || ratio === null || count === null) {
        result.textContent = 'Type the first term, the common ratio and a whole number of terms from 1 to 50. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var s = geometricSequence(first, ratio, count);
      lastSummary = geometricSummary(first, ratio, count);
      result.textContent = lastSummary;
      var items = [];
      for (var i = 0; i < s.terms.length; i++) {
        items.push({ label: 'Term ' + (i + 1), value: s.terms[i] });
      }
      renderBars(items);
    }

    function loadExample() {
      firstField.value = '3';
      ratioField.value = '2';
      countField.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. The 4th term of 3, 6, 12, 24 is 24, and the sum is 45.'; }
    }

    function clearAll() {
      firstField.value = '';
      ratioField.value = '';
      countField.value = '';
      lastSummary = '';
      result.textContent = 'Type the first term, the common ratio and how many terms you want.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    firstField.addEventListener('input', compute);
    ratioField.addEventListener('input', compute);
    countField.addEventListener('input', compute);

    root.querySelector('#geometric-sequence-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#geometric-sequence-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#geometric-sequence-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'geometric-sequence-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#geometric-sequence-calculator-clear').addEventListener('click', clearAll);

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
