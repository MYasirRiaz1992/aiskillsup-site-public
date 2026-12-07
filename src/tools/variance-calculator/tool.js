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

  function varianceStats(values) {
    if (!values || values.length === 0) { return null; }
    var total = 0;
    for (var i = 0; i < values.length; i++) { total += values[i]; }
    var mean = total / values.length;
    var squared = 0;
    for (var j = 0; j < values.length; j++) {
      var diff = values[j] - mean;
      squared += diff * diff;
    }
    var variance = squared / values.length;
    return { count: values.length, mean: mean, variance: variance, stdDev: Math.sqrt(variance) };
  }

  function varianceSummary(values) {
    var s = varianceStats(values);
    if (!s) { return ''; }
    return 'The population variance is ' + formatNum(s.variance) + '. The mean is ' + formatNum(s.mean) + ' and the standard deviation is ' + formatNum(s.stdDev) + ', from ' + s.count + ' numbers.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNumberList: parseNumberList, varianceStats: varianceStats, varianceSummary: varianceSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="variance-calculator"]');
    if (!root) { return; }
    var numbersField = root.querySelector('#variance-calculator-numbers');
    var result = root.querySelector('#variance-calculator-result');
    var status = root.querySelector('#variance-calculator-status');
    var visual = root.querySelector('#variance-calculator-visual');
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
        row.className = 'variance-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'variance-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'variance-calculator-bar';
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
        result.textContent = 'Type a list of numbers split by commas or spaces, for example 2, 4, 4, 4, 5, 5, 7, 9. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = varianceSummary(values);
      result.textContent = lastSummary;
      var items = [];
      for (var i = 0; i < values.length; i++) {
        items.push({ label: 'Value ' + (i + 1), value: values[i] });
      }
      renderBars(items);
    }

    function loadExample() {
      numbersField.value = '2, 4, 4, 4, 5, 5, 7, 9';
      compute();
      if (status) { status.textContent = 'Example loaded. The population variance of 2, 4, 4, 4, 5, 5, 7, 9 is 4.'; }
    }

    function clearAll() {
      numbersField.value = '';
      lastSummary = '';
      result.textContent = 'Type a list of numbers to find the variance.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numbersField.addEventListener('input', compute);

    root.querySelector('#variance-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#variance-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#variance-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'variance-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#variance-calculator-clear').addEventListener('click', clearAll);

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
