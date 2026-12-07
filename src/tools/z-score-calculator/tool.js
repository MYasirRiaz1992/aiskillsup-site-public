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

  function parseSingle(text) {
    if (typeof text !== 'string') { return null; }
    var t = text.replace(/^\s+|\s+$/g, '');
    if (t === '') { return null; }
    var n = Number(t);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function zScore(value, mean, stdDev) {
    if (!isFinite(value) || !isFinite(mean) || !isFinite(stdDev)) { return null; }
    if (stdDev <= 0) { return null; }
    return (value - mean) / stdDev;
  }

  function zScoreSummary(value, mean, stdDev) {
    var z = zScore(value, mean, stdDev);
    if (z === null) { return ''; }
    var words;
    if (z === 0) {
      words = 'The value is exactly the mean.';
    } else if (z > 0) {
      words = 'The value sits ' + formatNum(z) + ' standard deviations above the mean.';
    } else {
      words = 'The value sits ' + formatNum(-z) + ' standard deviations below the mean.';
    }
    return 'The z score is ' + formatNum(z) + '. ' + words;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseSingle: parseSingle, zScore: zScore, zScoreSummary: zScoreSummary };
  }

  if (typeof document === 'undefined') { return; }

  function renderBars(visual, slug, items, emptyText) {
    while (visual.firstChild) { visual.removeChild(visual.firstChild); }
    if (!items || items.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = emptyText;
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
      row.className = slug + '-bar-row';
      var label = document.createElement('p');
      label.className = slug + '-bar-label';
      label.textContent = items[j].label + ': ' + formatNum(items[j].value);
      row.appendChild(label);
      var bar = document.createElement('div');
      bar.className = slug + '-bar';
      bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
      bar.setAttribute('role', 'img');
      bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
      row.appendChild(bar);
      visual.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="z-score-calculator"]');
    if (!root) { return; }
    var valueField = root.querySelector('#z-score-calculator-value');
    var meanField = root.querySelector('#z-score-calculator-mean');
    var stdDevField = root.querySelector('#z-score-calculator-stddev');
    var result = root.querySelector('#z-score-calculator-result');
    var status = root.querySelector('#z-score-calculator-status');
    var visual = root.querySelector('#z-score-calculator-visual');
    if (!valueField || !meanField || !stdDevField || !result) { return; }

    var lastSummary = '';

    function compute() {
      var value = parseSingle(valueField.value);
      var mean = parseSingle(meanField.value);
      var stdDev = parseSingle(stdDevField.value);
      if (value === null || mean === null || stdDev === null || stdDev <= 0) {
        result.textContent = 'Type a value, a mean and a standard deviation, for example 85, 70 and 5. The standard deviation must be more than 0. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars(visual, 'z-score-calculator', [], 'Type a value, a mean and a standard deviation to see the bars.');
        return;
      }
      lastSummary = zScoreSummary(value, mean, stdDev);
      result.textContent = lastSummary;
      renderBars(visual, 'z-score-calculator', [
        { label: 'Value', value: value },
        { label: 'Mean', value: mean }
      ], 'Type a value, a mean and a standard deviation to see the bars.');
    }

    function loadExample() {
      valueField.value = '85';
      meanField.value = '70';
      stdDevField.value = '5';
      compute();
      if (status) { status.textContent = 'Example loaded. A value of 85 with a mean of 70 and a standard deviation of 5 has a z score of 3.'; }
    }

    function clearAll() {
      valueField.value = '';
      meanField.value = '';
      stdDevField.value = '';
      lastSummary = '';
      result.textContent = 'Type a value, a mean and a standard deviation to find the z score.';
      if (status) { status.textContent = ''; }
      renderBars(visual, 'z-score-calculator', [], 'Type a value, a mean and a standard deviation to see the bars.');
    }

    valueField.addEventListener('input', compute);
    meanField.addEventListener('input', compute);
    stdDevField.addEventListener('input', compute);

    root.querySelector('#z-score-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#z-score-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#z-score-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'z-score-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#z-score-calculator-clear').addEventListener('click', clearAll);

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
