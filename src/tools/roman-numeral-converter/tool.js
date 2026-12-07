(function () {
  'use strict';

  var ROMAN_TABLE = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseWholeNumber(text) {
    if (typeof text !== 'string') { return null; }
    var t = text.trim();
    if (t === '') { return null; }
    if (!/^-?\d+$/.test(t)) { return null; }
    var n = Number(t);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function toRoman(n) {
    if (typeof n !== 'number' || !isFinite(n) || Math.floor(n) !== n || n < 1 || n > 3999) { return null; }
    var out = '';
    var rest = n;
    for (var i = 0; i < ROMAN_TABLE.length; i++) {
      while (rest >= ROMAN_TABLE[i][0]) {
        out += ROMAN_TABLE[i][1];
        rest -= ROMAN_TABLE[i][0];
      }
    }
    return out;
  }

  function fromRoman(text) {
    if (typeof text !== 'string') { return null; }
    var s = text.trim().toUpperCase();
    if (s === '') { return null; }
    if (!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s)) { return null; }
    var values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    var total = 0;
    for (var i = 0; i < s.length; i++) {
      var cur = values[s.charAt(i)];
      var next = i + 1 < s.length ? values[s.charAt(i + 1)] : 0;
      if (cur < next) { total -= cur; } else { total += cur; }
    }
    return total;
  }

  function placeParts(n) {
    return [
      { label: 'Thousands', value: Math.floor(n / 1000) * 1000 },
      { label: 'Hundreds', value: Math.floor(n / 100) % 10 * 100 },
      { label: 'Tens', value: Math.floor(n / 10) % 10 * 10 },
      { label: 'Ones', value: n % 10 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseWholeNumber: parseWholeNumber, toRoman: toRoman, fromRoman: fromRoman, placeParts: placeParts };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="roman-numeral-converter"]');
    if (!root) { return; }
    var directionField = root.querySelector('#roman-numeral-converter-direction');
    var inputField = root.querySelector('#roman-numeral-converter-input');
    var result = root.querySelector('#roman-numeral-converter-result');
    var status = root.querySelector('#roman-numeral-converter-status');
    var visual = root.querySelector('#roman-numeral-converter-visual');
    if (!directionField || !inputField || !result) { return; }

    var lastSummary = '';

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a value to see the bars.';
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
        row.className = 'roman-numeral-converter-bar-row';
        var label = document.createElement('p');
        label.className = 'roman-numeral-converter-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'roman-numeral-converter-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var direction = directionField.value;
      if (direction === 'from-roman') {
        var n = fromRoman(inputField.value);
        if (n === null) {
          result.textContent = 'Type a valid Roman numeral, using only the letters I, V, X, L, C, D and M in the correct order, for example MMXXIV.';
          lastSummary = '';
          renderBars([]);
          return;
        }
        lastSummary = inputField.value.trim().toUpperCase() + ' is ' + n + '.';
        result.textContent = lastSummary;
        renderBars(placeParts(n));
        return;
      }
      var num = parseWholeNumber(inputField.value);
      if (num === null) {
        result.textContent = 'Type a whole number from 1 to 3999, for example 2024. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var roman = toRoman(num);
      if (roman === null) {
        result.textContent = 'Type a whole number from 1 to 3999. Numbers below 1 or above 3999 have no Roman numeral in this system.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = num + ' is ' + roman + '.';
      result.textContent = lastSummary;
      renderBars(placeParts(num));
    }

    function loadExample() {
      directionField.value = 'to-roman';
      inputField.value = '2024';
      compute();
      if (status) { status.textContent = 'Example loaded. 2024 is MMXXIV.'; }
    }

    function clearAll() {
      inputField.value = '';
      lastSummary = '';
      result.textContent = 'Type a number from 1 to 3999, or a Roman numeral, to convert it.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    directionField.addEventListener('change', compute);
    inputField.addEventListener('input', compute);

    root.querySelector('#roman-numeral-converter-example').addEventListener('click', loadExample);

    root.querySelector('#roman-numeral-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#roman-numeral-converter-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'roman-numeral-converter-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#roman-numeral-converter-clear').addEventListener('click', clearAll);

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
