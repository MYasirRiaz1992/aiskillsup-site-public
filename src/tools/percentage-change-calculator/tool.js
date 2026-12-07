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

  function percentageChange(oldVal, newVal) {
    if (typeof oldVal !== 'number' || typeof newVal !== 'number' || isNaN(oldVal) || isNaN(newVal) || !isFinite(oldVal) || !isFinite(newVal)) {
      return { ok: false, error: 'Type two valid numbers.' };
    }
    if (oldVal === 0) {
      return { ok: false, error: 'The old value cannot be 0, because percentage change from 0 is not defined. Type an old value that is not 0.' };
    }
    var change = roundTo((newVal - oldVal) / oldVal * 100, 2);
    var direction = 'no change';
    if (change > 0) { direction = 'increase'; }
    if (change < 0) { direction = 'decrease'; }
    return { ok: true, change: change, direction: direction };
  }

  function describeChange(oldVal, newVal) {
    var out = percentageChange(oldVal, newVal);
    if (!out.ok) { return out.error; }
    var size = formatNum(Math.abs(out.change), 2);
    if (out.direction === 'no change') {
      return 'The value did not change. The percentage change from ' + formatNum(oldVal, 2) + ' to ' + formatNum(newVal, 2) + ' is 0 percent.';
    }
    return 'The value went from ' + formatNum(oldVal, 2) + ' to ' + formatNum(newVal, 2) + ', which is a ' + size + ' percent ' + out.direction + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { roundTo: roundTo, formatNum: formatNum, percentageChange: percentageChange, describeChange: describeChange };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="percentage-change-calculator"]');
    if (!root) { return; }
    var oldField = root.querySelector('#percentage-change-calculator-old');
    var newField = root.querySelector('#percentage-change-calculator-new');
    var result = root.querySelector('#percentage-change-calculator-result');
    var status = root.querySelector('#percentage-change-calculator-status');
    var visual = root.querySelector('#percentage-change-calculator-visual');
    if (!oldField || !newField || !result) { return; }

    var lastSummary = '';

    function renderVisual(oldVal, newVal) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (isNaN(oldVal) || isNaN(newVal)) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type two values to see the bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var top = Math.max(Math.abs(oldVal), Math.abs(newVal), 1);
      var pairs = [
        { label: 'Old value', value: oldVal, second: false },
        { label: 'New value', value: newVal, second: true }
      ];
      for (var i = 0; i < pairs.length; i++) {
        var row = document.createElement('div');
        row.className = 'percentage-change-calculator-bar-row';
        var label = document.createElement('p');
        label.textContent = pairs[i].label + ': ' + formatNum(pairs[i].value, 2);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = pairs[i].second ? 'percentage-change-calculator-bar percentage-change-calculator-bar-second' : 'percentage-change-calculator-bar';
        bar.style.width = String(roundTo(Math.abs(pairs[i].value) / top * 100, 1)) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', pairs[i].label + ' ' + formatNum(pairs[i].value, 2));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var oldVal = parseFloat(oldField.value);
      var newVal = parseFloat(newField.value);
      if (oldField.value === '' || newField.value === '' || isNaN(oldVal) || isNaN(newVal)) {
        result.textContent = 'Type an old value and a new value to see the percentage change.';
        lastSummary = '';
        renderVisual(NaN, NaN);
        return;
      }
      var summary = describeChange(oldVal, newVal);
      var check = percentageChange(oldVal, newVal);
      if (!check.ok) {
        result.textContent = summary;
        lastSummary = '';
        renderVisual(oldVal, newVal);
        return;
      }
      lastSummary = summary;
      result.textContent = summary;
      renderVisual(oldVal, newVal);
    }

    function loadExample() {
      oldField.value = '50';
      newField.value = '75';
      compute();
      if (status) { status.textContent = 'Example loaded. 50 to 75 is a 50 percent increase.'; }
    }

    function clearAll() {
      oldField.value = '';
      newField.value = '';
      lastSummary = '';
      result.textContent = 'Type an old value and a new value to see the percentage change.';
      if (status) { status.textContent = ''; }
      renderVisual(NaN, NaN);
    }

    oldField.addEventListener('input', compute);
    newField.addEventListener('input', compute);

    root.querySelector('#percentage-change-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#percentage-change-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#percentage-change-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'percentage-change-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#percentage-change-calculator-clear').addEventListener('click', clearAll);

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
