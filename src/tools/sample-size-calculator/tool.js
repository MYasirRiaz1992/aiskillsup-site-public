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

  function sampleSize(level, margin, stdDev) {
    if (!isFinite(margin) || !isFinite(stdDev)) { return null; }
    if (margin <= 0 || stdDev <= 0) { return null; }
    var z = zForConfidence(level);
    if (z === null) { return null; }
    var raw = z * stdDev / margin;
    return Math.ceil(raw * raw);
  }

  function sampleSizeSummary(level, margin, stdDev) {
    var n = sampleSize(level, margin, stdDev);
    if (n === null) { return ''; }
    return 'The sample size is ' + n + ' for a ' + level + ' percent confidence level, a margin of error of ' + formatNum(margin) + ' and a standard deviation of ' + formatNum(stdDev) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseSingle: parseSingle, zForConfidence: zForConfidence, sampleSize: sampleSize, sampleSizeSummary: sampleSizeSummary };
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
    var root = document.querySelector('[data-tool-shell="sample-size-calculator"]');
    if (!root) { return; }
    var levelField = root.querySelector('#sample-size-calculator-level');
    var marginField = root.querySelector('#sample-size-calculator-margin');
    var stdDevField = root.querySelector('#sample-size-calculator-stddev');
    var result = root.querySelector('#sample-size-calculator-result');
    var status = root.querySelector('#sample-size-calculator-status');
    var visual = root.querySelector('#sample-size-calculator-visual');
    if (!levelField || !marginField || !stdDevField || !result) { return; }

    var lastSummary = '';

    function compute() {
      var level = Number(levelField.value);
      var margin = parseSingle(marginField.value);
      var stdDev = parseSingle(stdDevField.value);
      if (margin === null || stdDev === null || margin <= 0 || stdDev <= 0) {
        result.textContent = 'Type a margin of error and a standard deviation, for example 5 and 15. Both must be more than 0. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars(visual, 'sample-size-calculator', [], 'Type a margin of error and a standard deviation to see the bars.');
        return;
      }
      var n = sampleSize(level, margin, stdDev);
      if (n === null) {
        result.textContent = 'Pick a confidence level of 90, 95 or 99 percent.';
        lastSummary = '';
        renderBars(visual, 'sample-size-calculator', [], 'Type a margin of error and a standard deviation to see the bars.');
        return;
      }
      lastSummary = sampleSizeSummary(level, margin, stdDev);
      result.textContent = lastSummary;
      renderBars(visual, 'sample-size-calculator', [
        { label: 'Sample size', value: n },
        { label: 'Margin of error', value: margin },
        { label: 'Standard deviation', value: stdDev }
      ], 'Type a margin of error and a standard deviation to see the bars.');
    }

    function loadExample() {
      levelField.value = '95';
      marginField.value = '5';
      stdDevField.value = '15';
      compute();
      if (status) { status.textContent = 'Example loaded. For a 95 percent confidence level, a margin of error of 5 and a standard deviation of 15, the sample size is about 35.'; }
    }

    function clearAll() {
      levelField.value = '95';
      marginField.value = '';
      stdDevField.value = '';
      lastSummary = '';
      result.textContent = 'Type a margin of error and a standard deviation to find the sample size.';
      if (status) { status.textContent = ''; }
      renderBars(visual, 'sample-size-calculator', [], 'Type a margin of error and a standard deviation to see the bars.');
    }

    levelField.addEventListener('change', compute);
    marginField.addEventListener('input', compute);
    stdDevField.addEventListener('input', compute);

    root.querySelector('#sample-size-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#sample-size-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#sample-size-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'sample-size-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#sample-size-calculator-clear').addEventListener('click', clearAll);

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
