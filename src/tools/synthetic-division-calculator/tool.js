(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function fmtNum(num) {
    return String(round4(num));
  }

  function readNumber(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  function parseCoefficients(text) {
    if (text === null || text === undefined || String(text).trim() === '') {
      throw new Error('Enter the coefficients, separated by commas, for example 1, -5, 6.');
    }
    var parts = String(text).split(',');
    if (parts.length < 2) {
      throw new Error('Enter at least two coefficients, for example 1, -5, 6.');
    }
    var coeffs = parts.map(function (p, i) {
      return readNumber(p, 'coefficient ' + (i + 1));
    });
    while (coeffs.length > 1 && coeffs[0] === 0) { coeffs.shift(); }
    if (coeffs[0] === 0) {
      throw new Error('The first coefficient must not be zero.');
    }
    return coeffs;
  }

  function formatPoly(coeffs) {
    var deg = coeffs.length - 1;
    var out = '';
    coeffs.forEach(function (c, i) {
      var p = deg - i;
      if (c === 0) { return; }
      var abs = Math.abs(c);
      var term;
      if (p === 0) { term = fmtNum(abs); }
      else if (p === 1) { term = abs === 1 ? 'x' : fmtNum(abs) + 'x'; }
      else { term = abs === 1 ? 'x^' + p : fmtNum(abs) + 'x^' + p; }
      if (out === '') { out = (c < 0 ? '-' : '') + term; }
      else { out += (c < 0 ? ' - ' : ' + ') + term; }
    });
    return out === '' ? '0' : out;
  }

  function divisorText(a) {
    if (a === 0) { return '(x)'; }
    if (a > 0) { return '(x - ' + fmtNum(a) + ')'; }
    return '(x + ' + fmtNum(-a) + ')';
  }

  // Divide the polynomial with the given coefficients by (x - a).
  function syntheticDivide(coeffs, a) {
    var work = coeffs.slice();
    while (work.length > 1 && work[0] === 0) { work.shift(); }
    var steps = [];
    var b = [work[0]];
    steps.push('Bring down the first coefficient, ' + fmtNum(work[0]) + '.');
    for (var i = 1; i < work.length; i++) {
      var product = round4(a * b[i - 1]);
      var sum = round4(work[i] + product);
      if (i < work.length - 1) {
        steps.push('Multiply ' + fmtNum(b[i - 1]) + ' by ' + fmtNum(a) + ' to get ' + fmtNum(product) + ', then add to ' + fmtNum(work[i]) + ' to get ' + fmtNum(sum) + '.');
      } else {
        steps.push('Multiply ' + fmtNum(b[i - 1]) + ' by ' + fmtNum(a) + ' to get ' + fmtNum(product) + ', then add to ' + fmtNum(work[i]) + ' to get the remainder ' + fmtNum(sum) + '.');
      }
      b.push(sum);
    }
    var remainder = b[b.length - 1];
    var quotient = b.slice(0, -1);
    return { quotient: quotient, remainder: remainder, steps: steps };
  }

  function syntheticResultText(coeffText, aValue) {
    var coeffs = parseCoefficients(coeffText);
    var a = readNumber(aValue, 'a');
    var s = syntheticDivide(coeffs, a);
    var text = 'Dividing ' + formatPoly(coeffs) + ' by ' + divisorText(a) + ' gives the quotient ' + formatPoly(s.quotient) + ' with remainder ' + fmtNum(s.remainder) + '. ';
    text += 'Steps: ';
    s.steps.forEach(function (step, i) {
      text += (i + 1) + '. ' + step + ' ';
    });
    if (s.remainder === 0) {
      text += 'The remainder is 0, so ' + divisorText(a) + ' is a factor of the polynomial.';
    } else {
      text += 'The remainder is not 0, so ' + divisorText(a) + ' is not a factor of the polynomial.';
    }
    return text.trim();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { syntheticDivide: syntheticDivide, formatPoly: formatPoly, divisorText: divisorText, parseCoefficients: parseCoefficients, syntheticResultText: syntheticResultText };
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
    var root = document.querySelector('[data-tool-shell="synthetic-division-calculator"]');
    if (!root) { return; }
    var coeffsInput = root.querySelector('#sd-coeffs');
    var rootInput = root.querySelector('#sd-root');
    var result = root.querySelector('#sd-result');
    var error = root.querySelector('#sd-error');
    var status = root.querySelector('#sd-status');
    var visualEmpty = root.querySelector('#sd-visual-empty');
    var visualContent = root.querySelector('#sd-visual-content');
    var visualText = root.querySelector('#sd-visual-text');
    if (!coeffsInput || !rootInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var coeffs;
      var a;
      var solved;
      try {
        text = syntheticResultText(coeffsInput.value, rootInput.value);
        coeffs = parseCoefficients(coeffsInput.value);
        a = Number(rootInput.value);
        solved = syntheticDivide(coeffs, a);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      var table = fmtNum(a) + ' | ' + coeffs.join('  ') + '\n';
      table += '      ' + solved.quotient.map(function (q) {
        return fmtNum(round4(a * q));
      }).join('  ') + '\n';
      table += '  | ' + solved.quotient.join('  ') + '  | ' + fmtNum(solved.remainder);
      renderVisual('Synthetic division table:\n' + table + '\nThe numbers under the line are the quotient coefficients, and the last number is the remainder.');
    }

    function clearAll() {
      coeffsInput.value = '';
      rootInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      coeffsInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [coeffsInput, rootInput].forEach(bindKeys);

    root.querySelector('#sd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sd-clear').addEventListener('click', clearAll);
    root.querySelector('#sd-example').addEventListener('click', function () {
      coeffsInput.value = '1, -5, 6';
      rootInput.value = '2';
      calculateNow();
    });
    root.querySelector('#sd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'synthetic-division-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
