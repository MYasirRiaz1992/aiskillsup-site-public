(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  // Value of the chosen preset function at x. The names are plain keys,
  // and the tool works out the value with ordinary Math calls.
  function computeValue(fn, x) {
    if (fn === 'x2') { return x * x; }
    if (fn === 'x3') { return x * x * x; }
    if (fn === 'sin') { return Math.sin(x); }
    if (fn === 'exp') { return Math.exp(x); }
    if (fn === 'inv') {
      if (x === 0) { throw new Error('1 divided by x is not defined at x equals 0.'); }
      return 1 / x;
    }
    if (fn === 'sqrt') {
      if (x < 0) { throw new Error('The square root of x is not defined for negative x.'); }
      return Math.sqrt(x);
    }
    throw new Error('Pick a function from the list first.');
  }

  function functionName(fn) {
    if (fn === 'x2') { return 'x squared'; }
    if (fn === 'x3') { return 'x cubed'; }
    if (fn === 'sin') { return 'sin x'; }
    if (fn === 'exp') { return 'e to the power x'; }
    if (fn === 'inv') { return '1 divided by x'; }
    if (fn === 'sqrt') { return 'square root of x'; }
    return 'the function';
  }

  function checkLimits(fn, a, b) {
    if (typeof a !== 'number' || isNaN(a) || !isFinite(a) ||
        typeof b !== 'number' || isNaN(b) || !isFinite(b)) {
      throw new Error('Enter a number for both limits a and b.');
    }
    if (a >= b) {
      throw new Error('The lower limit a must be smaller than the upper limit b.');
    }
    if (fn === 'inv' && a <= 0 && b >= 0) {
      throw new Error('For 1 divided by x, the limits must not include 0. Use limits that are both positive or both negative.');
    }
    if (fn === 'sqrt' && a < 0) {
      throw new Error('For the square root of x, the lower limit a must not be negative.');
    }
  }

  // Simpson's rule with 1000 even intervals. The interval is split into
  // thin slices, the function is sampled at each slice edge, and the
  // weighted sum gives the area under the curve.
  function definiteIntegral(fn, a, b) {
    checkLimits(fn, a, b);
    var n = 1000;
    var h = (b - a) / n;
    var sum = computeValue(fn, a) + computeValue(fn, b);
    for (var i = 1; i < n; i++) {
      var x = a + i * h;
      var weight = (i % 2 === 0) ? 2 : 4;
      sum = sum + weight * computeValue(fn, x);
    }
    return sum * h / 3;
  }

  function resultText(fn, a, b) {
    var value = definiteIntegral(fn, a, b);
    return 'The integral of ' + functionName(fn) + ' from ' + round4(a) + ' to ' + round4(b) + ' is about ' + round4(value) + '. This is the area under the curve between those limits, found with Simpson\'s rule.';
  }

  function integralVisual(fn, a, b) {
    var value;
    try { value = definiteIntegral(fn, a, b); } catch (e) { return null; }
    var samples = 10;
    var maxAbs = 0;
    var points = [];
    for (var i = 0; i <= samples; i++) {
      var x = a + (b - a) * i / samples;
      var y;
      try { y = computeValue(fn, x); } catch (e) { y = 0; }
      points.push({ x: x, y: y });
      if (Math.abs(y) > maxAbs) { maxAbs = Math.abs(y); }
    }
    var bars = [];
    for (var j = 0; j < points.length; j++) {
      bars.push({
        label: 'x = ' + round4(points[j].x) + ', f(x) = ' + round4(points[j].y),
        value: points[j].y,
        width: maxAbs === 0 ? 0 : Math.abs(points[j].y) / maxAbs * 100
      });
    }
    var text = 'Function values at 11 evenly spaced points from ' + round4(a) + ' to ' + round4(b) + '. The area under the curve is about ' + round4(value) + '.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeValue: computeValue, functionName: functionName, checkLimits: checkLimits, definiteIntegral: definiteIntegral, resultText: resultText, integralVisual: integralVisual };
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
    var root = document.querySelector('[data-tool-shell="definite-integral-area-under-curve"]');
    if (!root) { return; }
    var fnSelect = root.querySelector('#di-function');
    var aInput = root.querySelector('#di-a');
    var bInput = root.querySelector('#di-b');
    var result = root.querySelector('#di-result');
    var error = root.querySelector('#di-error');
    var status = root.querySelector('#di-status');
    var visualEmpty = root.querySelector('#di-visual-empty');
    var visualContent = root.querySelector('#di-visual-content');
    var visualText = root.querySelector('#di-visual-text');
    var visualBars = root.querySelector('#di-visual-bars');
    if (!fnSelect || !aInput || !bInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'di-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'di-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '' || bInput.value.trim() === '') {
        error.textContent = 'Enter both limits a and b first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var fn = fnSelect.value;
      var a = Number(aInput.value);
      var b = Number(bInput.value);
      var text;
      try { text = resultText(fn, a, b); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(integralVisual(fn, a, b));
    }

    function clearAll() {
      fnSelect.value = 'x2';
      aInput.value = '';
      bInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      fnSelect.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(fnSelect);
    bindKeys(aInput);
    bindKeys(bInput);

    root.querySelector('#di-calculate').addEventListener('click', calculateNow);
    root.querySelector('#di-clear').addEventListener('click', clearAll);
    root.querySelector('#di-example').addEventListener('click', function () {
      fnSelect.value = 'x2';
      aInput.value = '0';
      bInput.value = '1';
      calculateNow();
    });
    root.querySelector('#di-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#di-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'definite-integral-area-under-curve-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
