(function () {
  'use strict';

  var toLitres = {
    'millilitre': 0.001,
    'litre': 1,
    'cubic centimetre': 0.001,
    'cubic metre': 1000,
    'cubic inch': 0.016387064,
    'cubic foot': 28.316846592,
    'US gallon': 3.785411784,
    'US fluid ounce': 0.0295735295625,
    'US cup': 0.2365882365,
    'US pint': 0.473176473,
    'US quart': 0.946352946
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
    if (!toLitres[from] || !toLitres[to]) { return null; }
    return (value * toLitres[from]) / toLitres[to];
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
    module.exports = { formatNum: formatNum, parseInput: parseInput, convertValue: convertValue, resultText: resultText, converterVisual: converterVisual, toLitres: toLitres };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="volume-converter"]');
    if (!root) { return; }
    var valueField = root.querySelector('#volume-converter-value');
    var fromField = root.querySelector('#volume-converter-from');
    var toField = root.querySelector('#volume-converter-to');
    var result = root.querySelector('#volume-converter-result');
    var status = root.querySelector('#volume-converter-status');
    var visual = root.querySelector('#volume-converter-visual');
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
        row.className = 'volume-converter-bar-row';
        var label = document.createElement('p');
        label.className = 'volume-converter-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'volume-converter-bar';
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
        result.textContent = 'Choose a unit from each list to convert the volume.';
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
      fromField.value = 'litre';
      toField.value = 'millilitre';
      compute();
      if (status) { status.textContent = 'Example loaded. 1 litre is 1000 millilitres.'; }
    }

    function clearAll() {
      valueField.value = '';
      lastSummary = '';
      result.textContent = 'Type a value and pick two units to convert volume.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    valueField.addEventListener('input', compute);
    fromField.addEventListener('change', compute);
    toField.addEventListener('change', compute);

    root.querySelector('#volume-converter-example').addEventListener('click', loadExample);

    root.querySelector('#volume-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; }, function () { status.textContent = 'Copy did not work. Select the result and copy it by hand.'; });
      } else {
        status.textContent = 'Copy is not available here. Select the result and copy it by hand.';
      }
    });

    root.querySelector('#volume-converter-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'volume-converter-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#volume-converter-clear').addEventListener('click', clearAll);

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
