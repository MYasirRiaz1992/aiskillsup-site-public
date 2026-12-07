(function () {
  'use strict';

  function typeScale(base, ratio, steps) {
    var baseNum = Number(base);
    var ratioNum = Number(ratio);
    var stepCount = Number(steps);
    if (!isFinite(baseNum) || !isFinite(ratioNum) || !isFinite(stepCount)) { return []; }
    if (baseNum <= 0 || ratioNum <= 0 || stepCount < 1) { return []; }
    stepCount = Math.floor(stepCount);
    var out = [];
    for (var i = 0; i < stepCount; i++) {
      var size = baseNum * Math.pow(ratioNum, i);
      out.push(Math.round(size * 100) / 100);
    }
    return out;
  }

  function resultSummary(base, ratio, steps) {
    var sizes = typeScale(base, ratio, steps);
    if (!sizes.length) { return 'Enter a base size above 0, a ratio above 0, and a step count of 1 or more.'; }
    return 'Type scale for base ' + base + 'px and ratio ' + ratio + ': ' + sizes.join('px, ') + 'px. Each size is the base size times the ratio to the power of the step.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { typeScale: typeScale, resultSummary: resultSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="type-scale-calculator"]');
    if (!root) { return; }
    var baseField = root.querySelector('#type-scale-calculator-base');
    var ratioField = root.querySelector('#type-scale-calculator-ratio');
    var stepsField = root.querySelector('#type-scale-calculator-steps');
    var result = root.querySelector('#type-scale-calculator-result');
    var status = root.querySelector('#type-scale-calculator-status');
    var visual = root.querySelector('#type-scale-calculator-visual');
    if (!baseField || !result) { return; }

    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var sizes = typeScale(baseField.value, ratioField.value, stepsField.value);
      if (!sizes.length) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Enter a base size and a ratio to see the scale.';
        visual.appendChild(emptyLine);
        return;
      }
      var biggest = sizes[sizes.length - 1] || 1;
      for (var i = 0; i < sizes.length; i++) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = 'Step ' + (i + 1) + ': ' + sizes[i] + 'px';
        label.style.fontSize = Math.min(sizes[i], 32) + 'px';
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'type-scale-calculator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'type-scale-calculator-visual-bar';
        fill.style.width = (sizes[i] / biggest * 100) + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function runTool() {
      var sizes = typeScale(baseField.value, ratioField.value, stepsField.value);
      if (!sizes.length) {
        result.textContent = 'Enter a base size above 0, a ratio above 0, and a step count of 1 or more.';
        lastSummary = '';
        renderVisual();
        return;
      }
      lastSummary = resultSummary(baseField.value, ratioField.value, stepsField.value);
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadExample() {
      baseField.value = '16';
      ratioField.value = '1.25';
      stepsField.value = '6';
      runTool();
      if (status) { status.textContent = 'Example loaded: base 16, ratio 1.25, 6 steps.'; }
    }

    function clearAll() {
      baseField.value = '';
      ratioField.value = '';
      stepsField.value = '6';
      lastSummary = '';
      result.textContent = 'Enter a base size and a ratio to see the type scale.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    baseField.addEventListener('input', runTool);
    ratioField.addEventListener('input', runTool);
    stepsField.addEventListener('input', runTool);

    root.querySelector('#type-scale-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#type-scale-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#type-scale-calculator-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Enter the values first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'type-scale-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#type-scale-calculator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
