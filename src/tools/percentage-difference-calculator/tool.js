(function () {
  'use strict';

  function roundTo(value, places) {
    var factor = Math.pow(10, places);
    return Math.round(value * factor) / factor;
  }

  function formatNum(value, places) {
    var rounded = roundTo(value, places);
    return String(rounded);
  }

  function percentageDifference(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number' || isNaN(a) || isNaN(b) || !isFinite(a) || !isFinite(b)) {
      return { ok: false, error: 'Type two valid numbers.' };
    }
    var average = (a + b) / 2;
    if (average === 0) {
      return { ok: false, error: 'The average of the two values is 0, so the percentage difference is not defined. Type values whose average is not 0.' };
    }
    var diff = roundTo(Math.abs(a - b) / Math.abs(average) * 100, 2);
    return { ok: true, diff: diff, average: roundTo(average, 2) };
  }

  function describeDifference(a, b) {
    var out = percentageDifference(a, b);
    if (!out.ok) { return out.error; }
    return 'The percentage difference between ' + formatNum(a, 2) + ' and ' + formatNum(b, 2) + ' is ' + formatNum(out.diff, 2) + ' percent. Their average is ' + formatNum(out.average, 2) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { roundTo: roundTo, formatNum: formatNum, percentageDifference: percentageDifference, describeDifference: describeDifference };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="percentage-difference-calculator"]');
    if (!root) { return; }
    var firstField = root.querySelector('#percentage-difference-calculator-first');
    var secondField = root.querySelector('#percentage-difference-calculator-second');
    var result = root.querySelector('#percentage-difference-calculator-result');
    var status = root.querySelector('#percentage-difference-calculator-status');
    var visual = root.querySelector('#percentage-difference-calculator-visual');
    if (!firstField || !secondField || !result) { return; }

    var lastSummary = '';

    function renderVisual(a, b) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (isNaN(a) || isNaN(b)) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type two values to see the bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var top = Math.max(Math.abs(a), Math.abs(b), 1);
      var pairs = [
        { label: 'First value', value: a, second: false },
        { label: 'Second value', value: b, second: true }
      ];
      for (var i = 0; i < pairs.length; i++) {
        var row = document.createElement('div');
        row.className = 'percentage-difference-calculator-bar-row';
        var label = document.createElement('p');
        label.textContent = pairs[i].label + ': ' + formatNum(pairs[i].value, 2);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = pairs[i].second ? 'percentage-difference-calculator-bar percentage-difference-calculator-bar-second' : 'percentage-difference-calculator-bar';
        bar.style.width = String(roundTo(Math.abs(pairs[i].value) / top * 100, 1)) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', pairs[i].label + ' ' + formatNum(pairs[i].value, 2));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var a = parseFloat(firstField.value);
      var b = parseFloat(secondField.value);
      if (firstField.value === '' || secondField.value === '' || isNaN(a) || isNaN(b)) {
        result.textContent = 'Type two values to see the percentage difference between them.';
        lastSummary = '';
        renderVisual(NaN, NaN);
        return;
      }
      var summary = describeDifference(a, b);
      var check = percentageDifference(a, b);
      if (!check.ok) {
        result.textContent = summary;
        lastSummary = '';
        renderVisual(a, b);
        return;
      }
      lastSummary = summary;
      result.textContent = summary;
      renderVisual(a, b);
    }

    function loadExample() {
      firstField.value = '50';
      secondField.value = '75';
      compute();
      if (status) { status.textContent = 'Example loaded. 50 and 75 have a percentage difference of 40 percent.'; }
    }

    function clearAll() {
      firstField.value = '';
      secondField.value = '';
      lastSummary = '';
      result.textContent = 'Type two values to see the percentage difference between them.';
      if (status) { status.textContent = ''; }
      renderVisual(NaN, NaN);
    }

    firstField.addEventListener('input', compute);
    secondField.addEventListener('input', compute);

    root.querySelector('#percentage-difference-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#percentage-difference-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#percentage-difference-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'percentage-difference-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#percentage-difference-calculator-clear').addEventListener('click', clearAll);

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
