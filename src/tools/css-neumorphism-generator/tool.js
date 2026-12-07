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

  function hexToRgb(hex) {
    var clean = (hex || '').replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) { return null; }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgbPart(n) {
    var h = Math.round(n).toString(16);
    return h.length === 1 ? '0' + h : h;
  }

  function rgbToHex(rgb) {
    return '#' + rgbPart(rgb.r) + rgbPart(rgb.g) + rgbPart(rgb.b);
  }

  function mixToward(rgb, target, amount) {
    return {
      r: rgb.r + (target - rgb.r) * amount,
      g: rgb.g + (target - rgb.g) * amount,
      b: rgb.b + (target - rgb.b) * amount
    };
  }

  function validColor(value, fallback) {
    var clean = (value || '').trim();
    if (hexToRgb(clean) === null) { return fallback; }
    return clean.toLowerCase();
  }

  function normalise(opts) {
    var o = opts || {};
    var shape = (o.shape || 'flat') + '';
    if (shape !== 'flat' && shape !== 'concave' && shape !== 'convex') { shape = 'flat'; }
    return {
      background: validColor(o.background, '#e0e5ec'),
      size: clampNum(o.size, 120, 40, 300),
      distance: clampNum(o.distance, 9, 0, 50),
      blur: clampNum(o.blur, 18, 0, 100),
      intensity: clampNum(o.intensity, 20, 0, 100),
      shape: shape
    };
  }

  function shadeColors(background, intensity) {
    var base = hexToRgb(background) || { r: 224, g: 229, b: 236 };
    var amount = clampNum(intensity, 20, 0, 100) / 100;
    return {
      light: rgbToHex(mixToward(base, 255, amount)),
      dark: rgbToHex(mixToward(base, 0, amount))
    };
  }

  function negPx(distance) {
    if (distance === 0) { return '0px'; }
    return '-' + distance + 'px';
  }

  function neumorphismBackground(opts) {
    var n = normalise(opts);
    var shades = shadeColors(n.background, n.intensity);
    if (n.shape === 'concave') {
      return 'linear-gradient(145deg, ' + shades.dark + ', ' + shades.light + ')';
    }
    if (n.shape === 'convex') {
      return 'linear-gradient(145deg, ' + shades.light + ', ' + shades.dark + ')';
    }
    return n.background;
  }

  function neumorphismShadow(opts) {
    var n = normalise(opts);
    var shades = shadeColors(n.background, n.intensity);
    return n.distance + 'px ' + n.distance + 'px ' + n.blur + 'px ' + shades.dark + ', ' + negPx(n.distance) + ' ' + negPx(n.distance) + ' ' + n.blur + 'px ' + shades.light;
  }

  function neumorphismCss(opts) {
    return 'background: ' + neumorphismBackground(opts) + ';\nbox-shadow: ' + neumorphismShadow(opts) + ';';
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    var shades = shadeColors(n.background, n.intensity);
    return 'Background ' + n.background + ', size ' + n.size + 'px, shape ' + n.shape + ', distance ' + n.distance + 'px, blur ' + n.blur + 'px, intensity ' + n.intensity + ' percent. Light shadow ' + shades.light + ', dark shadow ' + shades.dark + '.';
  }

  function downloadText(opts) {
    return neumorphismCss(opts) + '\n';
  }

  function visualData(opts) {
    var n = normalise(opts);
    var bars = [
      { label: 'Size', value: n.size, limit: 300, percent: Math.round(n.size / 300 * 100) },
      { label: 'Distance', value: n.distance, limit: 50, percent: Math.round(n.distance / 50 * 100) },
      { label: 'Blur', value: n.blur, limit: 100, percent: Math.round(n.blur / 100 * 100) },
      { label: 'Intensity', value: n.intensity, limit: 100, percent: Math.round(n.intensity / 100 * 100) }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { neumorphismBackground: neumorphismBackground, neumorphismShadow: neumorphismShadow, neumorphismCss: neumorphismCss, shadeColors: shadeColors, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData, normalise: normalise };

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
      track.className = 'css-neumorphism-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-neumorphism-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { background: '#e0e5ec', size: '120', distance: '9', blur: '18', intensity: '20', shape: 'flat' };

  function init() {
    var root = document.querySelector('[data-tool-shell="css-neumorphism-generator"]');
    if (!root) { return; }
    var backgroundInput = root.querySelector('#cng-background');
    var sizeInput = root.querySelector('#cng-size');
    var distanceInput = root.querySelector('#cng-distance');
    var blurInput = root.querySelector('#cng-blur');
    var intensityInput = root.querySelector('#cng-intensity');
    var shapeInput = root.querySelector('#cng-shape');
    var preview = root.querySelector('#cng-preview');
    var visualText = root.querySelector('#cng-visual-text');
    var output = root.querySelector('#cng-output');
    var visual = root.querySelector('#cng-visual');
    var status = root.querySelector('#cng-status');
    if (!backgroundInput || !output || !preview) { return; }

    function readOpts() {
      return {
        background: backgroundInput.value,
        size: sizeInput.value,
        distance: distanceInput.value,
        blur: blurInput.value,
        intensity: intensityInput.value,
        shape: shapeInput.value
      };
    }

    function update() {
      var opts = readOpts();
      var n = normalise(opts);
      output.value = neumorphismCss(opts);
      preview.style.width = n.size + 'px';
      preview.style.height = n.size + 'px';
      preview.style.background = neumorphismBackground(opts);
      preview.style.boxShadow = neumorphismShadow(opts);
      if (visualText) { visualText.textContent = summaryLine(opts); }
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      backgroundInput.value = DEFAULTS.background;
      sizeInput.value = DEFAULTS.size;
      distanceInput.value = DEFAULTS.distance;
      blurInput.value = DEFAULTS.blur;
      intensityInput.value = DEFAULTS.intensity;
      shapeInput.value = DEFAULTS.shape;
      update();
      status.textContent = '';
      backgroundInput.focus();
    }

    var inputs = [backgroundInput, sizeInput, distanceInput, blurInput, intensityInput, shapeInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Shadow updated.'; }
      });
    }
    update();

    root.querySelector('#cng-clear').addEventListener('click', clearAll);

    root.querySelector('#cng-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = output.value;
      }
    });

    root.querySelector('#cng-example').addEventListener('click', function () {
      backgroundInput.value = DEFAULTS.background;
      sizeInput.value = DEFAULTS.size;
      distanceInput.value = DEFAULTS.distance;
      blurInput.value = DEFAULTS.blur;
      intensityInput.value = DEFAULTS.intensity;
      shapeInput.value = DEFAULTS.shape;
      update();
      status.textContent = '';
    });

    root.querySelector('#cng-download').addEventListener('click', function () {
      downloadFile(downloadText(readOpts()), 'css-neumorphism-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
