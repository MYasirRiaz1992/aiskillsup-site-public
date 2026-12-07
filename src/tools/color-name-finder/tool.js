(function () {
  'use strict';

  var COLOR_NAMES = [
    { name: 'Red', hex: '#FF0000' },
    { name: 'Blue', hex: '#0000FF' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Black', hex: '#000000' },
    { name: 'Lime', hex: '#00FF00' },
    { name: 'Yellow', hex: '#FFFF00' },
    { name: 'Orange', hex: '#FFA500' },
    { name: 'Green', hex: '#008000' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Teal', hex: '#008080' },
    { name: 'Maroon', hex: '#800000' },
    { name: 'Purple', hex: '#800080' },
    { name: 'Pink', hex: '#FFC0CB' },
    { name: 'Coral', hex: '#FF7F50' },
    { name: 'Gold', hex: '#FFD700' },
    { name: 'Silver', hex: '#C0C0C0' },
    { name: 'Gray', hex: '#808080' },
    { name: 'Brown', hex: '#A52A2A' },
    { name: 'Cyan', hex: '#00FFFF' },
    { name: 'Salmon', hex: '#FA8072' },
    { name: 'Khaki', hex: '#F0E68C' },
    { name: 'Lavender', hex: '#E6E6FA' },
    { name: 'Indigo', hex: '#4B0082' },
    { name: 'Violet', hex: '#EE82EE' },
    { name: 'Turquoise', hex: '#40E0D0' },
    { name: 'Olive', hex: '#808000' },
    { name: 'Crimson', hex: '#DC143C' },
    { name: 'Beige', hex: '#F5F5DC' },
    { name: 'Ivory', hex: '#FFFFF0' },
    { name: 'Sky Blue', hex: '#87CEEB' },
    { name: 'Royal Blue', hex: '#4169E1' },
    { name: 'Forest Green', hex: '#228B22' },
    { name: 'Lime Green', hex: '#32CD32' },
    { name: 'Deep Pink', hex: '#FF1493' },
    { name: 'Tomato', hex: '#FF6347' },
    { name: 'Chocolate', hex: '#D2691E' },
    { name: 'Sienna', hex: '#A0522D' },
    { name: 'Tan', hex: '#D2B48C' },
    { name: 'Plum', hex: '#DDA0DD' },
    { name: 'Orchid', hex: '#DA70D6' },
    { name: 'Slate Gray', hex: '#708090' },
    { name: 'Light Gray', hex: '#D3D3D3' },
    { name: 'Dark Gray', hex: '#A9A9A9' },
    { name: 'Steel Blue', hex: '#4682B4' },
    { name: 'Midnight Blue', hex: '#191970' },
    { name: 'Sea Green', hex: '#2E8B57' },
    { name: 'Spring Green', hex: '#00FF7F' },
    { name: 'Aquamarine', hex: '#7FFFD4' },
    { name: 'Peach Puff', hex: '#FFDAB9' },
    { name: 'Lemon Chiffon', hex: '#FFFACD' },
    { name: 'Mint Cream', hex: '#F5FFFA' },
    { name: 'Snow', hex: '#FFFAFA' },
    { name: 'Alice Blue', hex: '#F0F8FF' },
    { name: 'Charcoal', hex: '#36454F' },
    { name: 'Burgundy', hex: '#800020' },
    { name: 'Emerald', hex: '#50C878' },
    { name: 'Sapphire', hex: '#0F52BA' },
    { name: 'Mustard', hex: '#D4A017' }
  ];

  function hexToRgb(hex) {
    if (typeof hex !== 'string') { return null; }
    var clean = hex.replace('#', '').trim();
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

  function normalizeHex(hex) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    function part(n) {
      var s = n.toString(16).toUpperCase();
      return s.length === 1 ? '0' + s : s;
    }
    return '#' + part(rgb.r) + part(rgb.g) + part(rgb.b);
  }

  function nearestColor(hex) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    var best = null;
    var bestDistance = null;
    for (var i = 0; i < COLOR_NAMES.length; i++) {
      var item = COLOR_NAMES[i];
      var itemRgb = hexToRgb(item.hex);
      var dr = rgb.r - itemRgb.r;
      var dg = rgb.g - itemRgb.g;
      var db = rgb.b - itemRgb.b;
      var distance = Math.sqrt(dr * dr + dg * dg + db * db);
      if (bestDistance === null || distance < bestDistance) {
        bestDistance = distance;
        best = item;
      }
    }
    if (!best) { return null; }
    return { name: best.name, hex: best.hex, distance: Math.round(bestDistance * 100) / 100 };
  }

  function resultSummary(hex) {
    var found = nearestColor(hex);
    if (!found) { return 'Enter a hex colour code, for example #FF0000, to find its closest name.'; }
    var rgb = hexToRgb(hex);
    var clean = normalizeHex(hex);
    return 'Closest name for ' + clean + ' is ' + found.name + ' (' + found.hex + '). RGB: ' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + '. Distance: ' + found.distance + '. The name is the closest match from a fixed list, not an official name.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { colorNames: COLOR_NAMES, hexToRgb: hexToRgb, normalizeHex: normalizeHex, nearestColor: nearestColor, resultSummary: resultSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="color-name-finder"]');
    if (!root) { return; }
    var hexField = root.querySelector('#color-name-finder-hex');
    var pickerField = root.querySelector('#color-name-finder-picker');
    var result = root.querySelector('#color-name-finder-result');
    var status = root.querySelector('#color-name-finder-status');
    var visual = root.querySelector('#color-name-finder-visual');
    if (!hexField || !result) { return; }

    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var found = nearestColor(hexField.value);
      if (!found) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Type a hex code to see the colour and its closest name.';
        visual.appendChild(emptyLine);
        return;
      }
      var rgb = hexToRgb(hexField.value);
      var swatchRow = document.createElement('div');
      var yourSwatch = document.createElement('div');
      yourSwatch.className = 'color-name-finder-swatch';
      yourSwatch.style.backgroundColor = normalizeHex(hexField.value);
      yourSwatch.textContent = 'Your colour ' + normalizeHex(hexField.value);
      swatchRow.appendChild(yourSwatch);
      var matchSwatch = document.createElement('div');
      matchSwatch.className = 'color-name-finder-swatch';
      matchSwatch.style.backgroundColor = found.hex;
      matchSwatch.textContent = found.name + ' ' + found.hex;
      swatchRow.appendChild(matchSwatch);
      visual.appendChild(swatchRow);
      var bars = [
        { label: 'Red', value: rgb.r, percent: rgb.r / 255 * 100 },
        { label: 'Green', value: rgb.g, percent: rgb.g / 255 * 100 },
        { label: 'Blue', value: rgb.b, percent: rgb.b / 255 * 100 }
      ];
      for (var i = 0; i < bars.length; i++) {
        var bar = bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'color-name-finder-visual-track';
        var fill = document.createElement('div');
        fill.className = 'color-name-finder-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function runTool() {
      var found = nearestColor(hexField.value);
      if (!found) {
        result.textContent = 'That is not a valid hex code. Use 6 hex digits, for example #FF0000.';
        lastSummary = '';
        renderVisual();
        return;
      }
      lastSummary = resultSummary(hexField.value);
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadExample() {
      hexField.value = '#FF0000';
      if (pickerField) { pickerField.value = '#ff0000'; }
      runTool();
      if (status) { status.textContent = 'Example loaded: #FF0000 is Red.'; }
    }

    function clearAll() {
      hexField.value = '';
      if (pickerField) { pickerField.value = '#ff0000'; }
      lastSummary = '';
      result.textContent = 'Type a hex code to find its closest colour name.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    hexField.addEventListener('input', runTool);
    if (pickerField) {
      pickerField.addEventListener('input', function () {
        hexField.value = pickerField.value.toUpperCase();
        runTool();
      });
    }

    root.querySelector('#color-name-finder-example').addEventListener('click', loadExample);

    root.querySelector('#color-name-finder-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#color-name-finder-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Type a hex code first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'color-name-finder-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#color-name-finder-clear').addEventListener('click', clearAll);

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
