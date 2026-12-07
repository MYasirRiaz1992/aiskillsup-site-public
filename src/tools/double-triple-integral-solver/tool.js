(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  // Value of the chosen preset integrand at a point. The preset keys are
  // plain names, and the tool works out the value with ordinary arithmetic.
  function computeIntegrand(preset, x, y, z) {
    if (preset === '1') { return 1; }
    if (preset === 'x') { return x; }
    if (preset === 'y') { return y; }
    if (preset === 'xy') { return x * y; }
    if (preset === 'x2y2') { return x * x + y * y; }
    if (preset === 'xyz') { return x * y * z; }
    throw new Error('Pick an integrand from the list first.');
  }

  function presetName(preset) {
    if (preset === '1') { return '1'; }
    if (preset === 'x') { return 'x'; }
    if (preset === 'y') { return 'y'; }
    if (preset === 'xy') { return 'x times y'; }
    if (preset === 'x2y2') { return 'x squared plus y squared'; }
    if (preset === 'xyz') { return 'x times y times z'; }
    return 'the integrand';
  }

  function checkLimits(type, preset, a, b, c, d, e, f) {
    var limits = [a, b, c, d];
    if (type === 'triple') { limits.push(e, f); }
    for (var i = 0; i < limits.length; i++) {
      if (typeof limits[i] !== 'number' || isNaN(limits[i]) || !isFinite(limits[i])) {
        throw new Error('Enter a number for every limit you need.');
      }
    }
    if (a >= b) { throw new Error('The lower limit a for x must be smaller than the upper limit b.'); }
    if (c >= d) { throw new Error('The lower limit c for y must be smaller than the upper limit d.'); }
    if (type === 'triple' && e >= f) { throw new Error('The lower limit e for z must be smaller than the upper limit f.'); }
    if (type === 'double' && (preset === 'xyz')) {
      throw new Error('The integrand x times y times z is only for a triple integral. Pick a double integral integrand instead.');
    }
    if (type === 'triple' && (preset === 'y' || preset === 'xy' || preset === 'x2y2')) {
      throw new Error('That integrand is only for a double integral. For a triple integral pick 1, x, or x times y times z.');
    }
    if (type !== 'double' && type !== 'triple') {
      throw new Error('Pick double or triple integral first.');
    }
  }

  // Double integral over the rectangle [a, b] times [c, d] by the midpoint
  // rule on a 50 by 50 grid. The answer is a numeric approximation.
  function doubleIntegral(preset, a, b, c, d) {
    checkLimits('double', preset, a, b, c, d, 0, 1);
    var nx = 50;
    var ny = 50;
    var hx = (b - a) / nx;
    var hy = (d - c) / ny;
    var sum = 0;
    for (var i = 0; i < nx; i++) {
      var x = a + (i + 0.5) * hx;
      for (var j = 0; j < ny; j++) {
        var y = c + (j + 0.5) * hy;
        sum = sum + computeIntegrand(preset, x, y, 0);
      }
    }
    return sum * hx * hy;
  }

  // Triple integral over the box [a, b] times [c, d] times [e, f] by the
  // midpoint rule on a 20 by 20 by 20 grid. The answer is a numeric
  // approximation.
  function tripleIntegral(preset, a, b, c, d, e, f) {
    checkLimits('triple', preset, a, b, c, d, e, f);
    var nx = 20;
    var ny = 20;
    var nz = 20;
    var hx = (b - a) / nx;
    var hy = (d - c) / ny;
    var hz = (f - e) / nz;
    var sum = 0;
    for (var i = 0; i < nx; i++) {
      var x = a + (i + 0.5) * hx;
      for (var j = 0; j < ny; j++) {
        var y = c + (j + 0.5) * hy;
        for (var k = 0; k < nz; k++) {
          var z = e + (k + 0.5) * hz;
          sum = sum + computeIntegrand(preset, x, y, z);
        }
      }
    }
    return sum * hx * hy * hz;
  }

  function resultText(type, preset, a, b, c, d, e, f) {
    if (type === 'double') {
      var dValue = doubleIntegral(preset, a, b, c, d);
      return 'The double integral of ' + presetName(preset) + ' over the rectangle from x = ' + round4(a) + ' to ' + round4(b) + ' and y = ' + round4(c) + ' to ' + round4(d) + ' is about ' + round4(dValue) + '. This is a numeric approximation from the midpoint rule.';
    }
    if (type === 'triple') {
      var tValue = tripleIntegral(preset, a, b, c, d, e, f);
      return 'The triple integral of ' + presetName(preset) + ' over the box from x = ' + round4(a) + ' to ' + round4(b) + ', y = ' + round4(c) + ' to ' + round4(d) + ' and z = ' + round4(e) + ' to ' + round4(f) + ' is about ' + round4(tValue) + '. This is a numeric approximation from the midpoint rule.';
    }
    throw new Error('Pick double or triple integral first.');
  }

  function integralVisual(type, preset, a, b, c, d, e, f) {
    var value;
    try {
      if (type === 'double') { value = doubleIntegral(preset, a, b, c, d); }
      else if (type === 'triple') { value = tripleIntegral(preset, a, b, c, d, e, f); }
      else { return null; }
    } catch (err) { return null; }
    var samples = 5;
    var maxAbs = 0;
    var points = [];
    for (var i = 0; i < samples; i++) {
      var x = a + (b - a) * (i + 0.5) / samples;
      var y = c + (d - c) * (i + 0.5) / samples;
      var z = (type === 'triple') ? e + (f - e) * (i + 0.5) / samples : 0;
      var v = computeIntegrand(preset, x, y, z);
      points.push({ x: x, y: y, v: v });
      if (Math.abs(v) > maxAbs) { maxAbs = Math.abs(v); }
    }
    var bars = [];
    for (var j = 0; j < points.length; j++) {
      bars.push({
        label: 'Integrand at x = ' + round4(points[j].x) + ', y = ' + round4(points[j].y) + ': ' + round4(points[j].v),
        value: points[j].v,
        width: maxAbs === 0 ? 0 : Math.abs(points[j].v) / maxAbs * 100
      });
    }
    var text = 'Sample values of the integrand across the region. The integral is about ' + round4(value) + ', found by the midpoint rule.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeIntegrand: computeIntegrand, presetName: presetName, checkLimits: checkLimits, doubleIntegral: doubleIntegral, tripleIntegral: tripleIntegral, resultText: resultText, integralVisual: integralVisual };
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
    var root = document.querySelector('[data-tool-shell="double-triple-integral-solver"]');
    if (!root) { return; }
    var typeSelect = root.querySelector('#dt-type');
    var presetSelect = root.querySelector('#dt-preset');
    var aInput = root.querySelector('#dt-a');
    var bInput = root.querySelector('#dt-b');
    var cInput = root.querySelector('#dt-c');
    var dInput = root.querySelector('#dt-d');
    var eInput = root.querySelector('#dt-e');
    var fInput = root.querySelector('#dt-f');
    var result = root.querySelector('#dt-result');
    var error = root.querySelector('#dt-error');
    var status = root.querySelector('#dt-status');
    var visualEmpty = root.querySelector('#dt-visual-empty');
    var visualContent = root.querySelector('#dt-visual-content');
    var visualText = root.querySelector('#dt-visual-text');
    var visualBars = root.querySelector('#dt-visual-bars');
    if (!typeSelect || !presetSelect || !aInput || !bInput || !cInput || !dInput || !eInput || !fInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'dt-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'dt-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readLimit(input) {
      if (input.value.trim() === '') { return NaN; }
      return Number(input.value);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '' || bInput.value.trim() === '' || cInput.value.trim() === '' || dInput.value.trim() === '') {
        error.textContent = 'Enter the x and y limits first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (typeSelect.value === 'triple' && (eInput.value.trim() === '' || fInput.value.trim() === '')) {
        error.textContent = 'Enter the z limits e and f too, because this is a triple integral.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var type = typeSelect.value;
      var preset = presetSelect.value;
      var a = readLimit(aInput);
      var b = readLimit(bInput);
      var c = readLimit(cInput);
      var d = readLimit(dInput);
      var e = readLimit(eInput);
      var f = readLimit(fInput);
      var text;
      try { text = resultText(type, preset, a, b, c, d, e, f); } catch (err) {
        error.textContent = err.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(integralVisual(type, preset, a, b, c, d, e, f));
    }

    function clearAll() {
      typeSelect.value = 'double';
      presetSelect.value = '1';
      aInput.value = '';
      bInput.value = '';
      cInput.value = '';
      dInput.value = '';
      eInput.value = '';
      fInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      typeSelect.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(typeSelect);
    bindKeys(presetSelect);
    bindKeys(aInput);
    bindKeys(bInput);
    bindKeys(cInput);
    bindKeys(dInput);
    bindKeys(eInput);
    bindKeys(fInput);

    root.querySelector('#dt-calculate').addEventListener('click', calculateNow);
    root.querySelector('#dt-clear').addEventListener('click', clearAll);
    root.querySelector('#dt-example').addEventListener('click', function () {
      typeSelect.value = 'double';
      presetSelect.value = '1';
      aInput.value = '0';
      bInput.value = '1';
      cInput.value = '0';
      dInput.value = '1';
      eInput.value = '0';
      fInput.value = '1';
      calculateNow();
    });
    root.querySelector('#dt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'double-triple-integral-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
