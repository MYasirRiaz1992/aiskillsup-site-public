(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function presets() {
    return {
      'sin-x': {
        display: 'sin(x) / x',
        fn: function (x) { return Math.sin(x) / x; },
        num: function (x) { return Math.sin(x); },
        den: function (x) { return x; }
      },
      'rational': {
        display: '(x^2 - 1) / (x - 1)',
        fn: function (x) { return (x * x - 1) / (x - 1); },
        num: function (x) { return x * x - 1; },
        den: function (x) { return x - 1; }
      },
      'exp': {
        display: '(e^x - 1) / x',
        fn: function (x) { return (Math.exp(x) - 1) / x; },
        num: function (x) { return Math.exp(x) - 1; },
        den: function (x) { return x; }
      },
      'cos': {
        display: '(1 - cos x) / x^2',
        fn: function (x) { return (1 - Math.cos(x)) / (x * x); },
        num: function (x) { return 1 - Math.cos(x); },
        den: function (x) { return x * x; }
      },
      'log': {
        display: 'ln(1 + x) / x',
        fn: function (x) { return Math.log(1 + x) / x; },
        num: function (x) { return Math.log(1 + x); },
        den: function (x) { return x; }
      }
    };
  }

  function getPreset(key) {
    var all = presets();
    if (!all[key]) { throw new Error('Pick a function first.'); }
    return all[key];
  }

  // Approach the point from one side, using two small steps and averaging
  // the two values, to smooth out rounding noise near the point.
  function limitFromSide(key, a, side) {
    var preset = getPreset(key);
    var first = preset.fn(a + side * 0.0001);
    var second = preset.fn(a + side * 0.000001);
    if (!isFinite(first) || !isFinite(second)) {
      throw new Error('The function does not settle near this point.');
    }
    return (first + second) / 2;
  }

  // Numeric limit from both sides, plus the form at the point, which
  // decides whether the rule for 0 / 0 or infinity / infinity applies.
  function computeLimit(key, a) {
    if (typeof a !== 'number' || isNaN(a) || !isFinite(a)) {
      throw new Error('Enter a point a as a number.');
    }
    var preset = getPreset(key);
    if (key === 'log' && a <= -1) {
      throw new Error('For ln(1 + x) / x the point a must be greater than -1.');
    }
    var numAt = preset.num(a);
    var denAt = preset.den(a);
    var form = 'direct';
    var lhopital = false;
    if (Math.abs(numAt) < 0.000001 && Math.abs(denAt) < 0.000001) {
      form = '0 / 0';
      lhopital = true;
    } else if (Math.abs(numAt) > 1000000 && Math.abs(denAt) > 1000000) {
      form = 'infinity / infinity';
      lhopital = true;
    }
    var left = limitFromSide(key, a, -1);
    var right = limitFromSide(key, a, 1);
    var limit = (left + right) / 2;
    var exists = Math.abs(left - right) < 0.01;
    return {
      key: key,
      display: preset.display,
      a: a,
      left: left,
      right: right,
      limit: limit,
      exists: exists,
      form: form,
      lhopital: lhopital
    };
  }

  function resultText(key, a) {
    var out = computeLimit(key, a);
    var text = 'Limit of ' + out.display + ' as x approaches ' + out.a + '. ';
    text = text + 'From the left the values approach ' + round4(out.left) + ', and from the right they approach ' + round4(out.right) + '. ';
    if (out.exists) {
      text = text + 'The limit is ' + round4(out.limit) + '. ';
    } else {
      text = text + 'The left and right values do not agree, so the two-sided limit does not exist. ';
    }
    if (out.lhopital) {
      text = text + 'At this point the function has the ' + out.form + ' form, so the rule for that form applies.';
    } else {
      text = text + 'At this point the function does not have the 0 / 0 or infinity / infinity form, so the rule for those forms does not apply.';
    }
    return text;
  }

  function limitVisual(key, a) {
    var out;
    try { out = computeLimit(key, a); } catch (e) { return null; }
    var maxValue = Math.max(Math.abs(out.left), Math.abs(out.right), Math.abs(out.limit), 0.000001);
    var bars = [
      { label: 'From the left: ' + round4(out.left), value: out.left, width: Math.abs(out.left) / maxValue * 100 },
      { label: 'From the right: ' + round4(out.right), value: out.right, width: Math.abs(out.right) / maxValue * 100 },
      { label: 'Limit: ' + round4(out.limit), value: out.limit, width: Math.abs(out.limit) / maxValue * 100 }
    ];
    var text = out.exists
      ? 'Limit of ' + out.display + ' as x approaches ' + out.a + ' is ' + round4(out.limit) + '.'
      : 'Left and right values do not agree, so the two-sided limit does not exist.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { limitFromSide: limitFromSide, computeLimit: computeLimit, resultText: resultText, limitVisual: limitVisual };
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
    var root = document.querySelector('[data-tool-shell="limit-evaluator-lhopitals-rule-solver"]');
    if (!root) { return; }
    var functionInput = root.querySelector('#lm-function');
    var pointInput = root.querySelector('#lm-point');
    var result = root.querySelector('#lm-result');
    var error = root.querySelector('#lm-error');
    var status = root.querySelector('#lm-status');
    var visualEmpty = root.querySelector('#lm-visual-empty');
    var visualContent = root.querySelector('#lm-visual-content');
    var visualText = root.querySelector('#lm-visual-text');
    var visualBars = root.querySelector('#lm-visual-bars');
    if (!functionInput || !pointInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'lm-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'lm-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (pointInput.value.trim() === '') {
        error.textContent = 'Enter the point a first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(functionInput.value, Number(pointInput.value)); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(limitVisual(functionInput.value, Number(pointInput.value)));
    }

    function clearAll() {
      pointInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      pointInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(pointInput);

    root.querySelector('#lm-calculate').addEventListener('click', calculateNow);
    root.querySelector('#lm-clear').addEventListener('click', clearAll);
    root.querySelector('#lm-example').addEventListener('click', function () {
      functionInput.value = 'sin-x';
      pointInput.value = '0';
      calculateNow();
    });
    root.querySelector('#lm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'limit-evaluator-lhopitals-rule-solver-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
