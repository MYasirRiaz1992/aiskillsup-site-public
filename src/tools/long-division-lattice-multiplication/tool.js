(function () {
  'use strict';

  function readWholeNumber(value, name, maxDigits) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a whole number for ' + name + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num) || Math.floor(num) !== num) {
      throw new Error(name + ' must be a whole number.');
    }
    if (num < 0) {
      throw new Error(name + ' must be zero or more.');
    }
    if (String(num).length > maxDigits) {
      throw new Error(name + ' must have at most ' + maxDigits + ' digits.');
    }
    return num;
  }

  // Long division of two whole numbers. Returns the quotient, the
  // remainder and one step per digit of the dividend.
  function longDivision(dividend, divisor) {
    if (divisor === 0) {
      throw new Error('The divisor cannot be zero.');
    }
    var digits = String(dividend).split('');
    var current = 0;
    var quotientDigits = [];
    var steps = [];
    for (var i = 0; i < digits.length; i++) {
      var digit = Number(digits[i]);
      current = current * 10 + digit;
      var q = Math.floor(current / divisor);
      var product = q * divisor;
      var rest = current - product;
      steps.push('Bring down ' + digit + ' to make ' + current + '. ' + divisor + ' goes into ' + current + ' ' + q + ' times: ' + q + ' x ' + divisor + ' = ' + product + ', remainder ' + rest + '.');
      quotientDigits.push(q);
      current = rest;
    }
    var quotient = Number(quotientDigits.join(''));
    return { quotient: quotient, remainder: current, steps: steps };
  }

  // Lattice multiplication of two whole numbers up to 3 digits each.
  // Each pair of digits is multiplied, then the diagonals are added from
  // the right with carries, which gives the product.
  function latticeMultiply(a, b) {
    var aDigits = String(a).split('').map(function (d) { return Number(d); });
    var bDigits = String(b).split('').map(function (d) { return Number(d); });
    var n = aDigits.length;
    var m = bDigits.length;
    var cellLines = [];
    var diagSums = [];
    for (var k = 0; k < n + m - 1; k++) { diagSums.push(0); }
    for (var i = 0; i < n; i++) {
      for (var j = 0; j < m; j++) {
        var product = aDigits[i] * bDigits[j];
        cellLines.push(aDigits[i] + ' x ' + bDigits[j] + ' = ' + product);
        diagSums[i + j] = diagSums[i + j] + product;
      }
    }
    // Add the diagonals from the right (largest index first), carrying
    // tens to the next diagonal on the left.
    var resultDigits = [];
    var carry = 0;
    var diagLines = [];
    for (var d = n + m - 2; d >= 0; d--) {
      var total = diagSums[d] + carry;
      var digit = total % 10;
      carry = Math.floor(total / 10);
      resultDigits.unshift(digit);
      diagLines.unshift('Diagonal ' + (d + 1) + ' sums to ' + diagSums[d] + ', giving digit ' + digit + (Math.floor(total / 10) > 0 ? ' with ' + Math.floor(total / 10) + ' carried' : '') + '.');
    }
    while (carry > 0) {
      resultDigits.unshift(carry % 10);
      carry = Math.floor(carry / 10);
    }
    while (resultDigits.length > 1 && resultDigits[0] === 0) { resultDigits.shift(); }
    var productOut = Number(resultDigits.join(''));
    var steps = [];
    steps.push('Multiply each pair of digits: ' + cellLines.join(', ') + '.');
    steps.push('Add along the diagonals from the right: ' + diagLines.join(' '));
    steps.push('Reading the digits from left to right gives ' + productOut + '.');
    return { product: productOut, steps: steps, diagonals: diagSums };
  }

  function longDivisionResultText(mode, values) {
    if (mode === 'multiplication') {
      var out = latticeMultiply(values.m1, values.m2);
      return values.m1 + ' x ' + values.m2 + ' = ' + out.product + '. Steps: ' + out.steps.join(' ');
    }
    var div = longDivision(values.dividend, values.divisor);
    var text = values.dividend + ' / ' + values.divisor + ' = ' + div.quotient + ' remainder ' + div.remainder + '. Steps: ' + div.steps.join(' ');
    return text;
  }

  function longDivisionVisual(mode, values) {
    var bars = [];
    var text = '';
    if (mode === 'multiplication') {
      var out;
      try { out = latticeMultiply(values.m1, values.m2); } catch (e) { return null; }
      bars.push({ label: values.m1 + ' x ' + values.m2 + ' = ' + out.product, value: out.product, width: 100 });
      text = 'The product is ' + out.product + '.';
    } else {
      var div;
      try { div = longDivision(values.dividend, values.divisor); } catch (e) { return null; }
      var maxAbs = Math.max(div.quotient, div.remainder, 1);
      bars.push({ label: 'Quotient: ' + div.quotient, value: div.quotient, width: div.quotient / maxAbs * 100 });
      bars.push({ label: 'Remainder: ' + div.remainder, value: div.remainder, width: div.remainder / maxAbs * 100 });
      text = 'Quotient ' + div.quotient + ', remainder ' + div.remainder + '.';
    }
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { longDivision: longDivision, latticeMultiply: latticeMultiply, longDivisionResultText: longDivisionResultText, longDivisionVisual: longDivisionVisual };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }

  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="long-division-lattice-multiplication"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#ld-mode');
    var dividendInput = root.querySelector('#ld-dividend');
    var divisorInput = root.querySelector('#ld-divisor');
    var m1Input = root.querySelector('#ld-m1');
    var m2Input = root.querySelector('#ld-m2');
    var result = root.querySelector('#ld-result');
    var error = root.querySelector('#ld-error');
    var status = root.querySelector('#ld-status');
    var visualEmpty = root.querySelector('#ld-visual-empty');
    var visualContent = root.querySelector('#ld-visual-content');
    var visualText = root.querySelector('#ld-visual-text');
    var visualBars = root.querySelector('#ld-visual-bars');
    if (!modeInput || !dividendInput || !divisorInput || !m1Input || !m2Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'ld-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ld-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readValues() {
      var mode = modeInput.value;
      if (mode === 'multiplication') {
        return {
          mode: mode,
          m1: readWholeNumber(m1Input.value, 'the first number', 3),
          m2: readWholeNumber(m2Input.value, 'the second number', 3)
        };
      }
      return {
        mode: mode,
        dividend: readWholeNumber(dividendInput.value, 'the dividend', 12),
        divisor: readWholeNumber(divisorInput.value, 'the divisor', 12)
      };
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var values;
      try { values = readValues(); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = longDivisionResultText(values.mode, values); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(longDivisionVisual(values.mode, values));
    }

    function clearAll() {
      modeInput.value = 'division';
      dividendInput.value = '';
      divisorInput.value = '';
      m1Input.value = '';
      m2Input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      dividendInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [modeInput, dividendInput, divisorInput, m1Input, m2Input].forEach(bindKeys);

    root.querySelector('#ld-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ld-clear').addEventListener('click', clearAll);
    root.querySelector('#ld-example').addEventListener('click', function () {
      modeInput.value = 'division';
      dividendInput.value = '144';
      divisorInput.value = '12';
      calculateNow();
    });
    root.querySelector('#ld-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ld-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'long-division-lattice-multiplication-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
