(function () {
  'use strict';

  function normalizeHex(input) {
    if (typeof input !== 'string') { return ''; }
    var s = input.replace(/^\s+|\s+$/g, '').toLowerCase();
    if (s.charAt(0) === '#') { s = s.slice(1); }
    if (/^[0-9a-f]{3}$/.test(s)) {
      s = s.charAt(0) + s.charAt(0) + s.charAt(1) + s.charAt(1) + s.charAt(2) + s.charAt(2);
    }
    if (/^[0-9a-f]{6}$/.test(s)) { return '#' + s; }
    return '';
  }

  function isValidHex(input) {
    return normalizeHex(input) !== '';
  }

  function hexToRgb(hex) {
    var clean = normalizeHex(hex);
    if (!clean) { return null; }
    return {
      r: parseInt(clean.slice(1, 3), 16),
      g: parseInt(clean.slice(3, 5), 16),
      b: parseInt(clean.slice(5, 7), 16)
    };
  }

  function rgbToHex(r, g, b) {
    function pad(n) {
      var h = Math.round(n).toString(16);
      return h.length === 1 ? '0' + h : h;
    }
    return '#' + pad(r) + pad(g) + pad(b);
  }

  function gradientSteps(startHex, endHex, steps) {
    var count = parseInt(steps, 10);
    if (isNaN(count) || count < 2) { return []; }
    if (count > 24) { count = 24; }
    var start = hexToRgb(startHex);
    var end = hexToRgb(endHex);
    if (!start || !end) { return []; }
    var out = [];
    for (var i = 0; i < count; i++) {
      var t = i / (count - 1);
      var r = Math.round(start.r + (end.r - start.r) * t);
      var g = Math.round(start.g + (end.g - start.g) * t);
      var b = Math.round(start.b + (end.b - start.b) * t);
      out.push(rgbToHex(r, g, b));
    }
    return out;
  }

  function resultSummary(startHex, endHex, steps) {
    var list = gradientSteps(startHex, endHex, steps);
    if (list.length === 0) { return ''; }
    return 'Gradient from ' + normalizeHex(startHex) + ' to ' + normalizeHex(endHex) + ' in ' + list.length + ' steps: ' + list.join(', ') + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { normalizeHex: normalizeHex, isValidHex: isValidHex, hexToRgb: hexToRgb, rgbToHex: rgbToHex, gradientSteps: gradientSteps, resultSummary: resultSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="gradient-color-steps-generator"]');
    if (!root) { return; }
    var startColorField = root.querySelector('#gradient-color-steps-generator-start-color');
    var startHexField = root.querySelector('#gradient-color-steps-generator-start-hex');
    var endColorField = root.querySelector('#gradient-color-steps-generator-end-color');
    var endHexField = root.querySelector('#gradient-color-steps-generator-end-hex');
    var stepsField = root.querySelector('#gradient-color-steps-generator-steps');
    var result = root.querySelector('#gradient-color-steps-generator-result');
    var status = root.querySelector('#gradient-color-steps-generator-status');
    var visual = root.querySelector('#gradient-color-steps-generator-visual');
    if (!startHexField || !endHexField || !result) { return; }

    var lastSummary = '';

    function renderVisual(list) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (list.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type two valid hex colours to see the steps.';
        visual.appendChild(emptyLine);
        return;
      }
      for (var i = 0; i < list.length; i++) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = 'Step ' + (i + 1) + ': ' + list[i];
        row.appendChild(label);
        var swatch = document.createElement('div');
        swatch.className = 'gradient-color-steps-generator-swatch';
        swatch.style.backgroundColor = list[i];
        swatch.setAttribute('role', 'img');
        swatch.setAttribute('aria-label', 'Step ' + (i + 1) + ' ' + list[i]);
        row.appendChild(swatch);
        visual.appendChild(row);
      }
    }

    function compute() {
      var startClean = normalizeHex(startHexField.value);
      var endClean = normalizeHex(endHexField.value);
      if (!startClean || !endClean) {
        result.textContent = 'Type two valid hex colours, for example #000000 and #ffffff. Use 6 hex digits, with or without the # sign.';
        lastSummary = '';
        renderVisual([]);
        return;
      }
      if (startColorField.value !== startClean) { startColorField.value = startClean; }
      if (endColorField.value !== endClean) { endColorField.value = endClean; }
      var count = parseInt(stepsField.value, 10);
      if (isNaN(count) || count < 2) { count = 2; }
      if (count > 12) { count = 12; }
      var list = gradientSteps(startClean, endClean, count);
      lastSummary = resultSummary(startClean, endClean, count);
      result.textContent = lastSummary;
      renderVisual(list);
    }

    function loadExample() {
      startHexField.value = '#000000';
      startColorField.value = '#000000';
      endHexField.value = '#ffffff';
      endColorField.value = '#ffffff';
      stepsField.value = '5';
      compute();
      if (status) { status.textContent = 'Example loaded. Black to white in 5 steps: #000000, #404040, #808080, #bfbfbf, #ffffff.'; }
    }

    function clearAll() {
      startHexField.value = '#000000';
      startColorField.value = '#000000';
      endHexField.value = '#ffffff';
      endColorField.value = '#ffffff';
      stepsField.value = '5';
      lastSummary = '';
      result.textContent = 'Type a start colour and an end colour to build the gradient steps.';
      if (status) { status.textContent = ''; }
      renderVisual([]);
    }

    startHexField.addEventListener('input', compute);
    endHexField.addEventListener('input', compute);
    stepsField.addEventListener('input', compute);
    startColorField.addEventListener('input', function () {
      startHexField.value = startColorField.value;
      compute();
    });
    endColorField.addEventListener('input', function () {
      endHexField.value = endColorField.value;
      compute();
    });

    root.querySelector('#gradient-color-steps-generator-example').addEventListener('click', loadExample);

    root.querySelector('#gradient-color-steps-generator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#gradient-color-steps-generator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'gradient-color-steps-generator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#gradient-color-steps-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    compute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
