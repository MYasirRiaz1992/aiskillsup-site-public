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

  function formatMantissa(m) {
    return String(Number(m.toPrecision(10)));
  }

  function toScientific(n) {
    if (typeof n !== 'number' || !isFinite(n)) { return null; }
    if (n === 0) { return { mantissa: 0, exponent: 0 }; }
    var exponent = Math.floor(Math.log10(Math.abs(n)));
    var mantissa = n / Math.pow(10, exponent);
    mantissa = Number(mantissa.toPrecision(10));
    if (Math.abs(mantissa) >= 10) {
      mantissa = mantissa / 10;
      exponent += 1;
    }
    return { mantissa: mantissa, exponent: exponent };
  }

  function fromScientific(mantissa, exponent) {
    if (typeof mantissa !== 'number' || !isFinite(mantissa)) { return null; }
    if (typeof exponent !== 'number' || !isFinite(exponent) || Math.floor(exponent) !== exponent) { return null; }
    var result = mantissa * Math.pow(10, exponent);
    return Number(result.toPrecision(12));
  }

  function formatScientific(mantissa, exponent) {
    return formatMantissa(mantissa) + ' x 10^' + exponent;
  }

  function scientificSummary(n) {
    var s = toScientific(n);
    if (!s) { return ''; }
    return formatNum(n) + ' is ' + formatScientific(s.mantissa, s.exponent) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNumber: parseNumber, formatMantissa: formatMantissa, toScientific: toScientific, fromScientific: fromScientific, formatScientific: formatScientific, scientificSummary: scientificSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="scientific-notation-converter"]');
    if (!root) { return; }
    var decimalField = root.querySelector('#scientific-notation-converter-decimal');
    var mantissaField = root.querySelector('#scientific-notation-converter-mantissa');
    var exponentField = root.querySelector('#scientific-notation-converter-exponent');
    var result = root.querySelector('#scientific-notation-converter-result');
    var status = root.querySelector('#scientific-notation-converter-status');
    var visual = root.querySelector('#scientific-notation-converter-visual');
    if (!decimalField || !mantissaField || !exponentField || !result) { return; }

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
        row.className = 'scientific-notation-converter-bar-row';
        var label = document.createElement('p');
        label.className = 'scientific-notation-converter-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'scientific-notation-converter-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function showBars(decimalValue, mantissa, exponent) {
      renderBars([
        { label: 'Decimal value', value: decimalValue },
        { label: 'Mantissa', value: mantissa },
        { label: 'Exponent', value: exponent }
      ]);
    }

    function computeFromDecimal() {
      var n = parseNumber(decimalField.value);
      if (n === null) {
        result.textContent = 'Type a decimal number in the first box, for example 12300 or 0.0045. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var s = toScientific(n);
      mantissaField.value = formatMantissa(s.mantissa);
      exponentField.value = String(s.exponent);
      lastSummary = scientificSummary(n);
      result.textContent = lastSummary;
      showBars(n, s.mantissa, s.exponent);
    }

    function computeFromScientific() {
      var mantissa = parseNumber(mantissaField.value);
      var exponent = parseNumber(exponentField.value);
      if (mantissa === null || exponent === null || Math.floor(exponent) !== exponent) {
        result.textContent = 'Type a mantissa and a whole number exponent, for example 1.23 and 4. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      var n = fromScientific(mantissa, exponent);
      decimalField.value = formatNum(n);
      lastSummary = formatScientific(mantissa, exponent) + ' is ' + formatNum(n) + '.';
      result.textContent = lastSummary;
      showBars(n, mantissa, exponent);
    }

    function loadExample() {
      decimalField.value = '12300';
      computeFromDecimal();
      if (status) { status.textContent = 'Example loaded. 12300 is 1.23 x 10^4.'; }
    }

    function clearAll() {
      decimalField.value = '';
      mantissaField.value = '';
      exponentField.value = '';
      lastSummary = '';
      result.textContent = 'Type a decimal number, or a mantissa and an exponent, to convert it.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    decimalField.addEventListener('input', computeFromDecimal);
    mantissaField.addEventListener('input', computeFromScientific);
    exponentField.addEventListener('input', computeFromScientific);

    root.querySelector('#scientific-notation-converter-example').addEventListener('click', loadExample);

    root.querySelector('#scientific-notation-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#scientific-notation-converter-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'scientific-notation-converter-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#scientific-notation-converter-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    computeFromDecimal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
