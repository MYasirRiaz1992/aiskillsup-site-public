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

  function rgbToHsl(r, g, b) {
    var rn = r / 255;
    var gn = g / 255;
    var bn = b / 255;
    var max = Math.max(rn, gn, bn);
    var min = Math.min(rn, gn, bn);
    var h = 0;
    var s = 0;
    var l = (max + min) / 2;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) { h = (gn - bn) / d + (gn < bn ? 6 : 0); }
      else if (max === gn) { h = (bn - rn) / d + 2; }
      else { h = (rn - gn) / d + 4; }
      h = h * 60;
    }
    return { h: h, s: s * 100, l: l * 100 };
  }

  function hslToRgb(h, s, l) {
    var hn = ((h % 360) + 360) % 360 / 360;
    var sn = s / 100;
    var ln = l / 100;
    var r = 0;
    var g = 0;
    var b = 0;
    if (sn === 0) {
      r = ln;
      g = ln;
      b = ln;
    } else {
      var q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
      var p = 2 * ln - q;
      var tc = [hn + 1 / 3, hn, hn - 1 / 3];
      var out = [];
      for (var i = 0; i < 3; i++) {
        var t = tc[i];
        if (t < 0) { t += 1; }
        if (t > 1) { t -= 1; }
        var c = 0;
        if (t < 1 / 6) { c = p + (q - p) * 6 * t; }
        else if (t < 1 / 2) { c = q; }
        else if (t < 2 / 3) { c = p + (q - p) * (2 / 3 - t) * 6; }
        else { c = p; }
        out.push(c);
      }
      r = out[0];
      g = out[1];
      b = out[2];
    }
    return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
  }

  function hexToHsl(hex) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    return rgbToHsl(rgb.r, rgb.g, rgb.b);
  }

  function hslToHex(h, s, l) {
    var rgb = hslToRgb(h, s, l);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  }

  function shiftHue(hex, degrees) {
    var clean = normalizeHex(hex);
    if (!clean) { return ''; }
    var hsl = hexToHsl(clean);
    if (!hsl) { return ''; }
    var newHue = ((hsl.h + degrees) % 360 + 360) % 360;
    return hslToHex(newHue, hsl.s, hsl.l);
  }

  function analogous(hex) {
    var clean = normalizeHex(hex);
    if (!clean) { return []; }
    return [shiftHue(clean, -30), shiftHue(clean, 30)];
  }

  function resultSummary(hex) {
    var clean = normalizeHex(hex);
    if (!clean) { return ''; }
    var pair = analogous(clean);
    var hsl = hexToHsl(clean);
    var hueMinus = ((Math.round(hsl.h) - 30) % 360 + 360) % 360;
    var huePlus = (Math.round(hsl.h) + 30) % 360;
    return 'Your colour ' + clean + ' has hue ' + Math.round(hsl.h) + ' degrees. Its analogous colours are ' + pair[0] + ' at hue ' + hueMinus + ' degrees and ' + pair[1] + ' at hue ' + huePlus + ' degrees, 30 degrees each way on the colour wheel.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { normalizeHex: normalizeHex, isValidHex: isValidHex, hexToRgb: hexToRgb, rgbToHex: rgbToHex, rgbToHsl: rgbToHsl, hslToRgb: hslToRgb, hexToHsl: hexToHsl, hslToHex: hslToHex, shiftHue: shiftHue, analogous: analogous, resultSummary: resultSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="analogous-color-finder"]');
    if (!root) { return; }
    var colorField = root.querySelector('#analogous-color-finder-color');
    var hexField = root.querySelector('#analogous-color-finder-hex');
    var result = root.querySelector('#analogous-color-finder-result');
    var status = root.querySelector('#analogous-color-finder-status');
    var visual = root.querySelector('#analogous-color-finder-visual');
    if (!colorField || !hexField || !result) { return; }

    var lastSummary = '';

    function renderVisual(clean, pair) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!clean) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a valid hex colour to see the swatches.';
        visual.appendChild(emptyLine);
        return;
      }
      var rows = [
        { label: 'Analogous colour, hue minus 30', value: pair[0] },
        { label: 'Your colour', value: clean },
        { label: 'Analogous colour, hue plus 30', value: pair[1] }
      ];
      for (var i = 0; i < rows.length; i++) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = rows[i].label + ': ' + rows[i].value;
        row.appendChild(label);
        var swatch = document.createElement('div');
        swatch.className = 'analogous-color-finder-swatch';
        swatch.style.backgroundColor = rows[i].value;
        swatch.setAttribute('role', 'img');
        swatch.setAttribute('aria-label', rows[i].label + ' ' + rows[i].value);
        row.appendChild(swatch);
        visual.appendChild(row);
      }
    }

    function compute() {
      var clean = normalizeHex(hexField.value);
      if (!clean) {
        result.textContent = 'Type a valid hex colour, for example #ff0000. Use 6 hex digits, with or without the # sign.';
        lastSummary = '';
        renderVisual('', []);
        return;
      }
      if (colorField.value !== clean) { colorField.value = clean; }
      var pair = analogous(clean);
      lastSummary = resultSummary(clean);
      result.textContent = lastSummary;
      renderVisual(clean, pair);
    }

    function loadExample() {
      hexField.value = '#ff0000';
      colorField.value = '#ff0000';
      compute();
      if (status) { status.textContent = 'Example loaded. Red #ff0000 has the analogous colours #ff0080 and #ff8000.'; }
    }

    function clearAll() {
      hexField.value = '#ff0000';
      colorField.value = '#ff0000';
      lastSummary = '';
      result.textContent = 'Type a hex colour to find its analogous colours.';
      if (status) { status.textContent = ''; }
      renderVisual('', []);
    }

    hexField.addEventListener('input', compute);
    colorField.addEventListener('input', function () {
      hexField.value = colorField.value;
      compute();
    });

    root.querySelector('#analogous-color-finder-example').addEventListener('click', loadExample);

    root.querySelector('#analogous-color-finder-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#analogous-color-finder-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'analogous-color-finder-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#analogous-color-finder-clear').addEventListener('click', clearAll);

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
