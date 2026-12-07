(function () {
  'use strict';

  function formatNumber(value) {
    var rounded = Math.round(value * 1000000) / 1000000;
    return String(rounded);
  }

  function solveQuadratic(a, b, c) {
    if (typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number' || isNaN(a) || isNaN(b) || isNaN(c)) {
      throw new Error('Enter numbers for a, b, and c.');
    }
    if (a === 0) { throw new Error('a cannot be zero. When a is zero the equation is not quadratic.'); }
    var discriminant = b * b - 4 * a * c;
    var roots = [];
    var kind;
    var text;
    if (discriminant > 0) {
      kind = 'two';
      var root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
      var root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
      roots = [root1, root2];
      text = 'Two real roots: x = ' + formatNumber(root1) + ' and x = ' + formatNumber(root2) + '. Discriminant: ' + formatNumber(discriminant) + '.';
    } else if (discriminant === 0) {
      kind = 'one';
      var root = -b / (2 * a);
      roots = [root];
      text = 'One real root: x = ' + formatNumber(root) + '. Discriminant: 0.';
    } else {
      kind = 'none';
      text = 'No real roots. The discriminant is ' + formatNumber(discriminant) + ', which is below zero, so the equation has no real solution.';
    }
    return { discriminant: discriminant, roots: roots, kind: kind, text: text };
  }

  function quadraticVisual(a, b, c) {
    var answer;
    try {
      answer = solveQuadratic(a, b, c);
    } catch (e) {
      return null;
    }
    var clamped = Math.max(0, Math.min(100, answer.discriminant));
    return {
      discriminant: answer.discriminant,
      roots: answer.roots,
      kind: answer.kind,
      barPercent: Math.round(clamped * 10) / 10,
      text: answer.text
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveQuadratic: solveQuadratic, quadraticVisual: quadraticVisual };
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
    var root = document.querySelector('[data-tool-shell="quadratic-equation-solver"]');
    if (!root) { return; }
    var aInput = root.querySelector('#qe-a');
    var bInput = root.querySelector('#qe-b');
    var cInput = root.querySelector('#qe-c');
    var result = root.querySelector('#qe-result');
    var error = root.querySelector('#qe-error');
    var status = root.querySelector('#qe-status');
    var visualEmpty = root.querySelector('#qe-visual-empty');
    var visualContent = root.querySelector('#qe-visual-content');
    var visualRoots = root.querySelector('#qe-visual-roots');
    var visualText = root.querySelector('#qe-visual-text');
    var visualFill = root.querySelector('#qe-visual-fill');
    var visualScore = root.querySelector('#qe-visual-score');
    if (!aInput || !bInput || !cInput || !result || !error || !status || !visualEmpty || !visualContent || !visualRoots || !visualText || !visualFill || !visualScore) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      if (data.kind === 'two') {
        visualRoots.textContent = 'Roots: x = ' + formatNumber(data.roots[0]) + ' and x = ' + formatNumber(data.roots[1]);
      } else if (data.kind === 'one') {
        visualRoots.textContent = 'Root: x = ' + formatNumber(data.roots[0]);
      } else {
        visualRoots.textContent = 'No real roots';
      }
      visualText.textContent = data.text;
      visualFill.style.width = data.barPercent + '%';
      visualScore.textContent = 'Discriminant: ' + formatNumber(data.discriminant);
    }

    function solve() {
      error.textContent = '';
      status.textContent = '';
      var inputs = [aInput, bInput, cInput];
      var i;
      for (i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === '') {
          error.textContent = 'Fill in a, b, and c before you solve.';
          result.textContent = '';
          renderVisual(null);
          return;
        }
      }
      var answer;
      try {
        answer = solveQuadratic(Number(aInput.value), Number(bInput.value), Number(cInput.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = answer.text;
      renderVisual(quadraticVisual(Number(aInput.value), Number(bInput.value), Number(cInput.value)));
    }
    root.querySelector('#qe-solve').addEventListener('click', solve);

    function clearAll() {
      aInput.value = '1';
      bInput.value = '-5';
      cInput.value = '6';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      aInput.focus();
    }
    root.querySelector('#qe-clear').addEventListener('click', clearAll);

    [aInput, bInput, cInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); solve(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#qe-example').addEventListener('click', function () {
      aInput.value = '1';
      bInput.value = '-5';
      cInput.value = '6';
      solve();
    });
    root.querySelector('#qe-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#qe-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'quadratic-equation-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
