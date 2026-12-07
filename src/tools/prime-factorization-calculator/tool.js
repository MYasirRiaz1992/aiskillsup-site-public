(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function primeFactors(n) {
    if (typeof n !== 'number' || !isFinite(n)) { return null; }
    if (Math.floor(n) !== n) { return null; }
    if (n < 2) { return null; }
    var factors = [];
    var rest = n;
    var divisor = 2;
    while (divisor * divisor <= rest) {
      while (rest % divisor === 0) {
        factors.push(divisor);
        rest = rest / divisor;
      }
      divisor = divisor === 2 ? 3 : divisor + 2;
    }
    if (rest > 1) { factors.push(rest); }
    return factors;
  }

  function factorizationSummary(n) {
    var factors = primeFactors(n);
    if (!factors) { return ''; }
    return 'The prime factors of ' + formatNum(n) + ' are ' + factors.join(', ') + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, primeFactors: primeFactors, factorizationSummary: factorizationSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="prime-factorization-calculator"]');
    if (!root) { return; }
    var numberField = root.querySelector('#prime-factorization-calculator-number');
    var result = root.querySelector('#prime-factorization-calculator-result');
    var status = root.querySelector('#prime-factorization-calculator-status');
    var visual = root.querySelector('#prime-factorization-calculator-visual');
    if (!numberField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a whole number to see the bars.';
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
        row.className = 'prime-factorization-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'prime-factorization-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'prime-factorization-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var text = numberField.value;
      if (text === '') {
        result.textContent = 'Type a whole number of 2 or above. The box is empty.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var n = Number(text);
      if (!isFinite(n) || Math.floor(n) !== n) {
        result.textContent = 'Type a whole number only. Decimals and words cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      if (n < 2) {
        result.textContent = 'Type a number of 2 or above. Numbers below 2 have no prime factors.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var factors = primeFactors(n);
      lastSummary = factorizationSummary(n);
      result.textContent = lastSummary;
      var items = [];
      for (var i = 0; i < factors.length; i++) {
        items.push({ label: 'Factor ' + (i + 1), value: factors[i] });
      }
      renderBars(items);
    }

    function loadExample() {
      numberField.value = '60';
      compute();
      if (status) { status.textContent = 'Example loaded. 60 factors to 2, 2, 3, 5.'; }
    }

    function clearAll() {
      numberField.value = '';
      lastSummary = '';
      result.textContent = 'Type a whole number of 2 or above to find its prime factors.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numberField.addEventListener('input', compute);

    root.querySelector('#prime-factorization-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#prime-factorization-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#prime-factorization-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'prime-factorization-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#prime-factorization-calculator-clear').addEventListener('click', clearAll);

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
