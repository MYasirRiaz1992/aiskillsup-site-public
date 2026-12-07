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

  function zForConfidence(level) {
    if (level === 90) { return 1.645; }
    if (level === 95) { return 1.96; }
    if (level === 99) { return 2.576; }
    return null;
  }

  function confidenceInterval(mean, stdDev, size, level) {
    if (!isFinite(mean) || !isFinite(stdDev) || !isFinite(size)) { return null; }
    if (stdDev < 0 || size <= 0) { return null; }
    var z = zForConfidence(level);
    if (z === null) { return null; }
    var margin = z * stdDev / Math.sqrt(size);
    return { level: level, z: z, margin: margin, lower: mean - margin, upper: mean + margin, mean: mean };
  }

  function confidenceIntervalSummary(mean, stdDev, size, level) {
    var c = confidenceInterval(mean, stdDev, size, level);
    if (!c) { return ''; }
    return 'The ' + level + ' percent confidence interval is ' + formatNum(c.lower) + ' to ' + formatNum(c.upper) + '. The margin of error is ' + formatNum(c.margin) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseSingle: parseSingle, zForConfidence: zForConfidence, confidenceInterval: confidenceInterval, confidenceIntervalSummary: confidenceIntervalSummary };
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
    var root = document.querySelector('[data-tool-shell="confidence-interval-calculator"]');
    if (!root) { return; }
    var meanField = root.querySelector('#confidence-interval-calculator-mean');
    var stdDevField = root.querySelector('#confidence-interval-calculator-stddev');
    var sizeField = root.querySelector('#confidence-interval-calculator-size');
    var levelField = root.querySelector('#confidence-interval-calculator-level');
    var result = root.querySelector('#confidence-interval-calculator-result');
    var status = root.querySelector('#confidence-interval-calculator-status');
    var visual = root.querySelector('#confidence-interval-calculator-visual');
    if (!meanField || !stdDevField || !sizeField || !levelField || !result) { return; }

    var lastSummary = '';

    function compute() {
      var mean = parseSingle(meanField.value);
      var stdDev = parseSingle(stdDevField.value);
      var size = parseSingle(sizeField.value);
      var level = Number(levelField.value);
      if (mean === null || stdDev === null || size === null || stdDev < 0 || size <= 0) {
        result.textContent = 'Type a sample mean, a standard deviation and a sample size, for example 100, 15 and 25. The standard deviation cannot be less than 0 and the sample size must be more than 0. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars(visual, 'confidence-interval-calculator', [], 'Type a sample mean, a standard deviation and a sample size to see the bars.');
        return;
      }
      var c = confidenceInterval(mean, stdDev, size, level);
      if (!c) {
        result.textContent = 'Pick a confidence level of 90, 95 or 99 percent.';
        lastSummary = '';
        renderBars(visual, 'confidence-interval-calculator', [], 'Type a sample mean, a standard deviation and a sample size to see the bars.');
        return;
      }
      lastSummary = confidenceIntervalSummary(mean, stdDev, size, level);
      result.textContent = lastSummary;
      renderBars(visual, 'confidence-interval-calculator', [
        { label: 'Lower bound', value: c.lower },
        { label: 'Mean', value: mean },
        { label: 'Upper bound', value: c.upper }
      ], 'Type a sample mean, a standard deviation and a sample size to see the bars.');
    }

    function loadExample() {
      meanField.value = '100';
      stdDevField.value = '15';
      sizeField.value = '25';
      levelField.value = '95';
      compute();
      if (status) { status.textContent = 'Example loaded. A sample mean of 100, a standard deviation of 15 and a sample size of 25 gives a 95 percent confidence interval of about 94.12 to 105.88.'; }
    }

    function clearAll() {
      meanField.value = '';
      stdDevField.value = '';
      sizeField.value = '';
      levelField.value = '95';
      lastSummary = '';
      result.textContent = 'Type a sample mean, a standard deviation and a sample size to find the confidence interval.';
      if (status) { status.textContent = ''; }
      renderBars(visual, 'confidence-interval-calculator', [], 'Type a sample mean, a standard deviation and a sample size to see the bars.');
    }

    meanField.addEventListener('input', compute);
    stdDevField.addEventListener('input', compute);
    sizeField.addEventListener('input', compute);
    levelField.addEventListener('change', compute);

    root.querySelector('#confidence-interval-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#confidence-interval-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#confidence-interval-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'confidence-interval-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#confidence-interval-calculator-clear').addEventListener('click', clearAll);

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
