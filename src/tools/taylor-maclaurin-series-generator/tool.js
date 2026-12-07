(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function fmtNum(num) {
    return String(round4(num));
  }

  function readNumber(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  function factorial(n) {
    var f = 1;
    for (var i = 2; i <= n; i++) { f *= i; }
    return f;
  }

  var FUNCS = {
    exp: { label: 'e^x', name: 'e^x' },
    sin: { label: 'sin(x)', name: 'sin(x)' },
    cos: { label: 'cos(x)', name: 'cos(x)' },
    ln1p: { label: 'ln(1 + x)', name: 'ln(1 + x)' },
    inv: { label: '1/(1 - x)', name: '1/(1 - x)' },
    sqrt1p: { label: 'sqrt(1 + x)', name: 'sqrt(1 + x)' }
  };

  // n-th derivative of f at the center a.
  function derivAt(key, n, a) {
    switch (key) {
      case 'exp':
        return Math.exp(a);
      case 'sin':
        return [Math.sin(a), Math.cos(a), -Math.sin(a), -Math.cos(a)][n % 4];
      case 'cos':
        return [Math.cos(a), -Math.sin(a), -Math.cos(a), Math.sin(a)][n % 4];
      case 'ln1p':
        if (n === 0) { return Math.log(1 + a); }
        return Math.pow(-1, n + 1) * factorial(n - 1) / Math.pow(1 + a, n);
      case 'inv':
        return factorial(n) / Math.pow(1 - a, n + 1);
      case 'sqrt1p': {
        if (n === 0) { return Math.sqrt(1 + a); }
        var p = 1;
        for (var k = 0; k < n; k++) { p *= (0.5 - k); }
        return p * Math.pow(1 + a, 0.5 - n);
      }
    }
    throw new Error('Unknown function.');
  }

  function coeffAt(key, n, a) {
    return derivAt(key, n, a) / factorial(n);
  }

  // Format a coefficient as a whole number, a simple fraction, or a decimal.
  function formatCoeff(c) {
    var abs = Math.abs(c);
    if (abs < 1e-12) { return null; }
    if (Math.abs(abs - Math.round(abs)) < 1e-9) { return String(Math.round(abs)); }
    for (var q = 1; q <= 720; q++) {
      var p = Math.round(abs * q);
      if (p >= 1 && p <= 720 && Math.abs(abs - p / q) < 1e-9) {
        return p + '/' + q;
      }
    }
    return String(round4(abs));
  }

  function centerBase(n, a) {
    if (a === 0) {
      if (n === 0) { return ''; }
      if (n === 1) { return 'x'; }
      return 'x^' + n;
    }
    var inner = a > 0 ? '(x - ' + fmtNum(a) + ')' : '(x + ' + fmtNum(-a) + ')';
    if (n === 0) { return ''; }
    if (n === 1) { return inner; }
    return inner + '^' + n;
  }

  function formatTerm(c, n, a) {
    var coeffText = formatCoeff(c);
    if (coeffText === null) { return null; }
    var base = centerBase(n, a);
    if (n === 0) { return { neg: c < 0, text: coeffText }; }
    if (coeffText.indexOf('/') !== -1) {
      var parts = coeffText.split('/');
      var p = Number(parts[0]);
      var q = Number(parts[1]);
      if (p === 1) { return { neg: c < 0, text: base + '/' + q }; }
      return { neg: c < 0, text: p + base + '/' + q };
    }
    if (coeffText === '1') { return { neg: c < 0, text: base }; }
    return { neg: c < 0, text: coeffText + base };
  }

  // Build the Taylor series of f around the center a with the given terms.
  function taylorSeries(key, a, terms) {
    var f = FUNCS[key];
    if (!f) {
      throw new Error('Choose a function from the list.');
    }
    if (key === 'ln1p' && a <= -1) {
      throw new Error('For ln(1 + x), the center a must be greater than -1.');
    }
    if (key === 'inv' && a === 1) {
      throw new Error('For 1/(1 - x), the center a must not be 1.');
    }
    if (key === 'sqrt1p' && a < -1) {
      throw new Error('For sqrt(1 + x), the center a must be -1 or greater.');
    }
    if (terms !== Math.floor(terms) || terms < 1 || terms > 12) {
      throw new Error('The number of terms must be a whole number from 1 to 12.');
    }
    var list = [];
    for (var n = 0; n < terms; n++) {
      var c = coeffAt(key, n, a);
      var term = formatTerm(c, n, a);
      list.push({ n: n, coeff: round4(c), deriv: round4(derivAt(key, n, a)), text: term });
    }
    var shown = list.filter(function (t) { return t.text !== null; });
    var series = '';
    shown.forEach(function (t, i) {
      if (i === 0) { series += (t.text.neg ? '-' : '') + t.text.text; }
      else { series += t.text.neg ? ' - ' + t.text.text : ' + ' + t.text.text; }
    });
    if (series === '') { series = '0'; }
    return { func: f.label, center: a, terms: list, series: series };
  }

  function partialSum(key, a, terms, x) {
    var sum = 0;
    for (var n = 0; n < terms; n++) {
      sum += coeffAt(key, n, a) * Math.pow(x - a, n);
    }
    return sum;
  }

  function funcValue(key, x) {
    switch (key) {
      case 'exp': return Math.exp(x);
      case 'sin': return Math.sin(x);
      case 'cos': return Math.cos(x);
      case 'ln1p': return Math.log(1 + x);
      case 'inv': return 1 / (1 - x);
      case 'sqrt1p': return Math.sqrt(1 + x);
    }
    return NaN;
  }

  function taylorResultText(key, aValue, termsValue) {
    var a = readNumber(aValue, 'a');
    var terms = readNumber(termsValue, 'the number of terms');
    var r = taylorSeries(key, a, terms);
    var kind = a === 0 ? 'Maclaurin' : 'Taylor';
    var text = 'The ' + kind + ' series of ' + r.func + ' around a = ' + fmtNum(a) + ' is ' + r.series + ' + ... ';
    text += 'Terms: ';
    r.terms.forEach(function (t) {
      text += 'n = ' + t.n + ': coefficient ' + fmtNum(t.coeff) + ' (derivative ' + fmtNum(t.deriv) + ' over ' + t.n + '!); ';
    });
    return text.trim();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { taylorSeries: taylorSeries, coeffAt: coeffAt, derivAt: derivAt, factorial: factorial, formatCoeff: formatCoeff, taylorResultText: taylorResultText };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }

  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="taylor-maclaurin-series-generator"]');
    if (!root) { return; }
    var funcInput = root.querySelector('#tm-func');
    var centerInput = root.querySelector('#tm-center');
    var termsInput = root.querySelector('#tm-terms');
    var result = root.querySelector('#tm-result');
    var error = root.querySelector('#tm-error');
    var status = root.querySelector('#tm-status');
    var visualEmpty = root.querySelector('#tm-visual-empty');
    var visualContent = root.querySelector('#tm-visual-content');
    var visualText = root.querySelector('#tm-visual-text');
    if (!funcInput || !centerInput || !termsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var r;
      var terms;
      var a;
      try {
        a = readNumber(centerInput.value, 'a');
        terms = readNumber(termsInput.value, 'the number of terms');
        r = taylorSeries(funcInput.value, a, terms);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = taylorResultText(funcInput.value, centerInput.value, termsInput.value);
      var probe = a + 0.5;
      var approx = round4(partialSum(funcInput.value, a, terms, probe));
      var exact = funcValue(funcInput.value, probe);
      var visual = 'The series is ' + r.series + ' + ... ';
      if (isFinite(exact)) {
        visual += 'At x = ' + fmtNum(probe) + ', the first ' + terms + ' terms give about ' + fmtNum(approx) + ', while the true value of the function is about ' + fmtNum(round4(exact)) + '. More terms bring the sum closer to the true value.';
      } else {
        visual += 'The first ' + terms + ' terms at x = ' + fmtNum(probe) + ' give about ' + fmtNum(approx) + '.';
      }
      renderVisual(visual);
    }

    function clearAll() {
      centerInput.value = '';
      termsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      centerInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [funcInput, centerInput, termsInput].forEach(bindKeys);

    root.querySelector('#tm-calculate').addEventListener('click', calculateNow);
    root.querySelector('#tm-clear').addEventListener('click', clearAll);
    root.querySelector('#tm-example').addEventListener('click', function () {
      funcInput.value = 'exp';
      centerInput.value = '0';
      termsInput.value = '4';
      calculateNow();
    });
    root.querySelector('#tm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'taylor-maclaurin-series-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
