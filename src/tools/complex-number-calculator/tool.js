(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNumber(text) {
    if (typeof text !== 'string') { return null; }
    var t = text.trim();
    if (t === '') { return null; }
    var n = Number(t);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function formatComplex(re, im) {
    if (im === 0) { return formatNum(re); }
    if (re === 0) { return formatNum(im) + 'i'; }
    var sign = im < 0 ? '-' : '+';
    return formatNum(re) + sign + formatNum(Math.abs(im)) + 'i';
  }

  function complexAdd(a, b) {
    return { re: a.re + b.re, im: a.im + b.im };
  }

  function complexSubtract(a, b) {
    return { re: a.re - b.re, im: a.im - b.im };
  }

  function complexMultiply(a, b) {
    return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
  }

  function complexSummary(a, b) {
    return 'The sum is ' + formatComplex(complexAdd(a, b).re, complexAdd(a, b).im) + '. The difference is ' + formatComplex(complexSubtract(a, b).re, complexSubtract(a, b).im) + '. The product is ' + formatComplex(complexMultiply(a, b).re, complexMultiply(a, b).im) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNumber: parseNumber, formatComplex: formatComplex, complexAdd: complexAdd, complexSubtract: complexSubtract, complexMultiply: complexMultiply, complexSummary: complexSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="complex-number-calculator"]');
    if (!root) { return; }
    var aRealField = root.querySelector('#complex-number-calculator-a-real');
    var aImagField = root.querySelector('#complex-number-calculator-a-imag');
    var bRealField = root.querySelector('#complex-number-calculator-b-real');
    var bImagField = root.querySelector('#complex-number-calculator-b-imag');
    var result = root.querySelector('#complex-number-calculator-result');
    var status = root.querySelector('#complex-number-calculator-status');
    var visual = root.querySelector('#complex-number-calculator-visual');
    if (!aRealField || !aImagField || !bRealField || !bImagField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type the parts of two complex numbers to see the bars.';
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
        row.className = 'complex-number-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'complex-number-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'complex-number-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var aRe = parseNumber(aRealField.value);
      var aIm = parseNumber(aImagField.value);
      var bRe = parseNumber(bRealField.value);
      var bIm = parseNumber(bImagField.value);
      if (aRe === null || aIm === null || bRe === null || bIm === null) {
        result.textContent = 'Type a number in every box. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var a = { re: aRe, im: aIm };
      var b = { re: bRe, im: bIm };
      lastSummary = complexSummary(a, b);
      result.textContent = lastSummary;
      var sum = complexAdd(a, b);
      var diff = complexSubtract(a, b);
      var prod = complexMultiply(a, b);
      renderBars([
        { label: 'Sum, real part', value: sum.re },
        { label: 'Sum, imaginary part', value: sum.im },
        { label: 'Product, real part', value: prod.re },
        { label: 'Product, imaginary part', value: prod.im },
        { label: 'Difference, real part', value: diff.re },
        { label: 'Difference, imaginary part', value: diff.im }
      ]);
    }

    function loadExample() {
      aRealField.value = '1';
      aImagField.value = '2';
      bRealField.value = '3';
      bImagField.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. (1+2i) + (3+4i) is 4+6i and (1+2i) times (3+4i) is -5+10i.'; }
    }

    function clearAll() {
      aRealField.value = '';
      aImagField.value = '';
      bRealField.value = '';
      bImagField.value = '';
      lastSummary = '';
      result.textContent = 'Type the parts of two complex numbers to add, subtract and multiply them.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    aRealField.addEventListener('input', compute);
    aImagField.addEventListener('input', compute);
    bRealField.addEventListener('input', compute);
    bImagField.addEventListener('input', compute);

    root.querySelector('#complex-number-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#complex-number-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#complex-number-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'complex-number-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#complex-number-calculator-clear').addEventListener('click', clearAll);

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
