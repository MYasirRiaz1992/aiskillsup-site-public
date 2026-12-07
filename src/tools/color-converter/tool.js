(function () {
  'use strict';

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

  function rgbToHsl(r, g, b) {
    var rgb = typeof r === 'object' && r !== null ? r : { r: r, g: g, b: b };
    var red = rgb.r / 255;
    var green = rgb.g / 255;
    var blue = rgb.b / 255;
    var max = Math.max(red, green, blue);
    var min = Math.min(red, green, blue);
    var light = (max + min) / 2;
    var hue = 0;
    var sat = 0;
    if (max !== min) {
      var range = max - min;
      sat = light > 0.5 ? range / (2 - max - min) : range / (max + min);
      if (max === red) {
        hue = (green - blue) / range + (green < blue ? 6 : 0);
      } else if (max === green) {
        hue = (blue - red) / range + 2;
      } else {
        hue = (red - green) / range + 4;
      }
      hue = hue * 60;
    }
    return { h: Math.round(hue), s: Math.round(sat * 100), l: Math.round(light * 100) };
  }

  function hslToRgb(h, s, l) {
    var hsl = typeof h === 'object' && h !== null ? h : { h: h, s: s, l: l };
    var hue = ((Number(hsl.h) || 0) % 360 + 360) % 360 / 360;
    var sat = Math.min(100, Math.max(0, Number(hsl.s) || 0)) / 100;
    var light = Math.min(100, Math.max(0, Number(hsl.l) || 0)) / 100;
    var red;
    var green;
    var blue;
    if (sat === 0) {
      red = light;
      green = light;
      blue = light;
    } else {
      var second = light < 0.5 ? light * (1 + sat) : light + sat - light * sat;
      var first = 2 * light - second;
      var hueToRgb = function (p, q, t) {
        if (t < 0) { t += 1; }
        if (t > 1) { t -= 1; }
        if (t < 1 / 6) { return p + (q - p) * 6 * t; }
        if (t < 1 / 2) { return q; }
        if (t < 2 / 3) { return p + (q - p) * (2 / 3 - t) * 6; }
        return p;
      };
      red = hueToRgb(first, second, hue + 1 / 3);
      green = hueToRgb(first, second, hue);
      blue = hueToRgb(first, second, hue - 1 / 3);
    }
    return { r: Math.round(red * 255), g: Math.round(green * 255), b: Math.round(blue * 255) };
  }

  function rgbToHsv(r, g, b) {
    var rgb = typeof r === 'object' && r !== null ? r : { r: r, g: g, b: b };
    var red = rgb.r / 255;
    var green = rgb.g / 255;
    var blue = rgb.b / 255;
    var max = Math.max(red, green, blue);
    var min = Math.min(red, green, blue);
    var range = max - min;
    var hue = 0;
    if (range !== 0) {
      if (max === red) {
        hue = (green - blue) / range + (green < blue ? 6 : 0);
      } else if (max === green) {
        hue = (blue - red) / range + 2;
      } else {
        hue = (red - green) / range + 4;
      }
      hue = hue * 60;
    }
    var sat = max === 0 ? 0 : range / max;
    return { h: Math.round(hue), s: Math.round(sat * 100), v: Math.round(max * 100) };
  }

  function hsvToRgb(h, s, v) {
    var hsv = typeof h === 'object' && h !== null ? h : { h: h, s: s, v: v };
    var hue = ((Number(hsv.h) || 0) % 360 + 360) % 360;
    var sat = Math.min(100, Math.max(0, Number(hsv.s) || 0)) / 100;
    var val = Math.min(100, Math.max(0, Number(hsv.v) || 0)) / 100;
    var c = val * sat;
    var x = c * (1 - Math.abs((hue / 60) % 2 - 1));
    var m = val - c;
    var red = 0;
    var green = 0;
    var blue = 0;
    if (hue < 60) { red = c; green = x; blue = 0; }
    else if (hue < 120) { red = x; green = c; blue = 0; }
    else if (hue < 180) { red = 0; green = c; blue = x; }
    else if (hue < 240) { red = 0; green = x; blue = c; }
    else if (hue < 300) { red = x; green = 0; blue = c; }
    else { red = c; green = 0; blue = x; }
    return { r: Math.round((red + m) * 255), g: Math.round((green + m) * 255), b: Math.round((blue + m) * 255) };
  }

  function convertAll(hex) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    var hsl = rgbToHsl(rgb);
    var hsv = rgbToHsv(rgb);
    var hexOut = rgbToHex(rgb);
    return {
      hex: hexOut,
      rgb: rgb,
      rgbText: 'rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')',
      hsl: hsl,
      hslText: 'hsl(' + hsl.h + ', ' + hsl.s + '%, ' + hsl.l + '%)',
      hsv: hsv,
      hsvText: 'hsv(' + hsv.h + ', ' + hsv.s + '%, ' + hsv.v + '%)'
    };
  }

  function resultText(hex) {
    var data = convertAll(hex);
    if (!data) { return ''; }
    return 'Hex: ' + data.hex + '\nRGB: ' + data.rgbText + '\nHSL: ' + data.hslText + '\nHSV: ' + data.hsvText;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hexToRgb: hexToRgb, rgbToHex: rgbToHex, rgbToHsl: rgbToHsl, hslToRgb: hslToRgb, rgbToHsv: rgbToHsv, hsvToRgb: hsvToRgb, convertAll: convertAll, resultText: resultText };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="color-converter"]');
    if (!root) { return; }
    var picker = root.querySelector('#color-converter-picker');
    var hexField = root.querySelector('#color-converter-hex');
    var result = root.querySelector('#color-converter-result');
    var status = root.querySelector('#color-converter-status');
    var visual = root.querySelector('#color-converter-visual');
    if (!picker || !hexField || !result) { return; }

    var lastSummary = '';

    function renderVisual(data) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!data) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a colour to see the colour bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var swatch = document.createElement('div');
      swatch.className = 'color-converter-swatch';
      swatch.style.backgroundColor = data.hex;
      swatch.setAttribute('role', 'img');
      swatch.setAttribute('aria-label', 'Colour swatch for ' + data.hex);
      visual.appendChild(swatch);
      var bars = [
        { label: 'Red', value: data.rgb.r, percent: data.rgb.r / 255 * 100 },
        { label: 'Green', value: data.rgb.g, percent: data.rgb.g / 255 * 100 },
        { label: 'Blue', value: data.rgb.b, percent: data.rgb.b / 255 * 100 },
        { label: 'Hue', value: data.hsl.h + ' degrees', percent: data.hsl.h / 360 * 100 },
        { label: 'Saturation', value: data.hsl.s + '%', percent: data.hsl.s },
        { label: 'Lightness', value: data.hsl.l + '%', percent: data.hsl.l }
      ];
      for (var i = 0; i < bars.length; i++) {
        var bar = bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'color-converter-visual-track';
        var fill = document.createElement('div');
        fill.className = 'color-converter-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function convert() {
      var data = convertAll(hexField.value);
      if (!data) {
        result.textContent = 'That is not a valid hex colour. Type a hex colour such as #ff0000.';
        lastSummary = '';
        renderVisual(null);
        return;
      }
      picker.value = data.hex;
      lastSummary = resultText(data.hex);
      result.textContent = lastSummary;
      renderVisual(data);
    }

    function loadSample() {
      picker.value = '#ff0000';
      hexField.value = '#ff0000';
      convert();
      if (status) { status.textContent = 'Example loaded: red, #ff0000.'; }
    }

    function clearAll() {
      picker.value = '#ff0000';
      hexField.value = '';
      lastSummary = '';
      result.textContent = 'Pick a colour to see it in hex, rgb, hsl and hsv.';
      if (status) { status.textContent = ''; }
      renderVisual(null);
    }

    picker.addEventListener('input', function () {
      hexField.value = picker.value;
      convert();
    });

    hexField.addEventListener('input', convert);

    root.querySelector('#color-converter-example').addEventListener('click', loadSample);

    root.querySelector('#color-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#color-converter-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Pick a colour first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'color-converter-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#color-converter-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    convert();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
