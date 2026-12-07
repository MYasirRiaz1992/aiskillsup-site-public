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

  function gcd(a, b) {
    var x = Math.abs(a);
    var y = Math.abs(b);
    while (y !== 0) {
      var t = x % y;
      x = y;
      y = t;
    }
    return x;
  }

  function toImproper(whole, numerator, denominator) {
    return whole * denominator + numerator;
  }

  function simplifyFraction(numerator, denominator) {
    var divisor = gcd(numerator, denominator);
    return { numerator: numerator / divisor, denominator: denominator / divisor };
  }

  function fromImproper(numerator, denominator) {
    var whole = Math.floor(numerator / denominator);
    var rest = numerator - whole * denominator;
    var simple = simplifyFraction(rest, denominator);
    if (simple.numerator === 0) {
      return { whole: whole, numerator: 0, denominator: 1, text: String(whole) };
    }
    return { whole: whole, numerator: simple.numerator, denominator: simple.denominator, text: String(whole) + ' ' + String(simple.numerator) + '/' + String(simple.denominator) };
  }

  function mixedNumberCalc(wholeOne, numOne, denOne, wholeTwo, numTwo, denTwo, operation) {
    var parts = [wholeOne, numOne, denOne, wholeTwo, numTwo, denTwo];
    for (var i = 0; i < parts.length; i++) {
      if (typeof parts[i] !== 'number' || isNaN(parts[i]) || !isFinite(parts[i]) || Math.floor(parts[i]) !== parts[i]) {
        return { ok: false, error: 'Type whole numbers in every box.' };
      }
    }
    if (wholeOne < 0 || wholeTwo < 0 || numOne < 0 || numTwo < 0) {
      return { ok: false, error: 'Type numbers that are 0 or more in every box.' };
    }
    if (denOne === 0 || denTwo === 0) {
      return { ok: false, error: 'A denominator cannot be 0, because division by 0 is not defined. Type a denominator that is not 0.' };
    }
    if (operation !== '+' && operation !== '-') {
      return { ok: false, error: 'Pick plus or minus as the operation.' };
    }
    var first = toImproper(wholeOne, numOne, denOne);
    var second = toImproper(wholeTwo, numTwo, denTwo);
    var common = denOne * denTwo;
    var topOne = first * denTwo;
    var topTwo = second * denOne;
    var top = operation === '+' ? topOne + topTwo : topOne - topTwo;
    if (top < 0) {
      return { ok: false, error: 'The answer is negative, and this tool only works with answers that are 0 or more. Type a larger first number for a subtraction.' };
    }
    var simple = simplifyFraction(top, common);
    var out = fromImproper(simple.numerator, simple.denominator);
    return { ok: true, whole: out.whole, numerator: out.numerator, denominator: out.denominator, text: out.text };
  }

  function mixedValue(whole, numerator, denominator) {
    if (denominator === 0) { return NaN; }
    return whole + numerator / denominator;
  }

  function describeMixed(wholeOne, numOne, denOne, wholeTwo, numTwo, denTwo, operation) {
    var out = mixedNumberCalc(wholeOne, numOne, denOne, wholeTwo, numTwo, denTwo, operation);
    if (!out.ok) { return out.error; }
    var word = operation === '+' ? 'sum' : 'difference';
    return 'The ' + word + ' of the two mixed numbers is ' + out.text + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { roundTo: roundTo, formatNum: formatNum, gcd: gcd, toImproper: toImproper, simplifyFraction: simplifyFraction, fromImproper: fromImproper, mixedNumberCalc: mixedNumberCalc, mixedValue: mixedValue, describeMixed: describeMixed };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="mixed-number-calculator"]');
    if (!root) { return; }
    var wholeOneField = root.querySelector('#mixed-number-calculator-whole-one');
    var numOneField = root.querySelector('#mixed-number-calculator-num-one');
    var denOneField = root.querySelector('#mixed-number-calculator-den-one');
    var opField = root.querySelector('#mixed-number-calculator-operation');
    var wholeTwoField = root.querySelector('#mixed-number-calculator-whole-two');
    var numTwoField = root.querySelector('#mixed-number-calculator-num-two');
    var denTwoField = root.querySelector('#mixed-number-calculator-den-two');
    var result = root.querySelector('#mixed-number-calculator-result');
    var status = root.querySelector('#mixed-number-calculator-status');
    var visual = root.querySelector('#mixed-number-calculator-visual');
    if (!wholeOneField || !numOneField || !denOneField || !opField || !wholeTwoField || !numTwoField || !denTwoField || !result) { return; }

    var lastSummary = '';

    function fieldValues() {
      return {
        wholeOne: parseInt(wholeOneField.value, 10),
        numOne: parseInt(numOneField.value, 10),
        denOne: parseInt(denOneField.value, 10),
        wholeTwo: parseInt(wholeTwoField.value, 10),
        numTwo: parseInt(numTwoField.value, 10),
        denTwo: parseInt(denTwoField.value, 10),
        operation: opField.value
      };
    }

    function allFilled() {
      var fields = [wholeOneField, numOneField, denOneField, wholeTwoField, numTwoField, denTwoField];
      for (var i = 0; i < fields.length; i++) {
        if (fields[i].value === '') { return false; }
      }
      return true;
    }

    function renderVisual(values, out) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!values) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type two mixed numbers to see the bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var firstVal = mixedValue(values.wholeOne, values.numOne, values.denOne);
      var secondVal = mixedValue(values.wholeTwo, values.numTwo, values.denTwo);
      var answerVal = out && out.ok ? mixedValue(out.whole, out.numerator, out.denominator) : NaN;
      var top = 1;
      var nums = [firstVal, secondVal, answerVal];
      for (var k = 0; k < nums.length; k++) {
        if (!isNaN(nums[k]) && Math.abs(nums[k]) > top) { top = Math.abs(nums[k]); }
      }
      var pairs = [
        { label: 'First mixed number', value: firstVal, second: false },
        { label: 'Second mixed number', value: secondVal, second: true },
        { label: 'Answer', value: answerVal, second: false }
      ];
      for (var i = 0; i < pairs.length; i++) {
        var row = document.createElement('div');
        row.className = 'mixed-number-calculator-bar-row';
        var label = document.createElement('p');
        if (isNaN(pairs[i].value)) {
          label.textContent = pairs[i].label + ': not defined';
        } else {
          label.textContent = pairs[i].label + ': ' + formatNum(pairs[i].value, 2);
        }
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = pairs[i].second ? 'mixed-number-calculator-bar mixed-number-calculator-bar-second' : 'mixed-number-calculator-bar';
        var width = isNaN(pairs[i].value) ? 0 : roundTo(Math.abs(pairs[i].value) / top * 100, 1);
        bar.style.width = String(width) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', pairs[i].label);
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      if (!allFilled()) {
        result.textContent = 'Type two mixed numbers and pick an operation to see the answer.';
        lastSummary = '';
        renderVisual(null, null);
        return;
      }
      var v = fieldValues();
      var out = mixedNumberCalc(v.wholeOne, v.numOne, v.denOne, v.wholeTwo, v.numTwo, v.denTwo, v.operation);
      if (!out.ok) {
        result.textContent = out.error;
        lastSummary = '';
        renderVisual(v, out);
        return;
      }
      var firstText = String(v.wholeOne) + ' ' + String(v.numOne) + '/' + String(v.denOne);
      var secondText = String(v.wholeTwo) + ' ' + String(v.numTwo) + '/' + String(v.denTwo);
      var sign = v.operation === '+' ? '+' : '-';
      lastSummary = firstText + ' ' + sign + ' ' + secondText + ' = ' + out.text + '.';
      result.textContent = lastSummary;
      renderVisual(v, out);
    }

    function loadExample() {
      wholeOneField.value = '1';
      numOneField.value = '1';
      denOneField.value = '2';
      opField.value = '+';
      wholeTwoField.value = '2';
      numTwoField.value = '1';
      denTwoField.value = '2';
      compute();
      if (status) { status.textContent = 'Example loaded. 1 1/2 plus 2 1/2 equals 4.'; }
    }

    function clearAll() {
      var fields = [wholeOneField, numOneField, denOneField, wholeTwoField, numTwoField, denTwoField];
      for (var i = 0; i < fields.length; i++) { fields[i].value = ''; }
      opField.value = '+';
      lastSummary = '';
      result.textContent = 'Type two mixed numbers and pick an operation to see the answer.';
      if (status) { status.textContent = ''; }
      renderVisual(null, null);
    }

    var inputs = [wholeOneField, numOneField, denOneField, wholeTwoField, numTwoField, denTwoField];
    for (var j = 0; j < inputs.length; j++) {
      inputs[j].addEventListener('input', compute);
    }
    opField.addEventListener('change', compute);

    root.querySelector('#mixed-number-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#mixed-number-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#mixed-number-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'mixed-number-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#mixed-number-calculator-clear').addEventListener('click', clearAll);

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
