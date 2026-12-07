(function () {
  'use strict';

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      var temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  }

  function simplifyFraction(numerator, denominator) {
    if (denominator === 0) { throw new Error('A denominator cannot be zero.'); }
    if (denominator < 0) {
      numerator = -numerator;
      denominator = -denominator;
    }
    var divisor = gcd(numerator, denominator);
    var n = numerator / divisor;
    var d = denominator / divisor;
    var text = d === 1 ? String(n) : n + '/' + d;
    return { numerator: n, denominator: d, text: text, decimal: n / d };
  }

  function fractionOperation(n1, d1, n2, d2, operation) {
    var values = [n1, d1, n2, d2];
    var i;
    for (i = 0; i < values.length; i++) {
      if (typeof values[i] !== 'number' || isNaN(values[i]) || Math.floor(values[i]) !== values[i]) {
        throw new Error('Enter whole numbers for both fractions.');
      }
    }
    if (d1 === 0 || d2 === 0) { throw new Error('A denominator cannot be zero.'); }
    var n;
    var d;
    if (operation === 'add') {
      n = n1 * d2 + n2 * d1;
      d = d1 * d2;
    } else if (operation === 'subtract') {
      n = n1 * d2 - n2 * d1;
      d = d1 * d2;
    } else if (operation === 'multiply') {
      n = n1 * n2;
      d = d1 * d2;
    } else if (operation === 'divide') {
      if (n2 === 0) { throw new Error('You cannot divide by a fraction that equals zero.'); }
      n = n1 * d2;
      d = d1 * n2;
    } else {
      throw new Error('Choose an operation: add, subtract, multiply, or divide.');
    }
    return simplifyFraction(n, d);
  }

  function formatDecimal(value) {
    var rounded = Math.round(value * 1000000) / 1000000;
    return String(rounded);
  }

  function fractionVisual(result) {
    if (!result || typeof result.decimal !== 'number' || isNaN(result.decimal)) { return null; }
    var clamped = Math.max(0, Math.min(1, result.decimal));
    return {
      fraction: result.text,
      decimal: result.decimal,
      barPercent: Math.round(clamped * 1000) / 10,
      text: 'Result ' + result.text + ', decimal ' + formatDecimal(result.decimal)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gcd: gcd, simplifyFraction: simplifyFraction, fractionOperation: fractionOperation, fractionVisual: fractionVisual };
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
    var root = document.querySelector('[data-tool-shell="fraction-calculator"]');
    if (!root) { return; }
    var num1 = root.querySelector('#fc-num1');
    var den1 = root.querySelector('#fc-den1');
    var operation = root.querySelector('#fc-operation');
    var num2 = root.querySelector('#fc-num2');
    var den2 = root.querySelector('#fc-den2');
    var result = root.querySelector('#fc-result');
    var error = root.querySelector('#fc-error');
    var status = root.querySelector('#fc-status');
    var visualEmpty = root.querySelector('#fc-visual-empty');
    var visualContent = root.querySelector('#fc-visual-content');
    var visualFraction = root.querySelector('#fc-visual-fraction');
    var visualText = root.querySelector('#fc-visual-text');
    var visualFill = root.querySelector('#fc-visual-fill');
    var visualScore = root.querySelector('#fc-visual-score');
    if (!num1 || !den1 || !operation || !num2 || !den2 || !result || !error || !status || !visualEmpty || !visualContent || !visualFraction || !visualText || !visualFill || !visualScore) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualFraction.textContent = data.fraction;
      visualText.textContent = data.text;
      visualFill.style.width = data.barPercent + '%';
      visualScore.textContent = 'Decimal value: ' + formatDecimal(data.decimal);
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var inputs = [num1, den1, num2, den2];
      var i;
      for (i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === '') {
          error.textContent = 'Fill in all four numbers before you calculate.';
          result.textContent = '';
          renderVisual(null);
          return;
        }
      }
      var answer;
      try {
        answer = fractionOperation(Number(num1.value), Number(den1.value), Number(num2.value), Number(den2.value), operation.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Result: ' + answer.text + ' (decimal ' + formatDecimal(answer.decimal) + ')';
      renderVisual(fractionVisual(answer));
    }
    root.querySelector('#fc-calculate').addEventListener('click', calculate);

    function clearAll() {
      num1.value = '1';
      den1.value = '2';
      operation.value = 'add';
      num2.value = '1';
      den2.value = '4';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      num1.focus();
    }
    root.querySelector('#fc-clear').addEventListener('click', clearAll);

    [num1, den1, num2, den2].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculate(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#fc-example').addEventListener('click', function () {
      num1.value = '1';
      den1.value = '2';
      operation.value = 'add';
      num2.value = '1';
      den2.value = '4';
      calculate();
    });
    root.querySelector('#fc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'fraction-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
