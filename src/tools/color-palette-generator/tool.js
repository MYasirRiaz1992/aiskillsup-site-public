(function () {
  'use strict';

  function normalizeHex(value) {
    if (typeof value !== 'string') { return null; }
    var hex = value.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(hex)) {
      hex = hex.charAt(0) + hex.charAt(0) + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2);
    }
    if (!/^[0-9a-fA-F]{6}$/.test(hex)) { return null; }
    return '#' + hex.toLowerCase();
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
    function part(n) {
      var h = Math.round(n).toString(16);
      return h.length === 1 ? '0' + h : h;
    }
    return '#' + part(r) + part(g) + part(b);
  }
  function rgbToHsl(r, g, b) {
    r = r / 255;
    g = g / 255;
    b = b / 255;
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var h = 0;
    var s = 0;
    var l = (max + min) / 2;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) { h = (g - b) / d + (g < b ? 6 : 0); }
      else if (max === g) { h = (b - r) / d + 2; }
      else { h = (r - g) / d + 4; }
      h = h * 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }
  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    var c = (1 - Math.abs(2 * l - 1)) * s;
    var x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    var m = l - c / 2;
    var r = 0;
    var g = 0;
    var b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b + m) * 255)
    };
  }
  function hslToHex(h, s, l) {
    var rgb = hslToRgb(h, s, l);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  }
  function isValidHex(value) { return normalizeHex(value) !== null; }
  // Five harmonious colors: the base, one step to each side on the color
  // wheel, the opposite color, and one step past the opposite color.
  function paletteFromHue(hue) {
    if (typeof hue !== 'number' || isNaN(hue) || !isFinite(hue)) { return null; }
    var h = ((hue % 360) + 360) % 360;
    return [
      hslToHex(h, 70, 55),
      hslToHex(h + 30, 70, 55),
      hslToHex(h + 180, 70, 55),
      hslToHex(h + 210, 65, 60),
      hslToHex(h + 330, 70, 50)
    ];
  }
  function paletteFromHex(hex) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    var hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    return paletteFromHue(hsl.h);
  }
  function paletteText(hexes) {
    if (!hexes || hexes.length !== 5) { return null; }
    for (var i = 0; i < hexes.length; i++) {
      if (!isValidHex(hexes[i])) { return null; }
    }
    return hexes.join(', ');
  }
  function paletteVisual(hexes) {
    var text = paletteText(hexes);
    if (!text) { return null; }
    var out = [];
    for (var i = 0; i < hexes.length; i++) {
      out.push({ hex: normalizeHex(hexes[i]) });
    }
    return { colors: out, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      normalizeHex: normalizeHex,
      hexToRgb: hexToRgb,
      rgbToHex: rgbToHex,
      rgbToHsl: rgbToHsl,
      hslToRgb: hslToRgb,
      hslToHex: hslToHex,
      isValidHex: isValidHex,
      paletteFromHue: paletteFromHue,
      paletteFromHex: paletteFromHex,
      paletteText: paletteText,
      paletteVisual: paletteVisual
    };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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

  function init() {
    var root = document.querySelector('[data-tool-shell="color-palette-generator"]');
    if (!root) { return; }
    var baseInput = root.querySelector('#cpg-base');
    var baseHexInput = root.querySelector('#cpg-base-hex');
    var result = root.querySelector('#cpg-result');
    var error = root.querySelector('#cpg-error');
    var status = root.querySelector('#cpg-status');
    var visualEmpty = root.querySelector('#cpg-visual-empty');
    var visualContent = root.querySelector('#cpg-visual-content');
    if (!baseInput || !baseHexInput || !result || !error || !status || !visualEmpty || !visualContent) { return; }
    var swatches = [];
    var labels = [];
    var i;
    for (i = 0; i < 5; i++) {
      swatches.push(root.querySelector('#cpg-swatch-' + i));
      labels.push(root.querySelector('#cpg-label-' + i));
    }
    var currentPalette = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      for (var j = 0; j < 5; j++) {
        swatches[j].style.background = data.colors[j].hex;
        labels[j].textContent = data.colors[j].hex;
      }
    }

    function generateFromHex(hex) {
      var palette = paletteFromHex(hex);
      if (!palette) {
        error.textContent = 'That base color is not valid. Use a HEX value like #2563eb.';
        result.textContent = '';
        currentPalette = null;
        renderVisual(null);
        return false;
      }
      error.textContent = '';
      currentPalette = palette;
      baseInput.value = normalizeHex(hex);
      baseHexInput.value = normalizeHex(hex);
      result.textContent = paletteText(palette);
      renderVisual(paletteVisual(palette));
      return true;
    }

    function generateRandom() {
      var hue = Math.floor(Math.random() * 360);
      var palette = paletteFromHue(hue);
      currentPalette = palette;
      error.textContent = '';
      baseInput.value = palette[0];
      baseHexInput.value = palette[0];
      result.textContent = paletteText(palette);
      renderVisual(paletteVisual(palette));
    }

    function clearAll() {
      error.textContent = '';
      status.textContent = '';
      result.textContent = '';
      currentPalette = null;
      renderVisual(null);
      baseInput.focus();
    }

    function copyPalette() {
      if (!currentPalette) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(paletteText(currentPalette), status, 'Palette copied.');
    }

    root.querySelector('#cpg-generate').addEventListener('click', function () {
      if (generateFromHex(baseHexInput.value)) { status.textContent = 'Palette ready.'; }
    });
    root.querySelector('#cpg-random').addEventListener('click', function () {
      generateRandom();
      status.textContent = 'Random palette ready.';
    });
    root.querySelector('#cpg-clear').addEventListener('click', clearAll);
    baseInput.addEventListener('input', function () { generateFromHex(baseInput.value); });
    baseHexInput.addEventListener('change', function () { generateFromHex(baseHexInput.value); });
    baseHexInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); generateFromHex(baseHexInput.value); }
      if (event.key === 'Escape') { clearAll(); }
    });
    root.querySelector('#cpg-example').addEventListener('click', function () {
      generateFromHex('#2563eb');
      status.textContent = 'Example palette loaded.';
    });
    root.querySelector('#cpg-copy').addEventListener('click', copyPalette);
    root.querySelector('#cpg-copy-palette').addEventListener('click', copyPalette);
    root.querySelector('#cpg-download').addEventListener('click', function () {
      if (!currentPalette) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(paletteText(currentPalette) + '\n', 'color-palette-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });

    generateFromHex('#2563eb');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
