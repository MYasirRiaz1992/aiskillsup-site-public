(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseInput(text) {
    if (typeof text !== 'string' || text.trim() === '') { return null; }
    var n = Number(text);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function percentError(experimental, trueValue) {
    if (typeof experimental !== 'number' || typeof trueValue !== 'number') { return null; }
    if (!isFinite(experimental) || !isFinite(trueValue)) { return null; }
    if (trueValue === 0) { return null; }
    return Math.abs(experimental - trueValue) / Math.abs(trueValue) * 100;
  }

  function errorDirection(experimental, trueValue) {
    if (experimental > trueValue) { return 'higher'; }
    if (experimental < trueValue) { return 'lower'; }
    return 'exact';
  }

  function percentErrorSummary(experimental, trueValue) {
    var err = percentError(experimental, trueValue);
    if (err === null) { return ''; }
    var dir = errorDirection(experimental, trueValue);
    if (dir === 'exact') {
      return 'The percent error is 0%. The experimental value matches the true value exactly.';
    }
    return 'The percent error is ' + formatNum(err) + '%. The experimental value is ' + dir + ' than the true value.';
  }

  function percentErrorVisual(experimental, trueValue) {
    if (typeof experimental !== 'number' || typeof trueValue !== 'number') { return null; }
    if (!isFinite(experimental) || !isFinite(trueValue)) { return null; }
    var biggest = Math.max(Math.abs(experimental), Math.abs(trueValue));
    if (biggest === 0) { biggest = 1; }
    return {
      input: { label: 'Experimental value: ' + formatNum(experimental), width: Math.abs(experimental) / biggest * 100 },
      output: { label: 'True value: ' + formatNum(trueValue), width: Math.abs(trueValue) / biggest * 100 }
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseInput: parseInput, percentError: percentError, errorDirection: errorDirection, percentErrorSummary: percentErrorSummary, percentErrorVisual: percentErrorVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="percent-error-calculator"]');
    if (!root) { return; }
    var experimentalField = root.querySelector('#percent-error-calculator-experimental');
    var trueField = root.querySelector('#percent-error-calculator-true');
    var result = root.querySelector('#percent-error-calculator-result');
    var status = root.querySelector('#percent-error-calculator-status');
    var visual = root.querySelector('#percent-error-calculator-visual');
    if (!experimentalField || !trueField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the two values to see the bars.';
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
        row.className = 'percent-error-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'percent-error-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'percent-error-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var experimental = parseInput(experimentalField.value);
      var trueValue = parseInput(trueField.value);
      if (experimental === null || trueValue === null) {
        result.textContent = 'Type an experimental value and a true value, for example 105 and 100. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (trueValue === 0) {
        result.textContent = 'The true value cannot be 0, because the percent error needs a division by the true value. Enter a true value that is not 0.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = percentErrorSummary(experimental, trueValue);
      result.textContent = lastSummary;
      renderBars([
        { label: 'Experimental value', value: experimental },
        { label: 'True value', value: trueValue }
      ]);
    }

    function loadExample() {
      experimentalField.value = '105';
      trueField.value = '100';
      compute();
      if (status) { status.textContent = 'Example loaded. The percent error of 105 against a true value of 100 is 5%.'; }
    }

    function clearAll() {
      experimentalField.value = '';
      trueField.value = '';
      lastSummary = '';
      result.textContent = 'Type an experimental value and a true value to find the percent error.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    experimentalField.addEventListener('input', compute);
    trueField.addEventListener('input', compute);

    root.querySelector('#percent-error-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#percent-error-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; }, function () { status.textContent = 'Copy did not work. Select the result and copy it by hand.'; });
      } else {
        status.textContent = 'Copy is not available here. Select the result and copy it by hand.';
      }
    });

    root.querySelector('#percent-error-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'percent-error-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#percent-error-calculator-clear').addEventListener('click', clearAll);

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
