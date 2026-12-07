(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  // Parse "x, y; x, y" into an array of { x, y } points.
  function parsePoints(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter the points, each as x, y and separated by a semicolon.');
    }
    var groups = text.split(';');
    var points = [];
    for (var i = 0; i < groups.length; i++) {
      var group = groups[i].trim();
      if (group === '') { continue; }
      var parts = group.split(',');
      if (parts.length !== 2) {
        throw new Error('Each point needs exactly two numbers, x and y, separated by a comma.');
      }
      var x = Number(parts[0].trim());
      var y = Number(parts[1].trim());
      if (isNaN(x) || isNaN(y) || !isFinite(x) || !isFinite(y)) {
        throw new Error('Every point must contain two numbers.');
      }
      points.push({ x: x, y: y });
    }
    if (points.length < 2 || points.length > 4) {
      throw new Error('Enter between 2 and 4 points.');
    }
    for (var j = 0; j < points.length; j++) {
      for (var k = j + 1; k < points.length; k++) {
        if (points[j].x === points[k].x) {
          throw new Error('Two points share the same x value. Each point needs a different x.');
        }
      }
    }
    return points;
  }

  // Multiply two polynomials given as coefficient arrays, lowest power first.
  function multiplyPolys(a, b) {
    var out = [];
    for (var i = 0; i < a.length + b.length - 1; i++) { out.push(0); }
    for (var r = 0; r < a.length; r++) {
      for (var c = 0; c < b.length; c++) {
        out[r + c] = out[r + c] + a[r] * b[c];
      }
    }
    return out;
  }

  function addPolys(a, b) {
    var len = Math.max(a.length, b.length);
    var out = [];
    for (var i = 0; i < len; i++) {
      out.push((a[i] || 0) + (b[i] || 0));
    }
    return out;
  }

  // Lagrange interpolation: returns coefficients, lowest power first.
  function lagrangeCoefficients(points) {
    var total = [0];
    for (var i = 0; i < points.length; i++) {
      var basis = [1];
      var denom = 1;
      for (var j = 0; j < points.length; j++) {
        if (j === i) { continue; }
        basis = multiplyPolys(basis, [-points[j].x, 1]);
        denom = denom * (points[i].x - points[j].x);
      }
      var scaled = [];
      for (var k = 0; k < basis.length; k++) {
        scaled.push(round4(basis[k] * points[i].y / denom));
      }
      total = addPolys(total, scaled);
    }
    for (var m = 0; m < total.length; m++) { total[m] = round4(total[m]); }
    while (total.length > 1 && total[total.length - 1] === 0) { total.pop(); }
    return total;
  }

  function polyValue(coeffs, x) {
    var value = 0;
    for (var i = coeffs.length - 1; i >= 0; i--) {
      value = value * x + coeffs[i];
    }
    return round4(value);
  }

  function formatPolynomial(coeffs) {
    var parts = [];
    for (var i = coeffs.length - 1; i >= 0; i--) {
      var c = round4(coeffs[i]);
      if (c === 0) { continue; }
      var abs = Math.abs(c);
      var term = '';
      if (i === 0) { term = String(abs); }
      else if (i === 1) { term = abs === 1 ? 'x' : abs + 'x'; }
      else { term = abs === 1 ? 'x^' + i : abs + 'x^' + i; }
      if (parts.length === 0) {
        parts.push(c < 0 ? '-' + term : term);
      } else {
        parts.push((c < 0 ? ' - ' : ' + ') + term);
      }
    }
    if (parts.length === 0) { return '0'; }
    return parts.join('');
  }

  function interpolationResultText(pointsText, xValue) {
    var points = parsePoints(pointsText);
    if (xValue === null || xValue === undefined || String(xValue).trim() === '') {
      throw new Error('Enter an x value to work out.');
    }
    var x = Number(xValue);
    if (isNaN(x) || !isFinite(x)) {
      throw new Error('The x value must be a number.');
    }
    var coeffs = lagrangeCoefficients(points);
    var value = polyValue(coeffs, x);
    return 'The interpolating polynomial is p(x) = ' + formatPolynomial(coeffs) + '. At x = ' + round4(x) + ', p(x) = ' + value + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parsePoints: parsePoints, lagrangeCoefficients: lagrangeCoefficients, polyValue: polyValue, formatPolynomial: formatPolynomial, interpolationResultText: interpolationResultText };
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
    var root = document.querySelector('[data-tool-shell="polynomial-interpolation-tool"]');
    if (!root) { return; }
    var pointsInput = root.querySelector('#pi-points');
    var xInput = root.querySelector('#pi-x');
    var result = root.querySelector('#pi-result');
    var error = root.querySelector('#pi-error');
    var status = root.querySelector('#pi-status');
    var visualEmpty = root.querySelector('#pi-visual-empty');
    var visualContent = root.querySelector('#pi-visual-content');
    var visualText = root.querySelector('#pi-visual-text');
    if (!pointsInput || !xInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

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
      var points;
      try {
        text = interpolationResultText(pointsInput.value, xInput.value);
        points = parsePoints(pointsInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      var pointList = [];
      for (var i = 0; i < points.length; i++) {
        pointList.push('(' + points[i].x + ', ' + points[i].y + ')');
      }
      renderVisual('The polynomial passes through every point you gave: ' + pointList.join(', ') + '.');
    }

    function clearAll() {
      pointsInput.value = '';
      xInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      pointsInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [pointsInput, xInput].forEach(bindKeys);

    root.querySelector('#pi-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pi-clear').addEventListener('click', clearAll);
    root.querySelector('#pi-example').addEventListener('click', function () {
      pointsInput.value = '0, 1; 1, 2; 2, 5';
      xInput.value = '3';
      calculateNow();
    });
    root.querySelector('#pi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'polynomial-interpolation-tool-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
