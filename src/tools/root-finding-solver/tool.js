(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function calcValue(fnKey, x) {
    if (fnKey === 'x2-2') { return x * x - 2; }
    if (fnKey === 'x3-x-2') { return x * x * x - x - 2; }
    if (fnKey === 'cos-x') { return Math.cos(x) - x; }
    throw new Error('Choose a function first.');
  }

  function derivativeFn(fnKey, x) {
    if (fnKey === 'x2-2') { return 2 * x; }
    if (fnKey === 'x3-x-2') { return 3 * x * x - 1; }
    if (fnKey === 'cos-x') { return -Math.sin(x) - 1; }
    throw new Error('Choose a function first.');
  }

  function bisection(fnKey, a, b, tol, maxIter) {
    if (!isFinite(a) || !isFinite(b)) { throw new Error('Enter numbers for both ends of the interval.'); }
    if (b <= a) { throw new Error('The interval end b must be greater than the start a.'); }
    if (!isFinite(tol) || tol <= 0) { throw new Error('Enter a tolerance above zero.'); }
    var fa = calcValue(fnKey, a);
    var fb = calcValue(fnKey, b);
    if (fa === 0) { return { root: a, iterations: [{ step: 0, a: a, b: b, mid: a, value: 0 }], converged: true }; }
    if (fb === 0) { return { root: b, iterations: [{ step: 0, a: a, b: b, mid: b, value: 0 }], converged: true }; }
    if (fa * fb > 0) {
      throw new Error('Bisection needs a sign change in the interval: f(a) and f(b) must have opposite signs.');
    }
    var lo = a;
    var hi = b;
    var flo = fa;
    var iterations = [];
    var limit = maxIter || 100;
    var mid = lo;
    var i;
    for (i = 1; i <= limit; i++) {
      mid = (lo + hi) / 2;
      var fm = calcValue(fnKey, mid);
      iterations.push({ step: i, a: round4(lo), b: round4(hi), mid: round4(mid), value: round4(fm) });
      if (Math.abs(fm) < tol || (hi - lo) / 2 < tol) {
        return { root: mid, iterations: iterations, converged: true };
      }
      if (flo * fm < 0) { hi = mid; } else { lo = mid; flo = fm; }
    }
    return { root: mid, iterations: iterations, converged: false };
  }

  function newton(fnKey, guess, tol, maxIter) {
    if (!isFinite(guess)) { throw new Error('Enter a starting guess.'); }
    if (!isFinite(tol) || tol <= 0) { throw new Error('Enter a tolerance above zero.'); }
    var x = guess;
    var iterations = [];
    var limit = maxIter || 100;
    var i;
    for (i = 1; i <= limit; i++) {
      var fx = calcValue(fnKey, x);
      var dx = derivativeFn(fnKey, x);
      if (dx === 0) { throw new Error('Newton method stopped: the derivative is zero at this guess.'); }
      var next = x - fx / dx;
      iterations.push({ step: i, a: round4(x), b: round4(next), mid: round4(next), value: round4(calcValue(fnKey, next)) });
      if (Math.abs(next - x) < tol) {
        return { root: next, iterations: iterations, converged: true };
      }
      x = next;
    }
    return { root: x, iterations: iterations, converged: false };
  }

  function rootFindingText(fnKey, method, a, b, tol) {
    var tolerance = tol;
    if (tolerance === null || tolerance === undefined || String(tolerance).trim() === '') { tolerance = 0.0001; }
    var tolNum = Number(tolerance);
    var out;
    if (method === 'bisection') {
      out = bisection(fnKey, Number(a), Number(b), tolNum, 100);
    } else if (method === 'newton') {
      out = newton(fnKey, Number(a), tolNum, 100);
    } else {
      throw new Error('Choose a method first.');
    }
    var lines = [];
    for (var i = 0; i < out.iterations.length; i++) {
      var row = out.iterations[i];
      lines.push('Step ' + row.step + ': x = ' + row.mid + ', f(x) = ' + row.value);
    }
    var note = out.converged ? 'Root found' : 'Method did not fully converge in 100 steps';
    return note + ': x = ' + round4(out.root) + '. ' + lines.join(' | ');
  }

  function rootFindingVisual(fnKey, method, a, b, tol) {
    var tolerance = tol;
    if (tolerance === null || tolerance === undefined || String(tolerance).trim() === '') { tolerance = 0.0001; }
    var out;
    try {
      if (method === 'bisection') { out = bisection(fnKey, Number(a), Number(b), Number(tolerance), 100); }
      else { out = newton(fnKey, Number(a), Number(tolerance), 100); }
    } catch (e) { return null; }
    var text = 'Root about ' + round4(out.root) + ' after ' + out.iterations.length + ' steps.';
    var width = Math.min(100, Math.abs(out.root) / 2 * 100);
    return { bars: [{ label: text, value: out.root, width: width }], text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcValue: calcValue, derivativeFn: derivativeFn, bisection: bisection, newton: newton, rootFindingText: rootFindingText, rootFindingVisual: rootFindingVisual };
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
    var root = document.querySelector('[data-tool-shell="root-finding-solver"]');
    if (!root) { return; }
    var fnInput = root.querySelector('#rf-function');
    var methodInput = root.querySelector('#rf-method');
    var aInput = root.querySelector('#rf-a');
    var bInput = root.querySelector('#rf-b');
    var tolInput = root.querySelector('#rf-tol');
    var result = root.querySelector('#rf-result');
    var error = root.querySelector('#rf-error');
    var status = root.querySelector('#rf-status');
    var visualEmpty = root.querySelector('#rf-visual-empty');
    var visualContent = root.querySelector('#rf-visual-content');
    var visualText = root.querySelector('#rf-visual-text');
    var visualBars = root.querySelector('#rf-visual-bars');
    if (!fnInput || !methodInput || !aInput || !bInput || !tolInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'rf-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'rf-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        if (aInput.value.trim() === '') { throw new Error('Enter the interval start a or a starting guess.'); }
        if (methodInput.value === 'bisection' && bInput.value.trim() === '') { throw new Error('Enter the interval end b for bisection.'); }
        text = rootFindingText(fnInput.value, methodInput.value, aInput.value, bInput.value, tolInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(rootFindingVisual(fnInput.value, methodInput.value, aInput.value, bInput.value, tolInput.value));
    }

    function clearAll() {
      fnInput.value = 'x2-2';
      methodInput.value = 'bisection';
      aInput.value = '';
      bInput.value = '';
      tolInput.value = '';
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
    [fnInput, methodInput, aInput, bInput, tolInput].forEach(bindKeys);

    root.querySelector('#rf-calculate').addEventListener('click', calculateNow);
    root.querySelector('#rf-clear').addEventListener('click', clearAll);
    root.querySelector('#rf-example').addEventListener('click', function () {
      fnInput.value = 'x2-2';
      methodInput.value = 'bisection';
      aInput.value = '1';
      bInput.value = '2';
      tolInput.value = '0.0001';
      calculateNow();
    });
    root.querySelector('#rf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'root-finding-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
