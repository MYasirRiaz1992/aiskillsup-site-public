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

  function parseCount(text) {
    if (typeof text !== 'string') { return null; }
    var t = text.trim();
    if (t === '') { return null; }
    if (!/^-?\d+$/.test(t)) { return null; }
    var n = Number(t);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function roundToSigFigs(n, count) {
    if (typeof n !== 'number' || !isFinite(n)) { return null; }
    if (typeof count !== 'number' || Math.floor(count) !== count || count < 1 || count > 21) { return null; }
    return Number(n.toPrecision(count));
  }

  function sigFigsSummary(n, count) {
    var rounded = roundToSigFigs(n, count);
    if (rounded === null) { return ''; }
    return formatNum(n) + ' to ' + count + ' significant figures is ' + formatNum(rounded) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNumber: parseNumber, parseCount: parseCount, roundToSigFigs: roundToSigFigs, sigFigsSummary: sigFigsSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="significant-figures-calculator"]');
    if (!root) { return; }
    var numberField = root.querySelector('#significant-figures-calculator-number');
    var countField = root.querySelector('#significant-figures-calculator-count');
    var result = root.querySelector('#significant-figures-calculator-result');
    var status = root.querySelector('#significant-figures-calculator-status');
    var visual = root.querySelector('#significant-figures-calculator-visual');
    if (!numberField || !countField || !result) { return; }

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
        row.className = 'significant-figures-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'significant-figures-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'significant-figures-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      var n = parseNumber(numberField.value);
      if (n === null) {
        result.textContent = 'Type a number in the first box, for example 123.456. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var count = parseCount(countField.value);
      if (count === null || count < 1 || count > 21) {
        result.textContent = 'Type a whole number from 1 to 21 for the count of significant figures. Counts below 1 or above 21 cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var rounded = roundToSigFigs(n, count);
      lastSummary = sigFigsSummary(n, count);
      result.textContent = lastSummary;
      renderBars([
        { label: 'Original number', value: n },
        { label: 'Rounded number', value: rounded }
      ]);
    }

    function loadExample() {
      numberField.value = '123.456';
      countField.value = '3';
      compute();
      if (status) { status.textContent = 'Example loaded. 123.456 to 3 significant figures is 123.'; }
    }

    function clearAll() {
      numberField.value = '';
      countField.value = '';
      lastSummary = '';
      result.textContent = 'Type a number and a count of significant figures to round it.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    numberField.addEventListener('input', compute);
    countField.addEventListener('input', compute);

    root.querySelector('#significant-figures-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#significant-figures-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#significant-figures-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'significant-figures-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#significant-figures-calculator-clear').addEventListener('click', clearAll);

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
