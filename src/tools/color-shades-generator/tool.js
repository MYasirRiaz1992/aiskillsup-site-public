(function () {
  'use strict';

  var SHADE_FACTORS = [0.8, 0.6, 0.4, 0.2, 0];

  function clampByte(value) {
    var n = Math.round(Number(value) || 0);
    if (n < 0) { return 0; }
    if (n > 255) { return 255; }
    return n;
  }

  function padHex(value) {
    var text = clampByte(value).toString(16);
    return text.length === 1 ? '0' + text : text;
  }

  function hexToRgb(hex) {
    if (typeof hex !== 'string') { return null; }
    var clean = hex.replace(/^\s+|\s+$/g, '').replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(clean)) {
      clean = clean.charAt(0) + clean.charAt(0) + clean.charAt(1) + clean.charAt(1) + clean.charAt(2) + clean.charAt(2);
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) { return null; }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    if (typeof r === 'object' && r !== null) {
      return '#' + padHex(r.r) + padHex(r.g) + padHex(r.b);
    }
    return '#' + padHex(r) + padHex(g) + padHex(b);
  }

  function shade(hex, factor) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    var f = Math.min(1, Math.max(0, Number(factor) || 0));
    return rgbToHex(
      Math.round(rgb.r * f),
      Math.round(rgb.g * f),
      Math.round(rgb.b * f)
    );
  }

  function shades(hex) {
    var out = [];
    for (var i = 0; i < SHADE_FACTORS.length; i++) {
      out.push(shade(hex, SHADE_FACTORS[i]));
    }
    return out;
  }

  function resultText(hex) {
    var list = shades(hex);
    if (!list[0]) { return ''; }
    var lines = ['Base colour: ' + rgbToHex(hexToRgb(hex)), '5 darker shades:'];
    for (var i = 0; i < list.length; i++) {
      lines.push((i + 1) + '. ' + list[i] + ' (factor ' + SHADE_FACTORS[i] + ')');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hexToRgb: hexToRgb, rgbToHex: rgbToHex, shade: shade, shades: shades, resultText: resultText, shadeFactors: SHADE_FACTORS };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="color-shades-generator"]');
    if (!root) { return; }
    var picker = root.querySelector('#color-shades-generator-picker');
    var hexField = root.querySelector('#color-shades-generator-hex');
    var result = root.querySelector('#color-shades-generator-result');
    var status = root.querySelector('#color-shades-generator-status');
    var visual = root.querySelector('#color-shades-generator-visual');
    if (!picker || !hexField || !result) { return; }

    var lastSummary = '';

    function renderVisual(list) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!list || !list[0]) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a colour to see the shades.';
        visual.appendChild(emptyLine);
        return;
      }
      for (var i = 0; i < list.length; i++) {
        var swatch = document.createElement('div');
        swatch.className = 'color-shades-generator-swatch';
        swatch.style.backgroundColor = list[i];
        swatch.setAttribute('role', 'img');
        swatch.setAttribute('aria-label', 'Shade swatch for ' + list[i]);
        visual.appendChild(swatch);
        var label = document.createElement('p');
        label.textContent = 'Shade ' + (i + 1) + ': ' + list[i];
        visual.appendChild(label);
        var track = document.createElement('div');
        track.className = 'color-shades-generator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'color-shades-generator-visual-bar';
        fill.style.width = (SHADE_FACTORS[i] * 100) + '%';
        track.appendChild(fill);
        visual.appendChild(track);
      }
    }

    function generate() {
      var list = shades(hexField.value);
      if (!list[0]) {
        result.textContent = 'That is not a valid hex colour. Type a hex colour such as #ff0000.';
        lastSummary = '';
        renderVisual(null);
        return;
      }
      picker.value = rgbToHex(hexToRgb(hexField.value));
      lastSummary = resultText(hexField.value);
      result.textContent = lastSummary;
      renderVisual(list);
    }

    function loadSample() {
      picker.value = '#ff0000';
      hexField.value = '#ff0000';
      generate();
      if (status) { status.textContent = 'Example loaded: red, #ff0000.'; }
    }

    function clearAll() {
      picker.value = '#ff0000';
      hexField.value = '';
      lastSummary = '';
      result.textContent = 'Pick a colour to see its 5 darker shades.';
      if (status) { status.textContent = ''; }
      renderVisual(null);
    }

    picker.addEventListener('input', function () {
      hexField.value = picker.value;
      generate();
    });

    hexField.addEventListener('input', generate);

    root.querySelector('#color-shades-generator-example').addEventListener('click', loadSample);

    root.querySelector('#color-shades-generator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#color-shades-generator-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Pick a colour first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'color-shades-generator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#color-shades-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    generate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
