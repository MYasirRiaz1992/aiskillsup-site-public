(function () {
  'use strict';

  function round4(n) {
    return Math.round(n * 10000) / 10000;
  }

  function checkNumber(amount, name) {
    if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount)) {
      throw new Error(name + ' must be a number.');
    }
  }

  function flipOp(op) {
    if (op === '>') { return '<'; }
    if (op === '>=') { return '<='; }
    if (op === '<') { return '>'; }
    if (op === '<=') { return '>='; }
    throw new Error('Choose a sign first.');
  }

  // Solves a x plus b, sign, c. The sign flips when a is below zero.
  function solveInequality(a, b, c, op) {
    checkNumber(a, 'a');
    checkNumber(b, 'b');
    checkNumber(c, 'c');
    if (op !== '>' && op !== '>=' && op !== '<' && op !== '<=') {
      throw new Error('Choose a sign first.');
    }
    if (a === 0) {
      throw new Error('a must not be zero, or there is no x to solve for.');
    }
    var bound = round4((c - b) / a);
    var finalOp = a < 0 ? flipOp(op) : op;
    return { bound: bound, op: finalOp, flipped: a < 0 };
  }

  function resultText(a, b, c, op) {
    var solved = solveInequality(a, b, c, op);
    var text = a + 'x + ' + b + ' ' + op + ' ' + c + ' gives x ' + solved.op + ' ' + solved.bound + '.';
    if (solved.flipped) {
      text += ' The sign flipped, because a is ' + a + ', which is below zero, and dividing by a negative number turns the sign around.';
    } else {
      text += ' Move b to the right side and divide by ' + a + ', which is above zero, so the sign stays as it is.';
    }
    return text;
  }

  function testPoint(x, bound, op) {
    if (op === '>') { return x > bound; }
    if (op === '>=') { return x >= bound; }
    if (op === '<') { return x < bound; }
    return x <= bound;
  }

  function inequalityVisual(a, b, c, op) {
    var solved;
    try { solved = solveInequality(a, b, c, op); } catch (e) { return null; }
    var low = Math.floor(solved.bound) - 4;
    var high = Math.ceil(solved.bound) + 4;
    var cells = [];
    var i = low;
    while (i <= high) {
      cells.push({
        label: String(i),
        shaded: testPoint(i, solved.bound, solved.op),
        bound: i === solved.bound
      });
      i = i + 1;
    }
    var endWord = (solved.op === '>' || solved.op === '>=') ? 'above' : 'below';
    var closedWord = (solved.op === '>=' || solved.op === '<=') ? ' The boundary ' + solved.bound + ' is included, so it is shaded too.' : ' The boundary ' + solved.bound + ' is not included, so it is not shaded.';
    return {
      cells: cells,
      text: 'The shaded region is x ' + solved.op + ' ' + solved.bound + ', which is every number ' + endWord + ' ' + solved.bound + '.' + closedWord
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveInequality: solveInequality, resultText: resultText, inequalityVisual: inequalityVisual };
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
    var root = document.querySelector('[data-tool-shell="algebraic-inequality-visualizer"]');
    if (!root) { return; }
    var aInput = root.querySelector('#in-a');
    var bInput = root.querySelector('#in-b');
    var opInput = root.querySelector('#in-op');
    var cInput = root.querySelector('#in-c');
    var result = root.querySelector('#in-result');
    var error = root.querySelector('#in-error');
    var status = root.querySelector('#in-status');
    var visualEmpty = root.querySelector('#in-visual-empty');
    var visualContent = root.querySelector('#in-visual-content');
    var visualText = root.querySelector('#in-visual-text');
    var visualCells = root.querySelector('#in-visual-cells');
    if (!aInput || !bInput || !opInput || !cInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualCells) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualCells.firstChild) { visualCells.removeChild(visualCells.firstChild); }
      data.cells.forEach(function (cell) {
        var box = document.createElement('span');
        var classes = 'in-cell';
        if (cell.shaded) { classes += ' in-cell-shaded'; }
        if (cell.bound) { classes += ' in-cell-bound'; }
        box.setAttribute('class', classes);
        box.textContent = cell.label;
        visualCells.appendChild(box);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '' || bInput.value.trim() === '' || cInput.value.trim() === '') {
        error.textContent = 'Enter a, b and c first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var a = Number(aInput.value);
      var b = Number(bInput.value);
      var c = Number(cInput.value);
      var op = opInput.value;
      if (isNaN(a) || !isFinite(a)) {
        error.textContent = 'a must be a number.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (a === 0) {
        error.textContent = 'a must not be zero, or there is no x to solve for.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(b) || !isFinite(b)) {
        error.textContent = 'b must be a number.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(c) || !isFinite(c)) {
        error.textContent = 'c must be a number.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(a, b, c, op); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(inequalityVisual(a, b, c, op));
    }

    function clearAll() {
      aInput.value = '';
      bInput.value = '';
      cInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      aInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(aInput);
    bindKeys(bInput);
    bindKeys(cInput);

    root.querySelector('#in-calculate').addEventListener('click', calculateNow);
    root.querySelector('#in-clear').addEventListener('click', clearAll);
    root.querySelector('#in-example').addEventListener('click', function () {
      aInput.value = '2';
      bInput.value = '3';
      opInput.value = '>';
      cInput.value = '7';
      calculateNow();
    });
    root.querySelector('#in-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#in-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'algebraic-inequality-visualizer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
