(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function fmtNum(num) {
    return String(round4(num));
  }

  function readNumber(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  var FUNCS = {
    'x^2': { label: 'x^2', derivText: '2x', value: function (x) { return x * x; }, deriv: function (x) { return 2 * x; } },
    'x^3': { label: 'x^3', derivText: '3x^2', value: function (x) { return x * x * x; }, deriv: function (x) { return 3 * x * x; } },
    'x^2 + 2x + 1': { label: 'x^2 + 2x + 1', derivText: '2x + 2', value: function (x) { return x * x + 2 * x + 1; }, deriv: function (x) { return 2 * x + 2; } },
    'sin(x)': { label: 'sin(x)', derivText: 'cos(x)', value: function (x) { return Math.sin(x); }, deriv: function (x) { return Math.cos(x); } },
    'cos(x)': { label: 'cos(x)', derivText: '-sin(x)', value: function (x) { return Math.cos(x); }, deriv: function (x) { return -Math.sin(x); } },
    'e^x': { label: 'e^x', derivText: 'e^x', value: function (x) { return Math.exp(x); }, deriv: function (x) { return Math.exp(x); } },
    'ln(x)': { label: 'ln(x)', derivText: '1/x', value: function (x) { return Math.log(x); }, deriv: function (x) { return 1 / x; } },
    'sqrt(x)': { label: 'sqrt(x)', derivText: '1/(2 sqrt(x))', value: function (x) { return Math.sqrt(x); }, deriv: function (x) { return 1 / (2 * Math.sqrt(x)); } },
    '1/x': { label: '1/x', derivText: '-1/x^2', value: function (x) { return 1 / x; }, deriv: function (x) { return -1 / (x * x); } }
  };

  function formatLine(m, b) {
    var slopePart;
    if (m === 0) { return 'y = ' + fmtNum(b); }
    if (m === 1) { slopePart = 'x'; }
    else if (m === -1) { slopePart = '-x'; }
    else { slopePart = fmtNum(m) + 'x'; }
    if (b === 0) { return 'y = ' + slopePart; }
    return 'y = ' + slopePart + (b < 0 ? ' - ' : ' + ') + fmtNum(Math.abs(b));
  }

  // Find the tangent and normal lines to f at x0.
  function tangentNormal(key, x0) {
    var f = FUNCS[key];
    if (!f) {
      throw new Error('Choose a function from the list.');
    }
    if ((key === 'ln(x)' || key === 'sqrt(x)') && x0 <= 0) {
      throw new Error('For ' + f.label + ', x0 must be greater than 0.');
    }
    if (key === '1/x' && x0 === 0) {
      throw new Error('For 1/x, x0 must not be 0.');
    }
    var f0 = round4(f.value(x0));
    var m = round4(f.deriv(x0));
    if (!isFinite(f0) || !isFinite(m)) {
      throw new Error('The function or its slope is not defined at x0 = ' + fmtNum(x0) + '.');
    }
    var intercept = round4(f0 - m * x0);
    var tangent = formatLine(m, intercept);
    var steps = [];
    steps.push('The point of contact is (' + fmtNum(x0) + ', ' + fmtNum(f0) + '), because f(' + fmtNum(x0) + ') = ' + fmtNum(f0) + '.');
    steps.push('The derivative is f\'(x) = ' + f.derivText + ', so f\'(' + fmtNum(x0) + ') = ' + fmtNum(m) + '. The tangent slope is ' + fmtNum(m) + '.');
    steps.push('The tangent line through (' + fmtNum(x0) + ', ' + fmtNum(f0) + ') with slope ' + fmtNum(m) + ' is ' + tangent + '.');
    var normal;
    var normalSlope = null;
    var normalIntercept = null;
    if (m === 0) {
      normal = 'x = ' + fmtNum(x0);
      steps.push('The tangent is flat, so the normal is the vertical line ' + normal + '.');
    } else {
      normalSlope = round4(-1 / m);
      normalIntercept = round4(f0 - normalSlope * x0);
      normal = formatLine(normalSlope, normalIntercept);
      steps.push('The normal slope is the negative reciprocal of the tangent slope, minus 1 over ' + fmtNum(m) + ', which is ' + fmtNum(normalSlope) + '. The normal line is ' + normal + '.');
    }
    return { func: f.label, x0: x0, point: { x: x0, y: f0 }, slope: m, intercept: intercept, tangent: tangent, normalSlope: normalSlope, normalIntercept: normalIntercept, normal: normal, steps: steps };
  }

  function tangentResultText(key, x0Value) {
    var x0 = readNumber(x0Value, 'x0');
    var r = tangentNormal(key, x0);
    var text = 'For f(x) = ' + r.func + ' at x = ' + fmtNum(r.x0) + ', the point of contact is (' + fmtNum(r.point.x) + ', ' + fmtNum(r.point.y) + '). ';
    text += 'The tangent line is ' + r.tangent + ' and the normal line is ' + r.normal + '. ';
    text += 'Steps: ';
    r.steps.forEach(function (step, i) {
      text += (i + 1) + '. ' + step + ' ';
    });
    return text.trim();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { tangentNormal: tangentNormal, formatLine: formatLine, tangentResultText: tangentResultText };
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
    var root = document.querySelector('[data-tool-shell="tangent-normal-line-equation-finder"]');
    if (!root) { return; }
    var funcInput = root.querySelector('#tn-func');
    var x0Input = root.querySelector('#tn-x0');
    var result = root.querySelector('#tn-result');
    var error = root.querySelector('#tn-error');
    var status = root.querySelector('#tn-status');
    var visualEmpty = root.querySelector('#tn-visual-empty');
    var visualContent = root.querySelector('#tn-visual-content');
    var visualText = root.querySelector('#tn-visual-text');
    if (!funcInput || !x0Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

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
      var r;
      try {
        r = tangentNormal(funcInput.value, readNumber(x0Input.value, 'x0'));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = tangentResultText(funcInput.value, x0Input.value);
      renderVisual('The curve touches the tangent line at (' + fmtNum(r.point.x) + ', ' + fmtNum(r.point.y) + '). The tangent line ' + r.tangent + ' runs along the curve there, and the normal line ' + r.normal + ' crosses it at a right angle.');
    }

    function clearAll() {
      x0Input.value = '';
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
    [funcInput, x0Input].forEach(bindKeys);

    root.querySelector('#tn-calculate').addEventListener('click', calculateNow);
    root.querySelector('#tn-clear').addEventListener('click', clearAll);
    root.querySelector('#tn-example').addEventListener('click', function () {
      funcInput.value = 'x^2';
      x0Input.value = '2';
      calculateNow();
    });
    root.querySelector('#tn-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tn-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'tangent-normal-line-equation-finder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
