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

  function formatComplex(real, imag) {
    var r = round4(real);
    var im = round4(Math.abs(imag));
    var body = im === 1 ? 'i' : im + 'i';
    if (r === 0) {
      return (imag < 0 ? '-' : '') + body;
    }
    return r + (imag < 0 ? ' - ' : ' + ') + body;
  }

  // Solve ax^2 + bx + c = 0. Returns roots, discriminant, vertex and axis.
  function quadraticSolve(a, b, c) {
    if (a === 0) {
      throw new Error('a must not be zero. A quadratic equation needs an x^2 term.');
    }
    var disc = round4(b * b - 4 * a * c);
    var axis = round4(-b / (2 * a));
    var vertexY = round4(c - (b * b) / (4 * a));
    var roots;
    var kind;
    if (disc > 0) {
      var rootPart = Math.sqrt(disc);
      var r1 = round4((-b + rootPart) / (2 * a));
      var r2 = round4((-b - rootPart) / (2 * a));
      roots = [r1, r2];
      kind = 'two real roots';
    } else if (disc === 0) {
      roots = [axis];
      kind = 'one repeated real root';
    } else {
      var real = round4(-b / (2 * a));
      var imag = round4(Math.sqrt(-disc) / (2 * a));
      roots = [formatComplex(real, imag), formatComplex(real, -imag)];
      kind = 'two complex roots';
    }
    return { a: a, b: b, c: c, discriminant: disc, roots: roots, kind: kind, vertex: { x: axis, y: vertexY }, axis: axis };
  }

  function quadraticResultText(aValue, bValue, cValue) {
    var a = readNumber(aValue, 'a');
    var b = readNumber(bValue, 'b');
    var c = readNumber(cValue, 'c');
    var s = quadraticSolve(a, b, c);
    var text = 'Discriminant = ' + s.discriminant + '. ';
    if (s.kind === 'two real roots') {
      text = text + 'The equation has two real roots: x = ' + s.roots[0] + ' and x = ' + s.roots[1] + '. ';
    } else if (s.kind === 'one repeated real root') {
      text = text + 'The equation has one repeated real root: x = ' + s.roots[0] + '. ';
    } else {
      text = text + 'The equation has two complex roots: x = ' + s.roots[0] + ' and x = ' + s.roots[1] + '. The roots are not real numbers. ';
    }
    text = text + 'Vertex: (' + s.vertex.x + ', ' + s.vertex.y + '). Axis of symmetry: x = ' + s.axis + '.';
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { quadraticSolve: quadraticSolve, quadraticResultText: quadraticResultText, formatComplex: formatComplex };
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
    var root = document.querySelector('[data-tool-shell="quadratic-formula-root-engine"]');
    if (!root) { return; }
    var aInput = root.querySelector('#qf-a');
    var bInput = root.querySelector('#qf-b');
    var cInput = root.querySelector('#qf-c');
    var result = root.querySelector('#qf-result');
    var error = root.querySelector('#qf-error');
    var status = root.querySelector('#qf-status');
    var visualEmpty = root.querySelector('#qf-visual-empty');
    var visualContent = root.querySelector('#qf-visual-content');
    var visualText = root.querySelector('#qf-visual-text');
    if (!aInput || !bInput || !cInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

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
      var solved;
      try {
        text = quadraticResultText(aInput.value, bInput.value, cInput.value);
        solved = quadraticSolve(Number(aInput.value), Number(bInput.value), Number(cInput.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      if (solved.kind === 'two real roots') {
        renderVisual('The parabola crosses the x axis twice, at x = ' + solved.roots[0] + ' and x = ' + solved.roots[1] + '. The vertex sits at (' + solved.vertex.x + ', ' + solved.vertex.y + ').');
      } else if (solved.kind === 'one repeated real root') {
        renderVisual('The parabola just touches the x axis at x = ' + solved.roots[0] + ', which is also the vertex x value.');
      } else {
        renderVisual('The parabola never crosses the x axis, so the roots are complex. The vertex sits at (' + solved.vertex.x + ', ' + solved.vertex.y + ').');
      }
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
    [aInput, bInput, cInput].forEach(bindKeys);

    root.querySelector('#qf-calculate').addEventListener('click', calculateNow);
    root.querySelector('#qf-clear').addEventListener('click', clearAll);
    root.querySelector('#qf-example').addEventListener('click', function () {
      aInput.value = '1';
      bInput.value = '-5';
      cInput.value = '6';
      calculateNow();
    });
    root.querySelector('#qf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#qf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'quadratic-formula-root-engine-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
