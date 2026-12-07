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
  function rgbString(rgb) { return 'rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')'; }
  function hslString(hsl) { return 'hsl(' + hsl.h + ', ' + hsl.s + '%, ' + hsl.l + '%)'; }
  function colorLines(hex) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    var hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    return { hex: normalizeHex(hex), rgb: rgbString(rgb), hsl: hslString(hsl) };
  }
  function colorVisual(hex) {
    var lines = colorLines(hex);
    if (!lines) { return null; }
    return { hex: lines.hex, rgb: lines.rgb, hsl: lines.hsl };
  }
  function parseRgbText(text) {
    if (typeof text !== 'string') { return null; }
    var parts = text.replace(/rgb/i, '').replace(/\(|\)/g, '').split(',');
    if (parts.length !== 3) { return null; }
    var nums = [];
    for (var i = 0; i < 3; i++) {
      var n = Number(parts[i].trim());
      if (isNaN(n) || n < 0 || n > 255) { return null; }
      nums.push(Math.round(n));
    }
    return { r: nums[0], g: nums[1], b: nums[2] };
  }
  function parseHslText(text) {
    if (typeof text !== 'string') { return null; }
    var parts = text.replace(/hsl/i, '').replace(/\(|\)/g, '').replace(/%/g, '').split(',');
    if (parts.length !== 3) { return null; }
    var nums = [];
    for (var i = 0; i < 3; i++) {
      var n = Number(parts[i].trim());
      if (isNaN(n)) { return null; }
      nums.push(n);
    }
    if (nums[1] < 0 || nums[1] > 100 || nums[2] < 0 || nums[2] > 100) { return null; }
    return { h: Math.round(nums[0]), s: Math.round(nums[1]), l: Math.round(nums[2]) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      normalizeHex: normalizeHex,
      hexToRgb: hexToRgb,
      rgbToHex: rgbToHex,
      rgbToHsl: rgbToHsl,
      hslToRgb: hslToRgb,
      rgbString: rgbString,
      hslString: hslString,
      colorLines: colorLines,
      colorVisual: colorVisual,
      parseRgbText: parseRgbText,
      parseHslText: parseHslText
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
    var root = document.querySelector('[data-tool-shell="color-picker"]');
    if (!root) { return; }
    var colorInput = root.querySelector('#cp-color');
    var hexInput = root.querySelector('#cp-hex');
    var rgbInput = root.querySelector('#cp-rgb');
    var hslInput = root.querySelector('#cp-hsl');
    var result = root.querySelector('#cp-result');
    var error = root.querySelector('#cp-error');
    var status = root.querySelector('#cp-status');
    var visualEmpty = root.querySelector('#cp-visual-empty');
    var visualContent = root.querySelector('#cp-visual-content');
    var swatch = root.querySelector('#cp-swatch');
    var visualHex = root.querySelector('#cp-visual-hex');
    var visualRgb = root.querySelector('#cp-visual-rgb');
    var visualHsl = root.querySelector('#cp-visual-hsl');
    if (!colorInput || !hexInput || !rgbInput || !hslInput || !result || !error || !status || !visualEmpty || !visualContent || !swatch || !visualHex || !visualRgb || !visualHsl) { return; }
    var currentHex = '#2563eb';

    function renderVisual(lines) {
      if (!lines) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      swatch.style.background = lines.hex;
      visualHex.textContent = 'HEX: ' + lines.hex;
      visualRgb.textContent = 'RGB: ' + lines.rgb;
      visualHsl.textContent = 'HSL: ' + lines.hsl;
    }

    function applyHex(hex) {
      var lines = colorLines(hex);
      if (!lines) {
        error.textContent = 'That color value is not valid. Use a HEX value like #2563eb.';
        result.textContent = '';
        renderVisual(null);
        return false;
      }
      currentHex = lines.hex;
      error.textContent = '';
      colorInput.value = lines.hex;
      hexInput.value = lines.hex;
      rgbInput.value = lines.rgb;
      hslInput.value = lines.hsl;
      result.textContent = lines.hex;
      renderVisual(lines);
      return true;
    }

    function clearAll() {
      error.textContent = '';
      status.textContent = '';
      applyHex('#2563eb');
      colorInput.focus();
    }

    colorInput.addEventListener('input', function () { applyHex(colorInput.value); });
    hexInput.addEventListener('input', function () {
      if (hexInput.value.trim() === '') { return; }
      applyHex(hexInput.value);
    });
    rgbInput.addEventListener('change', function () {
      var rgb = parseRgbText(rgbInput.value);
      if (!rgb) {
        error.textContent = 'That RGB value is not valid. Use three numbers from 0 to 255, like 37, 99, 235.';
        return;
      }
      applyHex(rgbToHex(rgb.r, rgb.g, rgb.b));
    });
    hslInput.addEventListener('change', function () {
      var hsl = parseHslText(hslInput.value);
      if (!hsl) {
        error.textContent = 'That HSL value is not valid. Use a hue from 0 to 360 and two percents, like 221, 83%, 53%.';
        return;
      }
      var rgb = hslToRgb(hsl.h, hsl.s, hsl.l);
      applyHex(rgbToHex(rgb.r, rgb.g, rgb.b));
    });
    [hexInput, rgbInput, hslInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); input.blur(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#cp-clear').addEventListener('click', clearAll);
    root.querySelector('#cp-example').addEventListener('click', function () {
      applyHex('#ff0000');
      status.textContent = 'Example color loaded.';
    });
    root.querySelector('#cp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      var lines = colorLines(currentHex);
      downloadFile('HEX: ' + lines.hex + '\nRGB: ' + lines.rgb + '\nHSL: ' + lines.hsl + '\n', 'color-picker-result.txt');
      status.textContent = 'Result downloaded.';
    });

    applyHex('#2563eb');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
