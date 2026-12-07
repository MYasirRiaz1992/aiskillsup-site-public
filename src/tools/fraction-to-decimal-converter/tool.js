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

  function fractionToDecimal(numerator, denominator) {
    if (typeof numerator !== 'number' || typeof denominator !== 'number' || isNaN(numerator) || isNaN(denominator) || !isFinite(numerator) || !isFinite(denominator)) {
      return { ok: false, error: 'Type two valid numbers.' };
    }
    if (denominator === 0) {
      return { ok: false, error: 'The denominator cannot be 0, because division by 0 is not defined. Type a denominator that is not 0.' };
    }
    var value = roundTo(numerator / denominator, 6);
    return { ok: true, value: value };
  }

  function describeFraction(numerator, denominator) {
    var out = fractionToDecimal(numerator, denominator);
    if (!out.ok) { return out.error; }
    return 'The fraction ' + formatNum(numerator, 6) + '/' + formatNum(denominator, 6) + ' equals the decimal ' + formatNum(out.value, 6) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { roundTo: roundTo, formatNum: formatNum, fractionToDecimal: fractionToDecimal, describeFraction: describeFraction };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="fraction-to-decimal-converter"]');
    if (!root) { return; }
    var numField = root.querySelector('#fraction-to-decimal-converter-numerator');
    var denField = root.querySelector('#fraction-to-decimal-converter-denominator');
    var result = root.querySelector('#fraction-to-decimal-converter-result');
    var status = root.querySelector('#fraction-to-decimal-converter-status');
    var visual = root.querySelector('#fraction-to-decimal-converter-visual');
    if (!numField || !denField || !result) { return; }

    var lastSummary = '';

    function renderVisual(numerator, denominator, value) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (isNaN(numerator) || isNaN(denominator) || typeof value !== 'number' || isNaN(value)) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a fraction to see the bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var top = Math.max(Math.abs(numerator), Math.abs(denominator), 1);
      var pairs = [
        { label: 'Numerator', value: numerator, second: false },
        { label: 'Denominator', value: denominator, second: true }
      ];
      for (var i = 0; i < pairs.length; i++) {
        var row = document.createElement('div');
        row.className = 'fraction-to-decimal-converter-bar-row';
        var label = document.createElement('p');
        label.textContent = pairs[i].label + ': ' + formatNum(pairs[i].value, 6);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = pairs[i].second ? 'fraction-to-decimal-converter-bar fraction-to-decimal-converter-bar-second' : 'fraction-to-decimal-converter-bar';
        bar.style.width = String(roundTo(Math.abs(pairs[i].value) / top * 100, 1)) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', pairs[i].label + ' ' + formatNum(pairs[i].value, 6));
        row.appendChild(bar);
        visual.appendChild(row);
      }
      var note = document.createElement('p');
      var shown = Math.min(Math.abs(value), 1) * 100;
      note.textContent = 'The decimal ' + formatNum(value, 6) + ' fills ' + formatNum(roundTo(shown, 1), 1) + ' percent of one whole.';
      visual.appendChild(note);
    }

    function compute() {
      var numerator = parseFloat(numField.value);
      var denominator = parseFloat(denField.value);
      if (numField.value === '' || denField.value === '' || isNaN(numerator) || isNaN(denominator)) {
        result.textContent = 'Type a numerator and a denominator to see the decimal.';
        lastSummary = '';
        renderVisual(NaN, NaN, NaN);
        return;
      }
      var summary = describeFraction(numerator, denominator);
      var check = fractionToDecimal(numerator, denominator);
      if (!check.ok) {
        result.textContent = summary;
        lastSummary = '';
        renderVisual(numerator, denominator, NaN);
        return;
      }
      lastSummary = summary;
      result.textContent = summary;
      renderVisual(numerator, denominator, check.value);
    }

    function loadExample() {
      numField.value = '3';
      denField.value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. 3 over 4 equals 0.75.'; }
    }

    function clearAll() {
      numField.value = '';
      denField.value = '';
      lastSummary = '';
      result.textContent = 'Type a numerator and a denominator to see the decimal.';
      if (status) { status.textContent = ''; }
      renderVisual(NaN, NaN, NaN);
    }

    numField.addEventListener('input', compute);
    denField.addEventListener('input', compute);

    root.querySelector('#fraction-to-decimal-converter-example').addEventListener('click', loadExample);

    root.querySelector('#fraction-to-decimal-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#fraction-to-decimal-converter-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'fraction-to-decimal-converter-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#fraction-to-decimal-converter-clear').addEventListener('click', clearAll);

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
