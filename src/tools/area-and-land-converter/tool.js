(function () {
  'use strict';

  var toSquareMetres = {
    'square millimetre': 0.000001,
    'square centimetre': 0.0001,
    'square metre': 1,
    'hectare': 10000,
    'square kilometre': 1000000,
    'square inch': 0.00064516,
    'square foot': 0.09290304,
    'square yard': 0.83612736,
    'acre': 4046.8564224,
    'square mile': 2589988.110336
  };

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 1000000) / 1000000;
    return String(r);
  }

  function parseInput(text) {
    if (typeof text !== 'string' || text.trim() === '') { return null; }
    var n = Number(text);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function convertValue(value, from, to) {
    if (typeof value !== 'number' || !isFinite(value)) { return null; }
    if (!toSquareMetres[from] || !toSquareMetres[to]) { return null; }
    return (value * toSquareMetres[from]) / toSquareMetres[to];
  }

  function resultText(value, from, to) {
    var out = convertValue(value, from, to);
    if (out === null) { return ''; }
    return formatNum(value) + ' ' + from + ' = ' + formatNum(out) + ' ' + to;
  }

  function converterVisual(value, from, to) {
    var out = convertValue(value, from, to);
    if (out === null) { return null; }
    var biggest = Math.max(Math.abs(value), Math.abs(out));
    if (biggest === 0) { biggest = 1; }
    return {
      input: { label: formatNum(value) + ' ' + from, width: Math.abs(value) / biggest * 100 },
      output: { label: formatNum(out) + ' ' + to, width: Math.abs(out) / biggest * 100 }
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseInput: parseInput, convertValue: convertValue, resultText: resultText, converterVisual: converterVisual, toSquareMetres: toSquareMetres };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="area-and-land-converter"]');
    if (!root) { return; }
    var valueField = root.querySelector('#area-and-land-converter-value');
    var fromField = root.querySelector('#area-and-land-converter-from');
    var toField = root.querySelector('#area-and-land-converter-to');
    var result = root.querySelector('#area-and-land-converter-result');
    var status = root.querySelector('#area-and-land-converter-status');
    var visual = root.querySelector('#area-and-land-converter-visual');
    if (!valueField || !fromField || !toField || !result) { return; }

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
        row.className = 'area-and-land-converter-bar-row';
        var label = document.createElement('p');
        label.className = 'area-and-land-converter-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'area-and-land-converter-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var value = parseInput(valueField.value);
      if (value === null) {
        result.textContent = 'Type a value first, for example 1. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var out = convertValue(value, fromField.value, toField.value);
      if (out === null) {
        result.textContent = 'Choose a unit from each list to convert the area.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = resultText(value, fromField.value, toField.value);
      result.textContent = lastSummary;
      renderBars([
        { label: formatNum(value) + ' ' + fromField.value, value: value },
        { label: formatNum(out) + ' ' + toField.value, value: out }
      ]);
    }

    function loadExample() {
      valueField.value = '1';
      fromField.value = 'hectare';
      toField.value = 'square metre';
      compute();
      if (status) { status.textContent = 'Example loaded. 1 hectare is 10000 square metres.'; }
    }

    function clearAll() {
      valueField.value = '';
      lastSummary = '';
      result.textContent = 'Type a value and pick two units to convert area.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    valueField.addEventListener('input', compute);
    fromField.addEventListener('change', compute);
    toField.addEventListener('change', compute);

    root.querySelector('#area-and-land-converter-example').addEventListener('click', loadExample);

    root.querySelector('#area-and-land-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; }, function () { status.textContent = 'Copy did not work. Select the result and copy it by hand.'; });
      } else {
        status.textContent = 'Copy is not available here. Select the result and copy it by hand.';
      }
    });

    root.querySelector('#area-and-land-converter-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'area-and-land-converter-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#area-and-land-converter-clear').addEventListener('click', clearAll);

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
