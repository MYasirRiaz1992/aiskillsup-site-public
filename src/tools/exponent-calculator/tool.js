(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function powerValue(base, exponent) {
    if (!isFinite(base) || !isFinite(exponent)) { return null; }
    var out = Math.pow(base, exponent);
    if (!isFinite(out)) { return null; }
    return out;
  }

  function powerSummary(base, exponent) {
    var out = powerValue(base, exponent);
    if (out === null) { return ''; }
    return formatNum(base) + ' to the power of ' + formatNum(exponent) + ' is ' + formatNum(out) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, powerValue: powerValue, powerSummary: powerSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="exponent-calculator"]');
    if (!root) { return; }
    var baseField = root.querySelector('#exponent-calculator-base');
    var exponentField = root.querySelector('#exponent-calculator-exponent');
    var result = root.querySelector('#exponent-calculator-result');
    var status = root.querySelector('#exponent-calculator-status');
    var visual = root.querySelector('#exponent-calculator-visual');
    if (!baseField || !exponentField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a base and an exponent to see the bars.';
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
        row.className = 'exponent-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'exponent-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'exponent-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var base = Number(baseField.value);
      var exponent = Number(exponentField.value);
      if (baseField.value === '' || exponentField.value === '' || !isFinite(base) || !isFinite(exponent)) {
        result.textContent = 'Type a base and an exponent, both as numbers. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var out = powerValue(base, exponent);
      if (out === null) {
        result.textContent = 'That power is too large to show, or it cannot be worked out from these numbers. Try smaller numbers.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = powerSummary(base, exponent);
      result.textContent = lastSummary;
      renderBars([{ label: 'Base', value: base }, { label: 'Answer', value: out }]);
    }

    function loadExample() {
      baseField.value = '2';
      exponentField.value = '10';
      compute();
      if (status) { status.textContent = 'Example loaded. 2 to the power of 10 is 1024.'; }
    }

    function clearAll() {
      baseField.value = '';
      exponentField.value = '';
      lastSummary = '';
      result.textContent = 'Type a base and an exponent to work out the power.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    baseField.addEventListener('input', compute);
    exponentField.addEventListener('input', compute);

    root.querySelector('#exponent-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#exponent-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#exponent-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'exponent-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#exponent-calculator-clear').addEventListener('click', clearAll);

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
