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

  function parsePlaces(text) {
    if (typeof text !== 'string') { return null; }
    if (text.trim() === '') { return null; }
    var n = Number(text);
    if (!isFinite(n)) { return null; }
    if (Math.floor(n) !== n) { return null; }
    if (n < 0 || n > 10) { return null; }
    return n;
  }

  function roundHalfUp(value, places) {
    var factor = Math.pow(10, places);
    var scaled = value * factor;
    var rounded = Math.sign(scaled) * Math.floor(Math.abs(scaled) + 0.5 + 1e-9);
    return rounded / factor;
  }

  function roundHalfDown(value, places) {
    var factor = Math.pow(10, places);
    var scaled = value * factor;
    var rounded = Math.sign(scaled) * Math.ceil(Math.abs(scaled) - 0.5 - 1e-9);
    return rounded / factor;
  }

  function roundNumber(value, places, method) {
    if (typeof value !== 'number' || !isFinite(value)) { return null; }
    if (typeof places !== 'number' || !isFinite(places)) { return null; }
    if (Math.floor(places) !== places || places < 0 || places > 10) { return null; }
    if (method === 'half-up') { return roundHalfUp(value, places); }
    if (method === 'half-down') { return roundHalfDown(value, places); }
    return null;
  }

  function roundingSummary(value, places, method) {
    var rounded = roundNumber(value, places, method);
    if (rounded === null) { return ''; }
    var methodName = method === 'half-down' ? 'round half down' : 'round half up';
    return formatNum(value) + ' rounded to ' + places + ' decimal place' + (places === 1 ? '' : 's') + ' is ' + formatNum(rounded) + ' using ' + methodName + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, parsePlaces: parsePlaces, roundHalfUp: roundHalfUp, roundHalfDown: roundHalfDown, roundNumber: roundNumber, roundingSummary: roundingSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="rounding-calculator"]');
    if (!root) { return; }
    var numberField = root.querySelector('#rounding-calculator-number');
    var placesField = root.querySelector('#rounding-calculator-places');
    var methodField = root.querySelector('#rounding-calculator-method');
    var result = root.querySelector('#rounding-calculator-result');
    var status = root.querySelector('#rounding-calculator-status');
    var visual = root.querySelector('#rounding-calculator-visual');
    if (!numberField || !placesField || !methodField || !result) { return; }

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
        row.className = 'rounding-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'rounding-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'rounding-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var value = parseNum(numberField.value);
      var places = parsePlaces(placesField.value);
      if (value === null || places === null) {
        result.textContent = 'Type a number and a whole number of decimal places from 0 to 10, for example 123.456 and 2. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = roundingSummary(value, places, methodField.value);
      result.textContent = lastSummary;
      var rounded = roundNumber(value, places, methodField.value);
      renderBars([
        { label: 'Original number', value: value },
        { label: 'Rounded number', value: rounded }
      ]);
    }

    function loadExample() {
      numberField.value = '123.456';
      placesField.value = '2';
      methodField.value = 'half-up';
      compute();
      if (status) { status.textContent = 'Example loaded. 123.456 rounded to 2 decimal places is 123.46 using round half up.'; }
    }

    function clearAll() {
      numberField.value = '';
      placesField.value = '';
      lastSummary = '';
      result.textContent = 'Type a number and the decimal places to round it to.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numberField.addEventListener('input', compute);
    placesField.addEventListener('input', compute);
    methodField.addEventListener('change', compute);

    root.querySelector('#rounding-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#rounding-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#rounding-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'rounding-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#rounding-calculator-clear').addEventListener('click', clearAll);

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
