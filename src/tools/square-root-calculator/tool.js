(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function sqrtValue(n) {
    if (!isFinite(n) || n < 0) { return null; }
    return Math.sqrt(n);
  }

  function sqrtSummary(n) {
    var out = sqrtValue(n);
    if (out === null) { return ''; }
    return 'The square root of ' + formatNum(n) + ' is ' + formatNum(out) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, sqrtValue: sqrtValue, sqrtSummary: sqrtSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="square-root-calculator"]');
    if (!root) { return; }
    var numberField = root.querySelector('#square-root-calculator-number');
    var result = root.querySelector('#square-root-calculator-result');
    var status = root.querySelector('#square-root-calculator-status');
    var visual = root.querySelector('#square-root-calculator-visual');
    if (!numberField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a number to see the bars.';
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
        row.className = 'square-root-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'square-root-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'square-root-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var n = Number(numberField.value);
      if (numberField.value === '' || !isFinite(n)) {
        result.textContent = 'Type a number. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (n < 0) {
        result.textContent = 'A negative number has no real square root. Please type 0 or a positive number.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var out = sqrtValue(n);
      lastSummary = sqrtSummary(n);
      result.textContent = lastSummary;
      renderBars([{ label: 'Number', value: n }, { label: 'Square root', value: out }]);
    }

    function loadExample() {
      numberField.value = '144';
      compute();
      if (status) { status.textContent = 'Example loaded. The square root of 144 is 12.'; }
    }

    function clearAll() {
      numberField.value = '';
      lastSummary = '';
      result.textContent = 'Type a number to find its square root.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numberField.addEventListener('input', compute);

    root.querySelector('#square-root-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#square-root-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#square-root-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'square-root-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#square-root-calculator-clear').addEventListener('click', clearAll);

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
