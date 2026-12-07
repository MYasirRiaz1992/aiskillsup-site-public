(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function parseNumber(value, label) {
    if (value === '' || value === null || typeof value === 'undefined') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  // Closed form solutions for five preset first order equations.
  // k is the constant in the first two and the last, and a is the constant
  // in the y prime equals a case. y0 is the value of y at x0.
  function odeSolve(ode, k, x0, y0, x) {
    var value;
    var formula;
    if (ode === 'ky') {
      value = y0 * Math.exp(k * (x - x0));
      formula = 'y = ' + round4(y0) + ' times e to the power ' + round4(k) + '(x - ' + round4(x0) + ')';
    } else if (ode === '-ky') {
      value = y0 * Math.exp(-k * (x - x0));
      formula = 'y = ' + round4(y0) + ' times e to the power -' + round4(k) + '(x - ' + round4(x0) + ')';
    } else if (ode === 'x') {
      value = y0 + (x * x - x0 * x0) / 2;
      formula = 'y = ' + round4(y0) + ' + (x squared - ' + round4(x0) + ' squared) / 2';
    } else if (ode === 'a') {
      value = y0 + k * (x - x0);
      formula = 'y = ' + round4(y0) + ' + ' + round4(k) + '(x - ' + round4(x0) + ')';
    } else if (ode === 'xy') {
      value = y0 * Math.exp((x * x - x0 * x0) / 2);
      formula = 'y = ' + round4(y0) + ' times e to the power (x squared - ' + round4(x0) + ' squared) / 2';
    } else {
      throw new Error('Pick a differential equation from the list.');
    }
    if (!isFinite(value)) { throw new Error('The answer is too large to show. Try a smaller x or a smaller k.'); }
    return { value: value, formula: formula };
  }

  function odeLabel(ode) {
    if (ode === 'ky') { return 'y prime equals k times y'; }
    if (ode === '-ky') { return 'y prime equals minus k times y'; }
    if (ode === 'x') { return 'y prime equals x'; }
    if (ode === 'a') { return 'y prime equals a constant a'; }
    return 'y prime equals x times y';
  }

  function resultText(ode, k, x0, y0, x) {
    var out = odeSolve(ode, k, x0, y0, x);
    var text = 'For ' + odeLabel(ode) + ' with y(' + round4(x0) + ') = ' + round4(y0) + '. ';
    text = text + 'Solution: ' + out.formula + '. ';
    text = text + 'At x = ' + round4(x) + ', y is about ' + round4(out.value) + '.';
    return text;
  }

  function odeVisual(ode, k, x0, y0, x) {
    var out;
    try { out = odeSolve(ode, k, x0, y0, x); } catch (e) { return null; }
    var maxAbs = Math.max(Math.abs(y0), Math.abs(out.value));
    var bars = [
      { label: 'Starting y: ' + round4(y0), value: y0, width: maxAbs === 0 ? 0 : Math.abs(y0) / maxAbs * 100 },
      { label: 'y at x = ' + round4(x) + ': ' + round4(out.value), value: out.value, width: maxAbs === 0 ? 0 : Math.abs(out.value) / maxAbs * 100 }
    ];
    return { bars: bars, text: 'Starting y compared with y at x = ' + round4(x) + '. The solution formula is ' + out.formula + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumber: parseNumber, odeSolve: odeSolve, resultText: resultText, odeVisual: odeVisual };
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
    var root = document.querySelector('[data-tool-shell="first-order-ode-solver"]');
    if (!root) { return; }
    var odeInput = root.querySelector('#od-ode');
    var kInput = root.querySelector('#od-k');
    var x0Input = root.querySelector('#od-x0');
    var y0Input = root.querySelector('#od-y0');
    var xInput = root.querySelector('#od-x');
    var result = root.querySelector('#od-result');
    var error = root.querySelector('#od-error');
    var status = root.querySelector('#od-status');
    var visualEmpty = root.querySelector('#od-visual-empty');
    var visualContent = root.querySelector('#od-visual-content');
    var visualText = root.querySelector('#od-visual-text');
    var visualBars = root.querySelector('#od-visual-bars');
    if (!odeInput || !kInput || !x0Input || !y0Input || !xInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'od-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'od-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readValues() {
      return {
        ode: odeInput.value,
        k: parseNumber(kInput.value, 'k or a'),
        x0: parseNumber(x0Input.value, 'x0'),
        y0: parseNumber(y0Input.value, 'y0'),
        x: parseNumber(xInput.value, 'x')
      };
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (kInput.value.trim() === '' || x0Input.value.trim() === '' || y0Input.value.trim() === '' || xInput.value.trim() === '') {
        error.textContent = 'Enter k or a, the starting values and the x value first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var values;
      try { values = readValues(); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(values.ode, values.k, values.x0, values.y0, values.x); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(odeVisual(values.ode, values.k, values.x0, values.y0, values.x));
    }

    function clearAll() {
      kInput.value = '';
      x0Input.value = '';
      y0Input.value = '';
      xInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      kInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(kInput);
    bindKeys(x0Input);
    bindKeys(y0Input);
    bindKeys(xInput);
    odeInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#od-calculate').addEventListener('click', calculateNow);
    root.querySelector('#od-clear').addEventListener('click', clearAll);
    root.querySelector('#od-example').addEventListener('click', function () {
      odeInput.value = 'ky';
      kInput.value = '1';
      x0Input.value = '0';
      y0Input.value = '1';
      xInput.value = '1';
      calculateNow();
    });
    root.querySelector('#od-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#od-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'first-order-ode-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
