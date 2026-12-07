(function () {
  'use strict';

  var STEPS = 1000;

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function fnValue(fn, x) {
    if (fn === 'x') { return x; }
    if (fn === 'x2') { return x * x; }
    if (fn === 'sqrt') { return Math.sqrt(x); }
    if (fn === 'sin') { return Math.sin(x); }
    throw new Error('Choose a function first.');
  }

  function fnSlope(fn, x) {
    if (fn === 'x') { return 1; }
    if (fn === 'x2') { return 2 * x; }
    if (fn === 'sqrt') {
      if (x <= 0) { return 1 / (2 * Math.sqrt(1e-12)); }
      return 1 / (2 * Math.sqrt(x));
    }
    if (fn === 'sin') { return Math.cos(x); }
    throw new Error('Choose a function first.');
  }

  function fnLabel(fn) {
    if (fn === 'x') { return 'y = x'; }
    if (fn === 'x2') { return 'y = x squared'; }
    if (fn === 'sqrt') { return 'y = square root of x'; }
    return 'y = sin x';
  }

  // Simpson's rule with an even number of steps.
  function simpson(f, a, b, n) {
    var h = (b - a) / n;
    var total = f(a) + f(b);
    for (var i = 1; i < n; i++) {
      var x = a + i * h;
      total = total + (i % 2 === 0 ? 2 : 4) * f(x);
    }
    return total * h / 3;
  }

  // Plain midpoint sum is not needed: the square root curve is handled by
  // a change of variable instead, which keeps every integrand smooth.
  function validateRange(fn, a, b) {
    if (typeof a !== 'number' || isNaN(a) || !isFinite(a)) {
      throw new Error('The start of the interval must be a number.');
    }
    if (typeof b !== 'number' || isNaN(b) || !isFinite(b)) {
      throw new Error('The end of the interval must be a number.');
    }
    if (b <= a) {
      throw new Error('The end of the interval must be larger than the start.');
    }
    if (fn === 'sqrt' && a < 0) {
      throw new Error('The square root of x needs the interval to start at 0 or above.');
    }
    if (fn !== 'x' && fn !== 'x2' && fn !== 'sqrt' && fn !== 'sin') {
      throw new Error('Choose a function first.');
    }
  }

  function arcLength(fn, a, b) {
    validateRange(fn, a, b);
    if (fn === 'sqrt') {
      // The slope of the square root curve is not finite at x = 0, so the
      // plain integrand is steep there. With u as the square root of x, the
      // arc length becomes the integral of the square root of 4u squared
      // plus 1, from the square root of a to the square root of b, which
      // is smooth and Simpson's rule handles it well.
      return simpson(function (u) { return Math.sqrt(4 * u * u + 1); }, Math.sqrt(a), Math.sqrt(b), STEPS);
    }
    function integrand(x) {
      var slope = fnSlope(fn, x);
      return Math.sqrt(1 + slope * slope);
    }
    return simpson(integrand, a, b, STEPS);
  }

  function surfaceArea(fn, a, b) {
    validateRange(fn, a, b);
    if (fn === 'sqrt') {
      // The height times the slope factor simplifies to the square root of
      // x plus one quarter, which is smooth at x = 0.
      return simpson(function (x) { return 2 * Math.PI * Math.sqrt(x + 0.25); }, a, b, STEPS);
    }
    function integrand(x) {
      var slope = fnSlope(fn, x);
      return 2 * Math.PI * Math.abs(fnValue(fn, x)) * Math.sqrt(1 + slope * slope);
    }
    return simpson(integrand, a, b, STEPS);
  }

  function computeArc(fn, a, b) {
    return { arc: arcLength(fn, a, b), area: surfaceArea(fn, a, b) };
  }

  function resultText(fn, a, b) {
    var out = computeArc(fn, a, b);
    return 'For ' + fnLabel(fn) + ' from ' + a + ' to ' + b + ', the arc length is ' + round4(out.arc) + ' and the surface area of revolution about the x axis is ' + round4(out.area) + '.';
  }

  function arcVisual(fn, a, b) {
    var out;
    try { out = computeArc(fn, a, b); } catch (e) { return null; }
    var maxAmount = Math.max(out.arc, out.area);
    var bars = [
      { label: 'Arc length: ' + round4(out.arc), value: out.arc, width: maxAmount === 0 ? 0 : out.arc / maxAmount * 100 },
      { label: 'Surface area of revolution: ' + round4(out.area), value: out.area, width: maxAmount === 0 ? 0 : out.area / maxAmount * 100 }
    ];
    return {
      bars: bars,
      text: 'For ' + fnLabel(fn) + ' from ' + a + ' to ' + b + ', arc length ' + round4(out.arc) + ' and surface area ' + round4(out.area) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { fnValue: fnValue, fnSlope: fnSlope, arcLength: arcLength, surfaceArea: surfaceArea, computeArc: computeArc, resultText: resultText, arcVisual: arcVisual };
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
    var root = document.querySelector('[data-tool-shell="arc-length-surface-area-of-revolution"]');
    if (!root) { return; }
    var fnInput = root.querySelector('#al-function');
    var startInput = root.querySelector('#al-start');
    var endInput = root.querySelector('#al-end');
    var result = root.querySelector('#al-result');
    var error = root.querySelector('#al-error');
    var status = root.querySelector('#al-status');
    var visualEmpty = root.querySelector('#al-visual-empty');
    var visualContent = root.querySelector('#al-visual-content');
    var visualText = root.querySelector('#al-visual-text');
    var visualBars = root.querySelector('#al-visual-bars');
    if (!fnInput || !startInput || !endInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'al-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'al-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (startInput.value.trim() === '' || endInput.value.trim() === '') {
        error.textContent = 'Enter the start and the end of the interval first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var fn = fnInput.value;
      var a = Number(startInput.value);
      var b = Number(endInput.value);
      var text;
      try { text = resultText(fn, a, b); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(arcVisual(fn, a, b));
    }

    function clearAll() {
      startInput.value = '';
      endInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      startInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(startInput);
    bindKeys(endInput);
    fnInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#al-calculate').addEventListener('click', calculateNow);
    root.querySelector('#al-clear').addEventListener('click', clearAll);
    root.querySelector('#al-example').addEventListener('click', function () {
      fnInput.value = 'x';
      startInput.value = '0';
      endInput.value = '1';
      calculateNow();
    });
    root.querySelector('#al-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#al-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'arc-length-surface-area-of-revolution-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
