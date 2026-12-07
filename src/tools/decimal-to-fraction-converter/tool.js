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

  function decimalToFraction(value) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) {
      return { ok: false, error: 'Type a valid decimal number.' };
    }
    var scale = 1000000;
    var scaled = Math.round(value * scale);
    if (scaled === 0) {
      return { ok: true, numerator: 0, denominator: 1, text: '0/1' };
    }
    var divisor = gcd(scaled, scale);
    var numerator = scaled / divisor;
    var denominator = scale / divisor;
    return { ok: true, numerator: numerator, denominator: denominator, text: String(numerator) + '/' + String(denominator) };
  }

  function describeDecimal(value) {
    var out = decimalToFraction(value);
    if (!out.ok) { return out.error; }
    return 'The decimal ' + formatNum(value, 6) + ' equals the fraction ' + out.text + ' in its simplest form.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { roundTo: roundTo, formatNum: formatNum, gcd: gcd, decimalToFraction: decimalToFraction, describeDecimal: describeDecimal };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="decimal-to-fraction-converter"]');
    if (!root) { return; }
    var decField = root.querySelector('#decimal-to-fraction-converter-decimal');
    var result = root.querySelector('#decimal-to-fraction-converter-result');
    var status = root.querySelector('#decimal-to-fraction-converter-status');
    var visual = root.querySelector('#decimal-to-fraction-converter-visual');
    if (!decField || !result) { return; }

    var lastSummary = '';

    function renderVisual(value, out) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (isNaN(value) || !out || !out.ok) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a decimal to see the bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var top = Math.max(Math.abs(out.numerator), Math.abs(out.denominator), 1);
      var pairs = [
        { label: 'Numerator', value: out.numerator, second: false },
        { label: 'Denominator', value: out.denominator, second: true }
      ];
      for (var i = 0; i < pairs.length; i++) {
        var row = document.createElement('div');
        row.className = 'decimal-to-fraction-converter-bar-row';
        var label = document.createElement('p');
        label.textContent = pairs[i].label + ': ' + formatNum(pairs[i].value, 6);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = pairs[i].second ? 'decimal-to-fraction-converter-bar decimal-to-fraction-converter-bar-second' : 'decimal-to-fraction-converter-bar';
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
      var value = parseFloat(decField.value);
      if (decField.value === '' || isNaN(value)) {
        result.textContent = 'Type a decimal to see the simplified fraction.';
        lastSummary = '';
        renderVisual(NaN, null);
        return;
      }
      var summary = describeDecimal(value);
      var check = decimalToFraction(value);
      if (!check.ok) {
        result.textContent = summary;
        lastSummary = '';
        renderVisual(value, null);
        return;
      }
      lastSummary = summary;
      result.textContent = summary;
      renderVisual(value, check);
    }

    function loadExample() {
      decField.value = '0.75';
      compute();
      if (status) { status.textContent = 'Example loaded. 0.75 equals 3 over 4.'; }
    }

    function clearAll() {
      decField.value = '';
      lastSummary = '';
      result.textContent = 'Type a decimal to see the simplified fraction.';
      if (status) { status.textContent = ''; }
      renderVisual(NaN, null);
    }

    decField.addEventListener('input', compute);

    root.querySelector('#decimal-to-fraction-converter-example').addEventListener('click', loadExample);

    root.querySelector('#decimal-to-fraction-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#decimal-to-fraction-converter-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'decimal-to-fraction-converter-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#decimal-to-fraction-converter-clear').addEventListener('click', clearAll);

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
