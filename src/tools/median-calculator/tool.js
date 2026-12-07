(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNumberList(text) {
    if (typeof text !== 'string') { return null; }
    var parts = text.split(/[\s,]+/);
    var values = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] === '') { continue; }
      var n = Number(parts[i]);
      if (!isFinite(n)) { return null; }
      values.push(n);
    }
    if (values.length === 0) { return null; }
    return values;
  }

  function median(values) {
    if (!values || values.length === 0) { return null; }
    var sorted = values.slice().sort(function (a, b) { return a - b; });
    var mid = Math.floor(sorted.length / 2);
    if (sorted.length % 2 === 1) { return sorted[mid]; }
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }

  function medianSummary(values) {
    var m = median(values);
    if (m === null) { return ''; }
    return 'The median of ' + values.length + ' numbers is ' + formatNum(m) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNumberList: parseNumberList, median: median, medianSummary: medianSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="median-calculator"]');
    if (!root) { return; }
    var numbersField = root.querySelector('#median-calculator-numbers');
    var result = root.querySelector('#median-calculator-result');
    var status = root.querySelector('#median-calculator-status');
    var visual = root.querySelector('#median-calculator-visual');
    if (!numbersField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a list of numbers to see the bars.';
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
        row.className = 'median-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'median-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'median-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var values = parseNumberList(numbersField.value);
      if (!values) {
        result.textContent = 'Type a list of numbers split by commas or spaces, for example 1, 3, 5. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var sorted = values.slice().sort(function (a, b) { return a - b; });
      lastSummary = medianSummary(values);
      result.textContent = lastSummary;
      var items = [];
      for (var i = 0; i < sorted.length; i++) {
        items.push({ label: 'Value ' + (i + 1), value: sorted[i] });
      }
      renderBars(items);
    }

    function loadExample() {
      numbersField.value = '1, 3, 5';
      compute();
      if (status) { status.textContent = 'Example loaded. The median of 1, 3, 5 is 3.'; }
    }

    function clearAll() {
      numbersField.value = '';
      lastSummary = '';
      result.textContent = 'Type a list of numbers to find the median.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numbersField.addEventListener('input', compute);

    root.querySelector('#median-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#median-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#median-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'median-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#median-calculator-clear').addEventListener('click', clearAll);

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
