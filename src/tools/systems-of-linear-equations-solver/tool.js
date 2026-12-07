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

  function formatTerm(coeff, letter) {
    if (coeff === 0) { return ''; }
    var abs = Math.abs(coeff);
    var body = abs === 1 ? letter : fmtNum(abs) + letter;
    return (coeff < 0 ? '-' : '') + body;
  }

  function formatEquation(a, b, c) {
    var left = '';
    var t1 = formatTerm(a, 'x');
    var t2 = formatTerm(b, 'y');
    if (t1 !== '') { left += t1; }
    if (t2 !== '') {
      if (left === '') { left += t2; }
      else { left += (b < 0 ? ' - ' : ' + ') + t2.replace(/^-/, ''); }
    }
    if (left === '') { left = '0'; }
    return left + ' = ' + fmtNum(c);
  }

  // Solve a1 x + b1 y = c1 and a2 x + b2 y = c2.
  function solveSystem(a1, b1, c1, a2, b2, c2) {
    if (a1 === 0 && b1 === 0) {
      throw new Error('The first equation needs an x term or a y term.');
    }
    if (a2 === 0 && b2 === 0) {
      throw new Error('The second equation needs an x term or a y term.');
    }
    var det = round4(a1 * b2 - a2 * b1);
    var steps = [];
    if (det !== 0) {
      var x = round4((c1 * b2 - c2 * b1) / det);
      var y = round4((a1 * c2 - a2 * c1) / det);
      steps.push('The determinant is ' + fmtNum(a1) + ' times ' + fmtNum(b2) + ' minus ' + fmtNum(a2) + ' times ' + fmtNum(b1) + ', which is ' + fmtNum(det) + '. Since it is not zero, the system has one solution.');
      steps.push('Multiply the first equation by ' + fmtNum(b2) + ' and the second by ' + fmtNum(b1) + ', then subtract to remove y. This gives x = ' + fmtNum(x) + '.');
      steps.push('Put x = ' + fmtNum(x) + ' back into the first equation to get y = ' + fmtNum(y) + '.');
      steps.push('Check: ' + fmtNum(a1) + ' times ' + fmtNum(x) + ' plus ' + fmtNum(b1) + ' times ' + fmtNum(y) + ' is ' + fmtNum(round4(a1 * x + b1 * y)) + ', which matches ' + fmtNum(c1) + '.');
      return { type: 'unique', x: x, y: y, steps: steps };
    }
    var cross1 = round4(a1 * c2 - a2 * c1);
    var cross2 = round4(b1 * c2 - b2 * c1);
    if (cross1 === 0 && cross2 === 0) {
      steps.push('The determinant is 0, and the two equations describe the same line, so every point on that line is a solution.');
      return { type: 'infinite', x: null, y: null, steps: steps };
    }
    steps.push('The determinant is 0, so the two lines are parallel and never meet. There is no solution.');
    return { type: 'none', x: null, y: null, steps: steps };
  }

  function systemResultText(a1v, b1v, c1v, a2v, b2v, c2v) {
    var a1 = readNumber(a1v, 'a1');
    var b1 = readNumber(b1v, 'b1');
    var c1 = readNumber(c1v, 'c1');
    var a2 = readNumber(a2v, 'a2');
    var b2 = readNumber(b2v, 'b2');
    var c2 = readNumber(c2v, 'c2');
    var s = solveSystem(a1, b1, c1, a2, b2, c2);
    var text = 'System: ' + formatEquation(a1, b1, c1) + ' and ' + formatEquation(a2, b2, c2) + '. ';
    if (s.type === 'unique') {
      text += 'The solution is x = ' + fmtNum(s.x) + ' and y = ' + fmtNum(s.y) + '. ';
    } else if (s.type === 'infinite') {
      text += 'There are infinitely many solutions. The two equations describe the same line. ';
    } else {
      text += 'There is no solution. The two lines are parallel. ';
    }
    text += 'Steps: ';
    s.steps.forEach(function (step, i) {
      text += (i + 1) + '. ' + step + ' ';
    });
    return text.trim();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solveSystem: solveSystem, formatEquation: formatEquation, systemResultText: systemResultText };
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
    var root = document.querySelector('[data-tool-shell="systems-of-linear-equations-solver"]');
    if (!root) { return; }
    var a1Input = root.querySelector('#sys-a1');
    var b1Input = root.querySelector('#sys-b1');
    var c1Input = root.querySelector('#sys-c1');
    var a2Input = root.querySelector('#sys-a2');
    var b2Input = root.querySelector('#sys-b2');
    var c2Input = root.querySelector('#sys-c2');
    var result = root.querySelector('#sys-result');
    var error = root.querySelector('#sys-error');
    var status = root.querySelector('#sys-status');
    var visualEmpty = root.querySelector('#sys-visual-empty');
    var visualContent = root.querySelector('#sys-visual-content');
    var visualText = root.querySelector('#sys-visual-text');
    if (!a1Input || !b1Input || !c1Input || !a2Input || !b2Input || !c2Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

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
      var solved;
      var a1;
      var b1;
      var c1;
      var a2;
      var b2;
      var c2;
      try {
        a1 = readNumber(a1Input.value, 'a1');
        b1 = readNumber(b1Input.value, 'b1');
        c1 = readNumber(c1Input.value, 'c1');
        a2 = readNumber(a2Input.value, 'a2');
        b2 = readNumber(b2Input.value, 'b2');
        c2 = readNumber(c2Input.value, 'c2');
        solved = solveSystem(a1, b1, c1, a2, b2, c2);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = systemResultText(a1Input.value, b1Input.value, c1Input.value, a2Input.value, b2Input.value, c2Input.value);
      if (solved.type === 'unique') {
        renderVisual('The two lines cross at the point (' + fmtNum(solved.x) + ', ' + fmtNum(solved.y) + '). That point is the only pair of values that satisfies both equations at once.');
      } else if (solved.type === 'infinite') {
        renderVisual('The two equations describe the same line, so every point on that line is a solution. The lines lie exactly on top of each other.');
      } else {
        renderVisual('The two lines are parallel, so they never meet. No pair of values can satisfy both equations at once.');
      }
    }

    function clearAll() {
      [a1Input, b1Input, c1Input, a2Input, b2Input, c2Input].forEach(function (el) { el.value = ''; });
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      a1Input.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [a1Input, b1Input, c1Input, a2Input, b2Input, c2Input].forEach(bindKeys);

    root.querySelector('#sys-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sys-clear').addEventListener('click', clearAll);
    root.querySelector('#sys-example').addEventListener('click', function () {
      a1Input.value = '1';
      b1Input.value = '1';
      c1Input.value = '5';
      a2Input.value = '1';
      b2Input.value = '-1';
      c2Input.value = '1';
      calculateNow();
    });
    root.querySelector('#sys-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sys-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'systems-of-linear-equations-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
