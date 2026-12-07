(function () {
  'use strict';

  function spacingScale(base, steps) {
    var baseValue = Number(base);
    var stepCount = Math.floor(Number(steps));
    if (!isFinite(baseValue) || baseValue <= 0) { return []; }
    if (!isFinite(stepCount) || stepCount < 1) { return []; }
    if (stepCount > 12) { stepCount = 12; }
    var values = [];
    for (var i = 1; i <= stepCount; i++) {
      values.push(baseValue * i);
    }
    return values;
  }

  function spacingCss(base, steps) {
    var values = spacingScale(base, steps);
    if (values.length === 0) { return ''; }
    var lines = [':root {'];
    for (var i = 0; i < values.length; i++) {
      lines.push('  --space-' + (i + 1) + ': ' + values[i] + 'px;');
    }
    lines.push('}');
    return lines.join('\n');
  }

  function spacingList(base, steps) {
    var values = spacingScale(base, steps);
    if (values.length === 0) { return ''; }
    var parts = [];
    for (var i = 0; i < values.length; i++) {
      parts.push(values[i] + 'px');
    }
    return parts.join(', ');
  }

  function spacingBars(base, steps) {
    var values = spacingScale(base, steps);
    if (values.length === 0) { return []; }
    var biggest = values[values.length - 1] || 1;
    var bars = [];
    for (var i = 0; i < values.length; i++) {
      bars.push({ label: 'Step ' + (i + 1) + ': ' + values[i] + 'px', value: values[i], percent: values[i] / biggest * 100 });
    }
    return bars;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { spacingScale: spacingScale, spacingCss: spacingCss, spacingList: spacingList, spacingBars: spacingBars };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="spacing-scale-generator"]');
    if (!root) { return; }
    var baseField = root.querySelector('#spacing-scale-generator-base');
    var stepsField = root.querySelector('#spacing-scale-generator-steps');
    var result = root.querySelector('#spacing-scale-generator-result');
    var status = root.querySelector('#spacing-scale-generator-status');
    var visual = root.querySelector('#spacing-scale-generator-visual');
    var preview = root.querySelector('#spacing-scale-generator-preview');
    if (!baseField || !stepsField || !result) { return; }

    function renderVisual(values) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (values.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a base size and step count to see the sizes.';
        visual.appendChild(emptyLine);
        return;
      }
      var bars = [];
      var biggest = values[values.length - 1] || 1;
      for (var i = 0; i < values.length; i++) {
        bars.push({ label: 'Step ' + (i + 1) + ': ' + values[i] + 'px', value: values[i], percent: values[i] / biggest * 100 });
      }
      for (var j = 0; j < bars.length; j++) {
        var bar = bars[j];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'spacing-scale-generator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'spacing-scale-generator-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function renderPreview(values) {
      while (preview.firstChild) { preview.removeChild(preview.firstChild); }
      if (values.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a base size and step count to see the scale.';
        preview.appendChild(emptyLine);
        return;
      }
      for (var i = 0; i < values.length; i++) {
        var row = document.createElement('div');
        row.className = 'spacing-scale-generator-preview-row';
        var tag = document.createElement('span');
        tag.textContent = 'Step ' + (i + 1) + ': ' + values[i] + 'px';
        row.appendChild(tag);
        var box = document.createElement('span');
        box.className = 'spacing-scale-generator-preview-box';
        box.style.width = values[i] + 'px';
        box.style.height = '16px';
        row.appendChild(box);
        preview.appendChild(row);
      }
    }

    function generate() {
      var baseValue = Number(baseField.value);
      var stepCount = Number(stepsField.value);
      var values = spacingScale(baseValue, stepCount);
      if (values.length === 0) {
        result.textContent = 'Enter a base spacing above 0 and a step count from 1 to 12.';
        if (status) { status.textContent = ''; }
        renderVisual([]);
        renderPreview([]);
        return;
      }
      result.textContent = spacingCss(baseValue, stepCount);
      if (status) { status.textContent = 'Scale made: ' + spacingList(baseValue, stepCount) + '.'; }
      renderVisual(values);
      renderPreview(values);
    }

    function loadExample() {
      baseField.value = '8';
      stepsField.value = '6';
      generate();
      if (status) { status.textContent = 'Example loaded: base 8, 6 steps. Scale: 8px, 16px, 24px, 32px, 40px, 48px.'; }
    }

    function clearAll() {
      baseField.value = '8';
      stepsField.value = '6';
      result.textContent = 'Pick a base size and step count to make a spacing scale.';
      if (status) { status.textContent = ''; }
      renderVisual([]);
      renderPreview([]);
    }

    baseField.addEventListener('input', generate);
    stepsField.addEventListener('input', generate);

    root.querySelector('#spacing-scale-generator-example').addEventListener('click', loadExample);

    root.querySelector('#spacing-scale-generator-copy').addEventListener('click', function () {
      var line = result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#spacing-scale-generator-download').addEventListener('click', function () {
      var code = result.textContent;
      if (!code || code.indexOf(':root') !== 0) {
        if (status) { status.textContent = 'Make a scale first, then download the result.'; }
        return;
      }
      var blob = new Blob([code], { type: 'text/css' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'spacing-scale.css');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#spacing-scale-generator-clear').addEventListener('click', clearAll);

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
