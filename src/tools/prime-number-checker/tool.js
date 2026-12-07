(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function smallestFactor(n) {
    if (typeof n !== 'number' || !isFinite(n)) { return null; }
    if (Math.floor(n) !== n) { return null; }
    if (n < 2) { return null; }
    if (n === 2) { return null; }
    if (n % 2 === 0) { return 2; }
    for (var i = 3; i * i <= n; i += 2) {
      if (n % i === 0) { return i; }
    }
    return null;
  }

  function isPrime(n) {
    if (typeof n !== 'number' || !isFinite(n)) { return false; }
    if (Math.floor(n) !== n) { return false; }
    if (n < 2) { return false; }
    return smallestFactor(n) === null;
  }

  function primeCheck(n) {
    if (typeof n !== 'number' || !isFinite(n)) { return null; }
    if (Math.floor(n) !== n) { return null; }
    if (n < 1) { return null; }
    if (n === 1) { return { number: n, isPrime: false, factor: null }; }
    var factor = smallestFactor(n);
    return { number: n, isPrime: factor === null, factor: factor };
  }

  function primeSummary(n) {
    var s = primeCheck(n);
    if (!s) { return ''; }
    if (s.isPrime) { return formatNum(s.number) + ' is a prime number. It has no divisors other than 1 and itself.'; }
    if (s.number === 1) { return '1 is not a prime number. A prime number must be above 1.'; }
    return formatNum(s.number) + ' is not a prime number. Its smallest factor is ' + formatNum(s.factor) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, smallestFactor: smallestFactor, isPrime: isPrime, primeCheck: primeCheck, primeSummary: primeSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="prime-number-checker"]');
    if (!root) { return; }
    var numberField = root.querySelector('#prime-number-checker-number');
    var result = root.querySelector('#prime-number-checker-result');
    var status = root.querySelector('#prime-number-checker-status');
    var visual = root.querySelector('#prime-number-checker-visual');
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
        row.className = 'prime-number-checker-bar-row';
        var label = document.createElement('p');
        label.className = 'prime-number-checker-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'prime-number-checker-bar';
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
        result.textContent = 'Type a whole number. The box is empty.';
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
      if (n < 1) {
        result.textContent = 'Type a number of 1 or above. Numbers below 1 cannot be checked.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var s = primeCheck(n);
      lastSummary = primeSummary(n);
      result.textContent = lastSummary;
      if (s.isPrime) {
        renderBars([
          { label: 'Number', value: n },
          { label: 'Smallest factor besides 1', value: n }
        ]);
      } else if (n === 1) {
        renderBars([
          { label: 'Number', value: 1 },
          { label: 'Smallest factor', value: 1 }
        ]);
      } else {
        renderBars([
          { label: 'Number', value: n },
          { label: 'Smallest factor', value: s.factor }
        ]);
      }
    }

    function loadExample() {
      numberField.value = '17';
      compute();
      if (status) { status.textContent = 'Example loaded. 17 is a prime number.'; }
    }

    function clearAll() {
      numberField.value = '';
      lastSummary = '';
      result.textContent = 'Type a whole number to check if it is prime.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numberField.addEventListener('input', compute);

    root.querySelector('#prime-number-checker-example').addEventListener('click', loadExample);

    root.querySelector('#prime-number-checker-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#prime-number-checker-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'prime-number-checker-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#prime-number-checker-clear').addEventListener('click', clearAll);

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
