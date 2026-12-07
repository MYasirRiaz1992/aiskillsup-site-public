(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function parseNumber(value, label) {
    if (value === '' || value === null || typeof value === 'undefined') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  // Powers with the same base: multiply by adding the exponents, divide
  // by subtracting them. The result is the base raised to the new exponent.
  function powerCombine(base, exp1, exp2, op) {
    if (base === 0 && exp1 + exp2 <= 0 && op === 'multiply') {
      throw new Error('Zero to a zero or negative power is not defined.');
    }
    if (op === 'multiply') {
      var sumExp = exp1 + exp2;
      return { exponent: sumExp, value: Math.pow(base, sumExp) };
    }
    if (op === 'divide') {
      if (base === 0) { throw new Error('Division by zero is not defined.'); }
      var diffExp = exp1 - exp2;
      return { exponent: diffExp, value: Math.pow(base, diffExp) };
    }
    throw new Error('Pick multiply or divide from the list.');
  }

  // Simplify the square root of n to a times the square root of b, where a
  // is the largest whole number whose square divides n, and b has no
  // square factor above 1 left in it.
  function simplifySqrt(n) {
    if (n < 0) { throw new Error('The square root of a negative number is not a real number.'); }
    if (Math.floor(n) !== n) { throw new Error('Enter a whole number under the square root.'); }
    if (n === 0) { return { a: 0, b: 0, value: 0 }; }
    var a = 1;
    var b = n;
    var limit = Math.floor(Math.sqrt(n));
    for (var k = limit; k >= 1; k--) {
      if (n % (k * k) === 0) {
        a = k;
        b = n / (k * k);
        break;
      }
    }
    return { a: a, b: b, value: Math.sqrt(n) };
  }

  function resultText(base, exp1, exp2, op, radicand) {
    var power = powerCombine(base, exp1, exp2, op);
    var root = simplifySqrt(radicand);
    var opWord = op === 'multiply' ? 'times' : 'divided by';
    var text = base + '^' + exp1 + ' ' + opWord + ' ' + base + '^' + exp2 + ' = ' + base + '^' + power.exponent + ' = ' + round4(power.value) + '. ';
    if (root.b === 1) {
      text = text + 'The square root of ' + radicand + ' is ' + root.a + '.';
    } else if (root.a === 1) {
      text = text + 'The square root of ' + radicand + ' is the square root of ' + root.b + ', about ' + round4(root.value) + '.';
    } else {
      text = text + 'The square root of ' + radicand + ' is ' + root.a + ' times the square root of ' + root.b + ', about ' + round4(root.value) + '.';
    }
    return text;
  }

  function simplifierVisual(base, exp1, exp2, op, radicand) {
    var power;
    var root;
    try {
      power = powerCombine(base, exp1, exp2, op);
      root = simplifySqrt(radicand);
    } catch (e) { return null; }
    var maxAbs = Math.max(Math.abs(power.value), Math.abs(root.value));
    var bars = [
      { label: 'Power result: ' + round4(power.value), value: power.value, width: maxAbs === 0 ? 0 : Math.abs(power.value) / maxAbs * 100 },
      { label: 'Square root result: ' + round4(root.value), value: root.value, width: maxAbs === 0 ? 0 : Math.abs(root.value) / maxAbs * 100 }
    ];
    return { bars: bars, text: 'The power answer and the square root answer compared by size.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumber: parseNumber, powerCombine: powerCombine, simplifySqrt: simplifySqrt, resultText: resultText, simplifierVisual: simplifierVisual };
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
    var root = document.querySelector('[data-tool-shell="exponents-radicals-simplifier"]');
    if (!root) { return; }
    var baseInput = root.querySelector('#er-base');
    var exp1Input = root.querySelector('#er-exp1');
    var opInput = root.querySelector('#er-op');
    var exp2Input = root.querySelector('#er-exp2');
    var radicandInput = root.querySelector('#er-radicand');
    var result = root.querySelector('#er-result');
    var error = root.querySelector('#er-error');
    var status = root.querySelector('#er-status');
    var visualEmpty = root.querySelector('#er-visual-empty');
    var visualContent = root.querySelector('#er-visual-content');
    var visualText = root.querySelector('#er-visual-text');
    var visualBars = root.querySelector('#er-visual-bars');
    if (!baseInput || !exp1Input || !opInput || !exp2Input || !radicandInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'er-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'er-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readValues() {
      return {
        base: parseNumber(baseInput.value, 'base'),
        exp1: parseNumber(exp1Input.value, 'first exponent'),
        op: opInput.value,
        exp2: parseNumber(exp2Input.value, 'second exponent'),
        radicand: parseNumber(radicandInput.value, 'number under the square root')
      };
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (baseInput.value.trim() === '' || exp1Input.value.trim() === '' || exp2Input.value.trim() === '' || radicandInput.value.trim() === '') {
        error.textContent = 'Enter the base, both exponents and the number under the square root first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var values;
      try { values = readValues(); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(values.base, values.exp1, values.exp2, values.op, values.radicand); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(simplifierVisual(values.base, values.exp1, values.exp2, values.op, values.radicand));
    }

    function clearAll() {
      baseInput.value = '';
      exp1Input.value = '';
      exp2Input.value = '';
      radicandInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      baseInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(baseInput);
    bindKeys(exp1Input);
    bindKeys(exp2Input);
    bindKeys(radicandInput);
    opInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#er-calculate').addEventListener('click', calculateNow);
    root.querySelector('#er-clear').addEventListener('click', clearAll);
    root.querySelector('#er-example').addEventListener('click', function () {
      baseInput.value = '2';
      exp1Input.value = '3';
      opInput.value = 'multiply';
      exp2Input.value = '2';
      radicandInput.value = '50';
      calculateNow();
    });
    root.querySelector('#er-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#er-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'exponents-radicals-simplifier-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
