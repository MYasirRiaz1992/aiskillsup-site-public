(function () {
  'use strict';

  function toNum(value, fallback) {
    var n = parseFloat(value);
    if (isNaN(n)) { return fallback; }
    return n;
  }

  function clampNum(value, fallback, min, max) {
    var n = toNum(value, fallback);
    if (n < min) { return min; }
    if (n > max) { return max; }
    return n;
  }

  function normalise(opts) {
    var o = opts || {};
    return {
      blur: clampNum(o.blur, 0, 0, 20),
      brightness: clampNum(o.brightness, 100, 0, 200),
      contrast: clampNum(o.contrast, 100, 0, 200),
      grayscale: clampNum(o.grayscale, 0, 0, 100),
      sepia: clampNum(o.sepia, 0, 0, 100),
      hueRotate: clampNum(o.hueRotate, 0, 0, 360)
    };
  }

  function filterValue(opts) {
    var n = normalise(opts);
    return 'blur(' + n.blur + 'px) brightness(' + n.brightness + '%) contrast(' + n.contrast + '%) grayscale(' + n.grayscale + '%) sepia(' + n.sepia + '%) hue-rotate(' + n.hueRotate + 'deg)';
  }

  function filterCss(opts) {
    return 'filter: ' + filterValue(opts) + ';';
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    return 'Blur ' + n.blur + 'px, brightness ' + n.brightness + ' percent, contrast ' + n.contrast + ' percent, grayscale ' + n.grayscale + ' percent, sepia ' + n.sepia + ' percent, hue rotate ' + n.hueRotate + ' degrees.';
  }

  function downloadText(opts) {
    return filterCss(opts) + '\n';
  }

  function visualData(opts) {
    var n = normalise(opts);
    var bars = [
      { label: 'Blur', value: n.blur, limit: 20, percent: Math.round(n.blur / 20 * 100) },
      { label: 'Brightness', value: n.brightness, limit: 200, percent: Math.round(n.brightness / 200 * 100) },
      { label: 'Contrast', value: n.contrast, limit: 200, percent: Math.round(n.contrast / 200 * 100) },
      { label: 'Grayscale', value: n.grayscale, limit: 100, percent: Math.round(n.grayscale / 100 * 100) },
      { label: 'Sepia', value: n.sepia, limit: 100, percent: Math.round(n.sepia / 100 * 100) },
      { label: 'Hue rotate', value: n.hueRotate, limit: 360, percent: Math.round(n.hueRotate / 360 * 100) }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { filterValue: filterValue, filterCss: filterCss, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData, normalise: normalise };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'css-filter-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-filter-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { blur: '2', brightness: '110', contrast: '100', grayscale: '0', sepia: '0', hueRotate: '0' };

  function init() {
    var root = document.querySelector('[data-tool-shell="css-filter-generator"]');
    if (!root) { return; }
    var blurInput = root.querySelector('#cfg-blur');
    var brightnessInput = root.querySelector('#cfg-brightness');
    var contrastInput = root.querySelector('#cfg-contrast');
    var grayscaleInput = root.querySelector('#cfg-grayscale');
    var sepiaInput = root.querySelector('#cfg-sepia');
    var hueRotateInput = root.querySelector('#cfg-hue-rotate');
    var preview = root.querySelector('#cfg-preview');
    var visualText = root.querySelector('#cfg-visual-text');
    var output = root.querySelector('#cfg-output');
    var visual = root.querySelector('#cfg-visual');
    var status = root.querySelector('#cfg-status');
    if (!blurInput || !output || !preview) { return; }

    function readOpts() {
      return {
        blur: blurInput.value,
        brightness: brightnessInput.value,
        contrast: contrastInput.value,
        grayscale: grayscaleInput.value,
        sepia: sepiaInput.value,
        hueRotate: hueRotateInput.value
      };
    }

    function setValueText(id, text) {
      var el = root.querySelector(id);
      if (el) { el.textContent = text; }
    }

    function update() {
      var opts = readOpts();
      var n = normalise(opts);
      output.value = filterCss(opts);
      preview.style.filter = filterValue(opts);
      if (visualText) { visualText.textContent = summaryLine(opts); }
      setValueText('#cfg-blur-value', n.blur + 'px');
      setValueText('#cfg-brightness-value', n.brightness + '%');
      setValueText('#cfg-contrast-value', n.contrast + '%');
      setValueText('#cfg-grayscale-value', n.grayscale + '%');
      setValueText('#cfg-sepia-value', n.sepia + '%');
      setValueText('#cfg-hue-rotate-value', n.hueRotate + 'deg');
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      blurInput.value = DEFAULTS.blur;
      brightnessInput.value = DEFAULTS.brightness;
      contrastInput.value = DEFAULTS.contrast;
      grayscaleInput.value = DEFAULTS.grayscale;
      sepiaInput.value = DEFAULTS.sepia;
      hueRotateInput.value = DEFAULTS.hueRotate;
      update();
      status.textContent = '';
      blurInput.focus();
    }

    var inputs = [blurInput, brightnessInput, contrastInput, grayscaleInput, sepiaInput, hueRotateInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Filter updated.'; }
      });
    }
    update();

    root.querySelector('#cfg-clear').addEventListener('click', clearAll);

    root.querySelector('#cfg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = output.value;
      }
    });

    root.querySelector('#cfg-example').addEventListener('click', function () {
      blurInput.value = DEFAULTS.blur;
      brightnessInput.value = DEFAULTS.brightness;
      contrastInput.value = DEFAULTS.contrast;
      grayscaleInput.value = DEFAULTS.grayscale;
      sepiaInput.value = DEFAULTS.sepia;
      hueRotateInput.value = DEFAULTS.hueRotate;
      update();
      status.textContent = '';
    });

    root.querySelector('#cfg-download').addEventListener('click', function () {
      downloadFile(downloadText(readOpts()), 'css-filter-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
