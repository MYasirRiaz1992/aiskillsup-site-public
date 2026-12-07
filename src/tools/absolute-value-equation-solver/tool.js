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

  // Solves the absolute value of a x plus b equals c.
  // kind is none when c is below zero, one when c is zero, two otherwise.
  function solveAbsEquation(a, b, c) {
    checkNumber(a, 'a');
    checkNumber(b, 'b');
    checkNumber(c, 'c');
    if (a === 0) {
      throw new Error('a must not be zero, or there is no x to solve for.');
    }
    if (c < 0) {
      return { kind: 'none', solutions: [] };
    }
    if (c === 0) {
      return { kind: 'one', solutions: [round4(-b / a)] };
    }
    var first = round4((c - b) / a);
    var second = round4((-c - b) / a);
    if (first === second) {
      return { kind: 'one', solutions: [first] };
    }
    var ordered = first < second ? [first, second] : [second, first];
    return { kind: 'two', solutions: ordered };
  }

  function resultText(a, b, c) {
    var solved = solveAbsEquation(a, b, c);
    var left = '|' + a + 'x + ' + b + '| = ' + c;
    if (solved.kind === 'none') {
      return left + ' has no solution, because an absolute value can never be below zero, and c is ' + c + '.';
    }
    if (solved.kind === 'one') {
      return left + ' has one solution: x = ' + solved.solutions[0] + '. The inside of the absolute value must be zero, so ' + a + 'x + ' + b + ' = 0, which gives x = ' + solved.solutions[0] + '.';
    }
    var xPlus = round4((c - b) / a);
    var xMinus = round4((-c - b) / a);
    return left + ' has two solutions: x = ' + solved.solutions[0] + ' or x = ' + solved.solutions[1] + '. The inside can be ' + c + ' or minus ' + c + ', so ' + a + 'x + ' + b + ' = ' + c + ' gives x = ' + xPlus + ', and ' + a + 'x + ' + b + ' = -' + c + ' gives x = ' + xMinus + '.';
  }

  function absVisual(a, b, c) {
    var solved;
    try { solved = solveAbsEquation(a, b, c); } catch (e) { return null; }
    var low = -5;
    var high = 5;
    if (solved.solutions.length > 0) {
      low = Math.floor(Math.min.apply(null, solved.solutions)) - 2;
      high = Math.ceil(Math.max.apply(null, solved.solutions)) + 2;
    }
    var cells = [];
    var i = low;
    while (i <= high) {
      cells.push({ label: String(i), marked: solved.solutions.indexOf(i) !== -1 });
      i = i + 1;
    }
    var text;
    if (solved.kind === 'none') {
      text = 'No solution. No point on the number line works, because an absolute value is never below zero.';
    } else if (solved.kind === 'one') {
      text = 'One solution on the number line: x = ' + solved.solutions[0] + '.';
    } else {
      text = 'Two solutions on the number line: x = ' + solved.solutions[0] + ' and x = ' + solved.solutions[1] + '.';
    }
    return { cells: cells, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveAbsEquation: solveAbsEquation, resultText: resultText, absVisual: absVisual };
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
    var root = document.querySelector('[data-tool-shell="absolute-value-equation-solver"]');
    if (!root) { return; }
    var aInput = root.querySelector('#av-a');
    var bInput = root.querySelector('#av-b');
    var cInput = root.querySelector('#av-c');
    var result = root.querySelector('#av-result');
    var error = root.querySelector('#av-error');
    var status = root.querySelector('#av-status');
    var visualEmpty = root.querySelector('#av-visual-empty');
    var visualContent = root.querySelector('#av-visual-content');
    var visualText = root.querySelector('#av-visual-text');
    var visualCells = root.querySelector('#av-visual-cells');
    if (!aInput || !bInput || !cInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualCells) { return; }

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
        box.setAttribute('class', cell.marked ? 'av-cell av-cell-marked' : 'av-cell');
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
      try { text = resultText(a, b, c); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(absVisual(a, b, c));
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

    root.querySelector('#av-calculate').addEventListener('click', calculateNow);
    root.querySelector('#av-clear').addEventListener('click', clearAll);
    root.querySelector('#av-example').addEventListener('click', function () {
      aInput.value = '1';
      bInput.value = '-3';
      cInput.value = '5';
      calculateNow();
    });
    root.querySelector('#av-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#av-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'absolute-value-equation-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
