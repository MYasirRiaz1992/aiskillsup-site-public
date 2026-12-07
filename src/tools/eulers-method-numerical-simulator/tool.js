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

  function slopeValue(ode, x, y) {
    if (ode === 'y') { return y; }
    if (ode === '-y') { return -y; }
    if (ode === 'x+y') { return x + y; }
    if (ode === '2x') { return 2 * x; }
    throw new Error('Pick a differential equation from the list.');
  }

  // One Euler step at a time: the next y is the current y plus the step
  // size times the slope at the current point. Returns the full step table.
  function eulerSteps(ode, x0, y0, h, steps) {
    if (h <= 0) { throw new Error('The step size h must be above zero.'); }
    if (steps < 1 || steps > 100 || Math.floor(steps) !== steps) {
      throw new Error('The number of steps must be a whole number from 1 to 100.');
    }
    var rows = [];
    var x = x0;
    var y = y0;
    rows.push({ step: 0, x: x, y: y, slope: slopeValue(ode, x, y) });
    for (var i = 1; i <= steps; i++) {
      var slope = slopeValue(ode, x, y);
      var nextY = y + h * slope;
      var nextX = x + h;
      x = nextX;
      y = nextY;
      rows.push({ step: i, x: x, y: y, slope: slopeValue(ode, x, y) });
    }
    return rows;
  }

  function odeLabel(ode) {
    if (ode === 'y') { return 'y prime equals y'; }
    if (ode === '-y') { return 'y prime equals minus y'; }
    if (ode === 'x+y') { return 'y prime equals x plus y'; }
    return 'y prime equals 2x';
  }

  function resultText(ode, x0, y0, h, steps) {
    var rows = eulerSteps(ode, x0, y0, h, steps);
    var last = rows[rows.length - 1];
    var text = 'For ' + odeLabel(ode) + ' with y(' + round4(x0) + ') = ' + round4(y0) + ', step size ' + round4(h) + ' and ' + steps + ' steps. ';
    var parts = [];
    for (var i = 0; i < rows.length; i++) {
      parts.push('Step ' + rows[i].step + ': x = ' + round4(rows[i].x) + ', y = ' + round4(rows[i].y));
    }
    text = text + parts.join('; ') + '. ';
    text = text + 'Final value: y(' + round4(last.x) + ') is about ' + round4(last.y) + '.';
    return text;
  }

  function eulerVisual(ode, x0, y0, h, steps) {
    var rows;
    try { rows = eulerSteps(ode, x0, y0, h, steps); } catch (e) { return null; }
    var bars = [];
    var maxAbs = 0;
    for (var i = 0; i < rows.length; i++) {
      if (Math.abs(rows[i].y) > maxAbs) { maxAbs = Math.abs(rows[i].y); }
    }
    for (var g = 0; g < rows.length; g++) {
      bars.push({
        label: 'Step ' + rows[g].step + ' y: ' + round4(rows[g].y),
        value: rows[g].y,
        width: maxAbs === 0 ? 0 : Math.abs(rows[g].y) / maxAbs * 100
      });
    }
    var last = rows[rows.length - 1];
    return { bars: bars, text: 'The y value at each step. Final y is about ' + round4(last.y) + ' at x = ' + round4(last.x) + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNumber: parseNumber, slopeValue: slopeValue, eulerSteps: eulerSteps, resultText: resultText, eulerVisual: eulerVisual };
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
    var root = document.querySelector('[data-tool-shell="eulers-method-numerical-simulator"]');
    if (!root) { return; }
    var odeInput = root.querySelector('#em-ode');
    var x0Input = root.querySelector('#em-x0');
    var y0Input = root.querySelector('#em-y0');
    var hInput = root.querySelector('#em-h');
    var stepsInput = root.querySelector('#em-steps');
    var result = root.querySelector('#em-result');
    var error = root.querySelector('#em-error');
    var status = root.querySelector('#em-status');
    var visualEmpty = root.querySelector('#em-visual-empty');
    var visualContent = root.querySelector('#em-visual-content');
    var visualText = root.querySelector('#em-visual-text');
    var visualBars = root.querySelector('#em-visual-bars');
    if (!odeInput || !x0Input || !y0Input || !hInput || !stepsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'em-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'em-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readValues() {
      return {
        ode: odeInput.value,
        x0: parseNumber(x0Input.value, 'x0'),
        y0: parseNumber(y0Input.value, 'y0'),
        h: parseNumber(hInput.value, 'step size h'),
        steps: parseNumber(stepsInput.value, 'number of steps')
      };
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (x0Input.value.trim() === '' || y0Input.value.trim() === '' || hInput.value.trim() === '' || stepsInput.value.trim() === '') {
        error.textContent = 'Enter the starting values, the step size and the number of steps first.';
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
      try { text = resultText(values.ode, values.x0, values.y0, values.h, values.steps); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(eulerVisual(values.ode, values.x0, values.y0, values.h, values.steps));
    }

    function clearAll() {
      x0Input.value = '';
      y0Input.value = '';
      hInput.value = '';
      stepsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      x0Input.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(x0Input);
    bindKeys(y0Input);
    bindKeys(hInput);
    bindKeys(stepsInput);
    odeInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#em-calculate').addEventListener('click', calculateNow);
    root.querySelector('#em-clear').addEventListener('click', clearAll);
    root.querySelector('#em-example').addEventListener('click', function () {
      odeInput.value = 'y';
      x0Input.value = '0';
      y0Input.value = '1';
      hInput.value = '0.1';
      stepsInput.value = '1';
      calculateNow();
    });
    root.querySelector('#em-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#em-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'eulers-method-numerical-simulator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
