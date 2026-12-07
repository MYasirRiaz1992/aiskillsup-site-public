(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNum(text) {
    if (typeof text !== 'string') { return null; }
    if (text.trim() === '') { return null; }
    var n = Number(text);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function hypotenuse(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') { return null; }
    if (!isFinite(a) || !isFinite(b)) { return null; }
    if (a <= 0 || b <= 0) { return null; }
    return Math.sqrt(a * a + b * b);
  }

  function missingLeg(hyp, other) {
    if (typeof hyp !== 'number' || typeof other !== 'number') { return null; }
    if (!isFinite(hyp) || !isFinite(other)) { return null; }
    if (hyp <= 0 || other <= 0) { return null; }
    if (other >= hyp) { return null; }
    return Math.sqrt(hyp * hyp - other * other);
  }

  function pythagoreanResult(mode, first, second) {
    if (mode === 'hypotenuse') { return hypotenuse(first, second); }
    if (mode === 'leg-a') { return missingLeg(first, second); }
    if (mode === 'leg-b') { return missingLeg(first, second); }
    return null;
  }

  function pythagoreanSummary(mode, first, second) {
    var answer = pythagoreanResult(mode, first, second);
    if (answer === null) { return ''; }
    if (mode === 'hypotenuse') {
      return 'With sides ' + formatNum(first) + ' and ' + formatNum(second) + ', the hypotenuse is ' + formatNum(answer) + '.';
    }
    if (mode === 'leg-a') {
      return 'With hypotenuse ' + formatNum(first) + ' and side b ' + formatNum(second) + ', side a is ' + formatNum(answer) + '.';
    }
    return 'With hypotenuse ' + formatNum(first) + ' and side a ' + formatNum(second) + ', side b is ' + formatNum(answer) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, hypotenuse: hypotenuse, missingLeg: missingLeg, pythagoreanResult: pythagoreanResult, pythagoreanSummary: pythagoreanSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="pythagorean-theorem-calculator"]');
    if (!root) { return; }
    var modeField = root.querySelector('#pythagorean-theorem-calculator-mode');
    var firstField = root.querySelector('#pythagorean-theorem-calculator-first');
    var secondField = root.querySelector('#pythagorean-theorem-calculator-second');
    var result = root.querySelector('#pythagorean-theorem-calculator-result');
    var status = root.querySelector('#pythagorean-theorem-calculator-status');
    var visual = root.querySelector('#pythagorean-theorem-calculator-visual');
    if (!modeField || !firstField || !secondField || !result) { return; }

    var lastSummary = '';

    function updateLabels() {
      var firstLabel = root.querySelector('label[for="pythagorean-theorem-calculator-first"]');
      var secondLabel = root.querySelector('label[for="pythagorean-theorem-calculator-second"]');
      if (modeField.value === 'hypotenuse') {
        firstLabel.textContent = 'Side a';
        secondLabel.textContent = 'Side b';
      } else if (modeField.value === 'leg-a') {
        firstLabel.textContent = 'Hypotenuse (c)';
        secondLabel.textContent = 'Side b';
      } else {
        firstLabel.textContent = 'Hypotenuse (c)';
        secondLabel.textContent = 'Side a';
      }
    }

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type two sides to see the bars.';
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
        row.className = 'pythagorean-theorem-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'pythagorean-theorem-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'pythagorean-theorem-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      updateLabels();
      var first = parseNum(firstField.value);
      var second = parseNum(secondField.value);
      if (first === null || second === null) {
        result.textContent = 'Type two side lengths that are above 0, for example 3 and 4. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var answer = pythagoreanResult(modeField.value, first, second);
      if (answer === null) {
        result.textContent = 'The two sides do not form a right triangle this way. When you solve for a leg, the hypotenuse must be longer than the other side you typed.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = pythagoreanSummary(modeField.value, first, second);
      result.textContent = lastSummary;
      var items = [];
      if (modeField.value === 'hypotenuse') {
        items.push({ label: 'Side a', value: first });
        items.push({ label: 'Side b', value: second });
        items.push({ label: 'Hypotenuse c', value: answer });
      } else if (modeField.value === 'leg-a') {
        items.push({ label: 'Hypotenuse c', value: first });
        items.push({ label: 'Side b', value: second });
        items.push({ label: 'Side a', value: answer });
      } else {
        items.push({ label: 'Hypotenuse c', value: first });
        items.push({ label: 'Side a', value: second });
        items.push({ label: 'Side b', value: answer });
      }
      renderBars(items);
    }

    function loadExample() {
      modeField.value = 'hypotenuse';
      firstField.value = '3';
      secondField.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. With sides 3 and 4, the hypotenuse is 5.'; }
    }

    function clearAll() {
      firstField.value = '';
      secondField.value = '';
      lastSummary = '';
      result.textContent = 'Type two sides of a right triangle to find the missing side.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    modeField.addEventListener('change', compute);
    firstField.addEventListener('input', compute);
    secondField.addEventListener('input', compute);

    root.querySelector('#pythagorean-theorem-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#pythagorean-theorem-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#pythagorean-theorem-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'pythagorean-theorem-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#pythagorean-theorem-calculator-clear').addEventListener('click', clearAll);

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
