(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function logValue(x, base) {
    if (typeof x !== 'number' || !isFinite(x)) { return null; }
    if (typeof base !== 'number' || !isFinite(base)) { return null; }
    if (x <= 0) { return null; }
    if (base <= 0 || base === 1) { return null; }
    return Math.log(x) / Math.log(base);
  }

  function pickBase(choice, customBase) {
    if (choice === '10') { return 10; }
    if (choice === 'e') { return Math.E; }
    if (choice === '2') { return 2; }
    if (choice === 'custom') { return customBase; }
    return null;
  }

  function baseLabel(choice, base) {
    if (choice === 'e') { return 'e'; }
    return formatNum(base);
  }

  function logSummary(x, choice, base) {
    var r = logValue(x, base);
    if (r === null) { return ''; }
    return 'The log base ' + baseLabel(choice, base) + ' of ' + formatNum(x) + ' is ' + formatNum(r) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, logValue: logValue, pickBase: pickBase, baseLabel: baseLabel, logSummary: logSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="logarithm-calculator"]');
    if (!root) { return; }
    var numberField = root.querySelector('#logarithm-calculator-number');
    var baseField = root.querySelector('#logarithm-calculator-base');
    var customField = root.querySelector('#logarithm-calculator-custom-base');
    var result = root.querySelector('#logarithm-calculator-result');
    var status = root.querySelector('#logarithm-calculator-status');
    var visual = root.querySelector('#logarithm-calculator-visual');
    if (!numberField || !baseField || !customField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a number and pick a base to see the bars.';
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
        row.className = 'logarithm-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'logarithm-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'logarithm-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var x = Number(numberField.value);
      var choice = baseField.value;
      var base = pickBase(choice, Number(customField.value));
      if (numberField.value === '' || !isFinite(x)) {
        result.textContent = 'Type a number, for example 100. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (choice === 'custom' && (customField.value === '' || !isFinite(base))) {
        result.textContent = 'Type a custom base, for example 2. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (x <= 0) {
        result.textContent = 'The number must be above 0. Logarithms of 0 and negative numbers are not real numbers.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (base === null || base <= 0 || base === 1) {
        result.textContent = 'The base must be above 0 and must not be 1.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = logSummary(x, choice, base);
      result.textContent = lastSummary;
      renderBars([
        { label: 'Number', value: x },
        { label: 'Log base ' + baseLabel(choice, base), value: logValue(x, base) }
      ]);
    }

    function loadExample() {
      numberField.value = '100';
      baseField.value = '10';
      customField.value = '2';
      compute();
      if (status) { status.textContent = 'Example loaded. The log base 10 of 100 is 2.'; }
    }

    function clearAll() {
      numberField.value = '';
      baseField.value = '10';
      customField.value = '';
      lastSummary = '';
      result.textContent = 'Type a number and pick a base to find the logarithm.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numberField.addEventListener('input', compute);
    baseField.addEventListener('change', compute);
    customField.addEventListener('input', compute);

    root.querySelector('#logarithm-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#logarithm-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#logarithm-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'logarithm-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#logarithm-calculator-clear').addEventListener('click', clearAll);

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
