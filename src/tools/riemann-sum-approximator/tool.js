(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function calcValue(fnKey, x) {
    if (fnKey === 'x2') { return x * x; }
    if (fnKey === 'x3') { return x * x * x; }
    if (fnKey === 'sin') { return Math.sin(x); }
    if (fnKey === 'inv') {
      if (x === 0) { throw new Error('1 over x is not defined at x = 0. Choose a lower limit above zero.'); }
      return 1 / x;
    }
    throw new Error('Choose a function first.');
  }

  function exactIntegral(fnKey, a, b) {
    if (fnKey === 'x2') { return (b * b * b - a * a * a) / 3; }
    if (fnKey === 'x3') { return (b * b * b * b - a * a * a * a) / 4; }
    if (fnKey === 'sin') { return -Math.cos(b) + Math.cos(a); }
    if (fnKey === 'inv') {
      if (a <= 0 || b <= 0) { throw new Error('The exact integral of 1 over x needs limits above zero.'); }
      return Math.log(b / a);
    }
    throw new Error('Choose a function first.');
  }

  function riemannSum(fnKey, a, b, n, method) {
    if (!isFinite(a) || !isFinite(b)) { throw new Error('Enter numbers for both limits.'); }
    if (b <= a) { throw new Error('The upper limit b must be greater than the lower limit a.'); }
    if (!isFinite(n) || n < 1 || Math.floor(n) !== n) { throw new Error('Enter a whole number of rectangles n, at least 1.'); }
    if (n > 1000) { throw new Error('Use at most 1000 rectangles.'); }
    var dx = (b - a) / n;
    var sum = 0;
    var i;
    var x;
    if (method === 'left') {
      for (i = 0; i < n; i++) { sum = sum + calcValue(fnKey, a + i * dx); }
    } else if (method === 'right') {
      for (i = 1; i <= n; i++) { sum = sum + calcValue(fnKey, a + i * dx); }
    } else if (method === 'midpoint') {
      for (i = 0; i < n; i++) { sum = sum + calcValue(fnKey, a + (i + 0.5) * dx); }
    } else if (method === 'trapezoidal') {
      sum = (calcValue(fnKey, a) + calcValue(fnKey, b)) / 2;
      for (i = 1; i < n; i++) { sum = sum + calcValue(fnKey, a + i * dx); }
    } else {
      throw new Error('Choose a method first.');
    }
    return sum * dx;
  }

  function riemannText(fnKey, a, b, n, method) {
    var value = riemannSum(fnKey, a, b, n, method);
    var exact = exactIntegral(fnKey, Number(a), Number(b));
    var methodName = method;
    if (method === 'left') { methodName = 'Left sum'; }
    if (method === 'right') { methodName = 'Right sum'; }
    if (method === 'midpoint') { methodName = 'Midpoint sum'; }
    if (method === 'trapezoidal') { methodName = 'Trapezoidal sum'; }
    return methodName + ' = ' + round4(value) + '. Exact integral = ' + round4(exact) + '. Error = ' + round4(value - exact) + '.';
  }

  function riemannVisual(fnKey, a, b, n, method) {
    var value;
    var exact;
    try {
      value = riemannSum(fnKey, a, b, n, method);
      exact = exactIntegral(fnKey, Number(a), Number(b));
    } catch (e) { return null; }
    var maxAbs = Math.max(Math.abs(value), Math.abs(exact), 0.0001);
    return {
      bars: [
        { label: 'Approximation: ' + round4(value), value: value, width: Math.abs(value) / maxAbs * 100 },
        { label: 'Exact integral: ' + round4(exact), value: exact, width: Math.abs(exact) / maxAbs * 100 }
      ],
      text: 'Approximation ' + round4(value) + ' against exact ' + round4(exact) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcValue: calcValue, exactIntegral: exactIntegral, riemannSum: riemannSum, riemannText: riemannText, riemannVisual: riemannVisual };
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
    var root = document.querySelector('[data-tool-shell="riemann-sum-approximator"]');
    if (!root) { return; }
    var fnInput = root.querySelector('#rs-function');
    var methodInput = root.querySelector('#rs-method');
    var aInput = root.querySelector('#rs-a');
    var bInput = root.querySelector('#rs-b');
    var nInput = root.querySelector('#rs-n');
    var result = root.querySelector('#rs-result');
    var error = root.querySelector('#rs-error');
    var status = root.querySelector('#rs-status');
    var visualEmpty = root.querySelector('#rs-visual-empty');
    var visualContent = root.querySelector('#rs-visual-content');
    var visualText = root.querySelector('#rs-visual-text');
    var visualBars = root.querySelector('#rs-visual-bars');
    if (!fnInput || !methodInput || !aInput || !bInput || !nInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'rs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'rs-visual-fill');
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
        if (aInput.value.trim() === '' || bInput.value.trim() === '' || nInput.value.trim() === '') {
          throw new Error('Enter the limits a and b and the number of rectangles n.');
        }
        text = riemannText(fnInput.value, Number(aInput.value), Number(bInput.value), Number(nInput.value), methodInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(riemannVisual(fnInput.value, Number(aInput.value), Number(bInput.value), Number(nInput.value), methodInput.value));
    }

    function clearAll() {
      fnInput.value = 'x2';
      methodInput.value = 'left';
      aInput.value = '';
      bInput.value = '';
      nInput.value = '';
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
    [fnInput, methodInput, aInput, bInput, nInput].forEach(bindKeys);

    root.querySelector('#rs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#rs-clear').addEventListener('click', clearAll);
    root.querySelector('#rs-example').addEventListener('click', function () {
      fnInput.value = 'x2';
      methodInput.value = 'left';
      aInput.value = '0';
      bInput.value = '1';
      nInput.value = '4';
      calculateNow();
    });
    root.querySelector('#rs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'riemann-sum-approximator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
