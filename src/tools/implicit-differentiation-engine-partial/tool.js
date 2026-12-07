(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function formatNumber(num) {
    if (num === Math.floor(num)) { return String(num); }
    return String(round4(num));
  }

  // dy/dx for a preset implicit curve at the point (x, y). The params
  // object holds r for a circle, a and b for an ellipse, and c for a
  // hyperbola or a product curve.
  function implicitDerivative(curve, params, x, y) {
    if (isNaN(x) || !isFinite(x) || isNaN(y) || !isFinite(y)) {
      throw new Error('Enter numbers for x and y.');
    }
    if (curve === 'circle') {
      var r = params.r;
      if (isNaN(r) || !isFinite(r) || r <= 0) {
        throw new Error('Enter a value of r greater than 0 for the circle.');
      }
      if (y === 0) {
        throw new Error('dy/dx is not defined at this point because y is 0 and the tangent is vertical.');
      }
      return { formula: 'dy/dx = -x / y', value: -x / y };
    }
    if (curve === 'ellipse') {
      var a = params.a;
      var b = params.b;
      if (isNaN(a) || !isFinite(a) || a <= 0 || isNaN(b) || !isFinite(b) || b <= 0) {
        throw new Error('Enter values of a and b greater than 0 for the ellipse.');
      }
      if (y === 0) {
        throw new Error('dy/dx is not defined at this point because y is 0 and the tangent is vertical.');
      }
      return { formula: 'dy/dx = -(b squared times x) / (a squared times y)', value: -(b * b * x) / (a * a * y) };
    }
    if (curve === 'hyperbola') {
      if (x === 0 && y === 0) {
        throw new Error('dy/dx is not defined at the point (0, 0).');
      }
      if (y === 0) {
        throw new Error('dy/dx is not defined at this point because y is 0 and the tangent is vertical.');
      }
      return { formula: 'dy/dx = x / y', value: x / y };
    }
    if (curve === 'product') {
      if (x === 0) {
        throw new Error('dy/dx is not defined at this point because x is 0.');
      }
      return { formula: 'dy/dx = -y / x', value: -y / x };
    }
    throw new Error('Pick a curve from the list.');
  }

  function curveLabel(curve) {
    if (curve === 'circle') { return 'circle x squared plus y squared equals r squared'; }
    if (curve === 'ellipse') { return 'ellipse x squared over a squared plus y squared over b squared equals 1'; }
    if (curve === 'hyperbola') { return 'hyperbola x squared minus y squared equals c'; }
    if (curve === 'product') { return 'product x times y equals c'; }
    return 'curve';
  }

  function resultText(curve, params, x, y) {
    var out = implicitDerivative(curve, params, x, y);
    return 'For the ' + curveLabel(curve) + ' at the point (' + formatNumber(x) + ', ' + formatNumber(y) + '): ' + out.formula + ', so dy/dx = ' + round4(out.value) + '.';
  }

  function implicitVisual(curve, params, x, y) {
    var out;
    try { out = implicitDerivative(curve, params, x, y); } catch (e) { return null; }
    var bars = [
      { label: 'dy/dx at the point: ' + round4(out.value), value: out.value, width: Math.min(100, Math.abs(out.value) / 2 * 100) }
    ];
    var text = out.formula + ' at (' + formatNumber(x) + ', ' + formatNumber(y) + ') gives dy/dx = ' + round4(out.value) + '.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { implicitDerivative: implicitDerivative, curveLabel: curveLabel, resultText: resultText, implicitVisual: implicitVisual };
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
    var root = document.querySelector('[data-tool-shell="implicit-differentiation-engine-partial"]');
    if (!root) { return; }
    var curveInput = root.querySelector('#id-curve');
    var paramAInput = root.querySelector('#id-param-a');
    var paramBInput = root.querySelector('#id-param-b');
    var xInput = root.querySelector('#id-x');
    var yInput = root.querySelector('#id-y');
    var result = root.querySelector('#id-result');
    var error = root.querySelector('#id-error');
    var status = root.querySelector('#id-status');
    var visualEmpty = root.querySelector('#id-visual-empty');
    var visualContent = root.querySelector('#id-visual-content');
    var visualText = root.querySelector('#id-visual-text');
    var visualBars = root.querySelector('#id-visual-bars');
    if (!curveInput || !paramAInput || !paramBInput || !xInput || !yInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'id-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'id-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readParams() {
      return { r: Number(paramAInput.value), a: Number(paramAInput.value), b: Number(paramBInput.value), c: Number(paramAInput.value) };
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (paramAInput.value.trim() === '' || xInput.value.trim() === '' || yInput.value.trim() === '') {
        error.textContent = 'Enter the first parameter and the point (x, y) first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var params = readParams();
      var x = Number(xInput.value);
      var y = Number(yInput.value);
      var text;
      try { text = resultText(curveInput.value, params, x, y); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(implicitVisual(curveInput.value, params, x, y));
    }

    function clearAll() {
      paramAInput.value = '';
      paramBInput.value = '';
      xInput.value = '';
      yInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      paramAInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(curveInput);
    bindKeys(paramAInput);
    bindKeys(paramBInput);
    bindKeys(xInput);
    bindKeys(yInput);

    root.querySelector('#id-calculate').addEventListener('click', calculateNow);
    root.querySelector('#id-clear').addEventListener('click', clearAll);
    root.querySelector('#id-example').addEventListener('click', function () {
      curveInput.value = 'circle';
      paramAInput.value = '5';
      paramBInput.value = '';
      xInput.value = '3';
      yInput.value = '4';
      calculateNow();
    });
    root.querySelector('#id-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#id-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'implicit-differentiation-engine-partial-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
