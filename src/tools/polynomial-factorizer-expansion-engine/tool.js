(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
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

  function formatSigned(num, withX) {
    var n = round4(num);
    if (n === 0) { return withX ? ' + 0x' : ' + 0'; }
    var sign = n < 0 ? ' - ' : ' + ';
    var abs = Math.abs(n);
    var body = abs === 1 && withX ? 'x' : String(abs) + (withX ? 'x' : '');
    return sign + body;
  }

  function formatQuadratic(b, c) {
    var text = 'x^2';
    text = text + formatSigned(b, true);
    text = text + formatSigned(c, false);
    return text;
  }

  function formatFactor(root) {
    var r = round4(root);
    if (r === 0) { return '(x)'; }
    if (r > 0) { return '(x - ' + r + ')'; }
    return '(x + ' + Math.abs(r) + ')';
  }

  // Factor x^2 + bx + c into (x - r)(x - s) with integer roots r and s.
  function factorQuadratic(b, c) {
    if (Math.floor(b) !== b || Math.floor(c) !== c) {
      throw new Error('Factoring works only when b and c are whole numbers.');
    }
    var roots = null;
    if (c === 0) {
      roots = [0, -b];
    } else {
      var limit = Math.abs(c);
      for (var r = -limit; r <= limit; r++) {
        if (r === 0) { continue; }
        if (c % r !== 0) { continue; }
        var s = c / r;
        if (r + s === -b) {
          roots = [r, s];
          break;
        }
      }
    }
    if (!roots) {
      throw new Error('This quadratic has no integer roots, so it cannot be factored into linear factors with whole numbers. Try different values, or use the quadratic formula tool.');
    }
    return { b: b, c: c, roots: roots, factored: formatFactor(roots[0]) + formatFactor(roots[1]) };
  }

  function factorResultText(b, c) {
    var f = factorQuadratic(b, c);
    return formatQuadratic(b, c) + ' = ' + f.factored + '. The roots are x = ' + round4(f.roots[0]) + ' and x = ' + round4(f.roots[1]) + '.';
  }

  // Expand (x + a)(x + b) into x^2 + (a + b)x + ab.
  function expandFactors(a, b) {
    var sum = round4(a + b);
    var prod = round4(a * b);
    return { a: a, b: b, expanded: formatQuadratic(sum, prod), sum: sum, product: prod };
  }

  function formatLinearFactor(a) {
    var n = round4(a);
    if (n === 0) { return '(x)'; }
    if (n > 0) { return '(x + ' + n + ')'; }
    return '(x - ' + Math.abs(n) + ')';
  }

  function expandResultText(a, b) {
    var e = expandFactors(a, b);
    return formatLinearFactor(a) + formatLinearFactor(b) + ' = ' + e.expanded + '.';
  }

  function polynomialResultText(mode, b, c, a, d) {
    if (mode === 'factor') {
      return factorResultText(readNumber(b, 'b'), readNumber(c, 'c'));
    }
    if (mode === 'expand') {
      return expandResultText(readNumber(a, 'a'), readNumber(d, 'b'));
    }
    throw new Error('Choose a job first.');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { factorQuadratic: factorQuadratic, factorResultText: factorResultText, expandFactors: expandFactors, expandResultText: expandResultText, formatQuadratic: formatQuadratic, polynomialResultText: polynomialResultText };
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
    var root = document.querySelector('[data-tool-shell="polynomial-factorizer-expansion-engine"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#pf-mode');
    var bInput = root.querySelector('#pf-b');
    var cInput = root.querySelector('#pf-c');
    var aInput = root.querySelector('#pf-a');
    var dInput = root.querySelector('#pf-d');
    var result = root.querySelector('#pf-result');
    var error = root.querySelector('#pf-error');
    var status = root.querySelector('#pf-status');
    var visualEmpty = root.querySelector('#pf-visual-empty');
    var visualContent = root.querySelector('#pf-visual-content');
    var visualText = root.querySelector('#pf-visual-text');
    if (!modeInput || !bInput || !cInput || !aInput || !dInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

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
      try {
        text = polynomialResultText(modeInput.value, bInput.value, cInput.value, aInput.value, dInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      if (modeInput.value === 'factor') {
        renderVisual('Factoring splits the quadratic into two linear factors. Each factor gives one root.');
      } else {
        renderVisual('Expanding multiplies the two factors out: multiply each term of the first factor by each term of the second, then add the like terms.');
      }
    }

    function clearAll() {
      modeInput.value = 'factor';
      bInput.value = '';
      cInput.value = '';
      aInput.value = '';
      dInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      bInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [modeInput, bInput, cInput, aInput, dInput].forEach(bindKeys);

    root.querySelector('#pf-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pf-clear').addEventListener('click', clearAll);
    root.querySelector('#pf-example').addEventListener('click', function () {
      modeInput.value = 'factor';
      bInput.value = '-5';
      cInput.value = '6';
      aInput.value = '2';
      dInput.value = '3';
      calculateNow();
    });
    root.querySelector('#pf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'polynomial-factorizer-expansion-engine-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
