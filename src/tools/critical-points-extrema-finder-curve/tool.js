(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function curveValue(a, b, c, d, x) {
    return a * x * x * x + b * x * x + c * x + d;
  }

  function secondDerivative(a, b, x) {
    return 6 * a * x + 2 * b;
  }

  function classifyPoint(a, b, x) {
    var second = secondDerivative(a, b, x);
    if (second > 0) { return 'local minimum'; }
    if (second < 0) { return 'local maximum'; }
    return 'neither a maximum nor a minimum';
  }

  // Critical points of f(x) = a x^3 + b x^2 + c x + d. The derivative is
  // 3a x^2 + 2b x + c, so the critical points are the roots of that
  // quadratic. Each point is classified with the second derivative.
  function criticalPoints(a, b, c, d) {
    if (typeof a !== 'number' || isNaN(a) || !isFinite(a) || a === 0) {
      throw new Error('Coefficient a must be a number and must not be zero, because the curve must be a cubic.');
    }
    if (typeof b !== 'number' || isNaN(b) || !isFinite(b) ||
        typeof c !== 'number' || isNaN(c) || !isFinite(c) ||
        typeof d !== 'number' || isNaN(d) || !isFinite(d)) {
      throw new Error('Enter a number for each coefficient a, b, c and d.');
    }
    var qa = 3 * a;
    var qb = 2 * b;
    var qc = c;
    var disc = qb * qb - 4 * qa * qc;
    var points = [];
    if (disc < 0) {
      return { points: points, discriminant: disc };
    }
    if (disc === 0) {
      var single = -qb / (2 * qa);
      points.push({ x: single, value: curveValue(a, b, c, d, single), type: classifyPoint(a, b, single) });
      return { points: points, discriminant: disc };
    }
    var root = Math.sqrt(disc);
    var x1 = (-qb - root) / (2 * qa);
    var x2 = (-qb + root) / (2 * qa);
    points.push({ x: x1, value: curveValue(a, b, c, d, x1), type: classifyPoint(a, b, x1) });
    points.push({ x: x2, value: curveValue(a, b, c, d, x2), type: classifyPoint(a, b, x2) });
    return { points: points, discriminant: disc };
  }

  function resultText(a, b, c, d) {
    var out = criticalPoints(a, b, c, d);
    if (out.points.length === 0) {
      return 'The derivative has no real roots, so this cubic has no critical points.';
    }
    var parts = [];
    for (var i = 0; i < out.points.length; i++) {
      var p = out.points[i];
      parts.push('x = ' + round4(p.x) + ' is a ' + p.type + ' with f(x) = ' + round4(p.value));
    }
    var text = 'Critical point' + (out.points.length === 1 ? '' : 's') + ': ' + parts.join('; ') + '.';
    return text;
  }

  function criticalPointsVisual(a, b, c, d) {
    var out;
    try { out = criticalPoints(a, b, c, d); } catch (e) { return null; }
    if (out.points.length === 0) {
      return { bars: [], text: 'No critical points, so there is nothing to plot.' };
    }
    var maxAbs = 0;
    for (var i = 0; i < out.points.length; i++) {
      if (Math.abs(out.points[i].value) > maxAbs) { maxAbs = Math.abs(out.points[i].value); }
    }
    var bars = [];
    for (var j = 0; j < out.points.length; j++) {
      var p = out.points[j];
      bars.push({
        label: 'f(' + round4(p.x) + ') = ' + round4(p.value) + ' (' + p.type + ')',
        value: p.value,
        width: maxAbs === 0 ? 0 : Math.abs(p.value) / maxAbs * 100
      });
    }
    var text = 'Function values at the critical points. The tallest bar is the largest value in size.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { curveValue: curveValue, secondDerivative: secondDerivative, classifyPoint: classifyPoint, criticalPoints: criticalPoints, resultText: resultText, criticalPointsVisual: criticalPointsVisual };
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
    var root = document.querySelector('[data-tool-shell="critical-points-extrema-finder-curve"]');
    if (!root) { return; }
    var aInput = root.querySelector('#cp-a');
    var bInput = root.querySelector('#cp-b');
    var cInput = root.querySelector('#cp-c');
    var dInput = root.querySelector('#cp-d');
    var result = root.querySelector('#cp-result');
    var error = root.querySelector('#cp-error');
    var status = root.querySelector('#cp-status');
    var visualEmpty = root.querySelector('#cp-visual-empty');
    var visualContent = root.querySelector('#cp-visual-content');
    var visualText = root.querySelector('#cp-visual-text');
    var visualBars = root.querySelector('#cp-visual-bars');
    if (!aInput || !bInput || !cInput || !dInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cp-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readNumber(input) {
      if (input.value.trim() === '') { return NaN; }
      return Number(input.value);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '' || bInput.value.trim() === '' || cInput.value.trim() === '' || dInput.value.trim() === '') {
        error.textContent = 'Enter all four coefficients a, b, c and d first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var a = readNumber(aInput);
      var b = readNumber(bInput);
      var c = readNumber(cInput);
      var d = readNumber(dInput);
      var text;
      try { text = resultText(a, b, c, d); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(criticalPointsVisual(a, b, c, d));
    }

    function clearAll() {
      aInput.value = '';
      bInput.value = '';
      cInput.value = '';
      dInput.value = '';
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
    bindKeys(dInput);

    root.querySelector('#cp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cp-clear').addEventListener('click', clearAll);
    root.querySelector('#cp-example').addEventListener('click', function () {
      aInput.value = '1';
      bInput.value = '0';
      cInput.value = '-3';
      dInput.value = '0';
      calculateNow();
    });
    root.querySelector('#cp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'critical-points-extrema-finder-curve-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
