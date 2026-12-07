(function () {
  'use strict';

  var MATRICES = {
    protanopia: [[0.567, 0.433, 0], [0.558, 0.442, 0], [0, 0.242, 0.758]],
    deuteranopia: [[0.625, 0.375, 0], [0.7, 0.3, 0], [0, 0.3, 0.7]],
    tritanopia: [[0.95, 0.05, 0], [0, 0.433, 0.567], [0, 0.475, 0.525]]
  };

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
      if (Array.isArray(r)) { return '#' + padHex(r[0]) + padHex(r[1]) + padHex(r[2]); }
      return '#' + padHex(r.r) + padHex(r.g) + padHex(r.b);
    }
    return '#' + padHex(r) + padHex(g) + padHex(b);
  }

  function rgbParts(rgb) {
    if (Array.isArray(rgb)) { return { r: rgb[0], g: rgb[1], b: rgb[2] }; }
    return { r: rgb.r, g: rgb.g, b: rgb.b };
  }

  function simulate(rgb, type) {
    var parts = rgbParts(rgb);
    var matrix = MATRICES[type] || MATRICES.protanopia;
    return {
      r: clampByte(matrix[0][0] * parts.r + matrix[0][1] * parts.g + matrix[0][2] * parts.b),
      g: clampByte(matrix[1][0] * parts.r + matrix[1][1] * parts.g + matrix[1][2] * parts.b),
      b: clampByte(matrix[2][0] * parts.r + matrix[2][1] * parts.g + matrix[2][2] * parts.b)
    };
  }

  function simulateHex(hex, type) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    return rgbToHex(simulate(rgb, type));
  }

  function isValidImageType(fileType) {
    return typeof fileType === 'string' && fileType.indexOf('image/') === 0;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { simulate: simulate, simulateHex: simulateHex, hexToRgb: hexToRgb, rgbToHex: rgbToHex, isValidImageType: isValidImageType, matrices: MATRICES };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="color-blindness-simulator"]');
    if (!root) { return; }
    var picker = root.querySelector('#color-blindness-simulator-picker');
    var hexField = root.querySelector('#color-blindness-simulator-hex');
    var typeSelect = root.querySelector('#color-blindness-simulator-type');
    var fileInput = root.querySelector('#color-blindness-simulator-file');
    var result = root.querySelector('#color-blindness-simulator-result');
    var status = root.querySelector('#color-blindness-simulator-status');
    var visual = root.querySelector('#color-blindness-simulator-visual');
    var preview = root.querySelector('#color-blindness-simulator-preview');
    if (!picker || !hexField || !result) { return; }

    var lastSummary = '';
    var currentImage = null;
    var currentName = 'image';

    function renderVisual(original, simulated) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!original || !simulated) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a colour to see the comparison bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var originalSwatch = document.createElement('div');
      originalSwatch.className = 'color-blindness-simulator-swatch';
      originalSwatch.style.backgroundColor = rgbToHex(original);
      originalSwatch.setAttribute('role', 'img');
      originalSwatch.setAttribute('aria-label', 'Original colour swatch for ' + rgbToHex(original));
      visual.appendChild(originalSwatch);
      var simulatedSwatch = document.createElement('div');
      simulatedSwatch.className = 'color-blindness-simulator-swatch';
      simulatedSwatch.style.backgroundColor = rgbToHex(simulated);
      simulatedSwatch.setAttribute('role', 'img');
      simulatedSwatch.setAttribute('aria-label', 'Simulated colour swatch for ' + rgbToHex(simulated));
      visual.appendChild(simulatedSwatch);
      var bars = [
        { label: 'Original red', value: original.r, percent: original.r / 255 * 100 },
        { label: 'Simulated red', value: simulated.r, percent: simulated.r / 255 * 100 },
        { label: 'Original green', value: original.g, percent: original.g / 255 * 100 },
        { label: 'Simulated green', value: simulated.g, percent: simulated.g / 255 * 100 },
        { label: 'Original blue', value: original.b, percent: original.b / 255 * 100 },
        { label: 'Simulated blue', value: simulated.b, percent: simulated.b / 255 * 100 }
      ];
      for (var i = 0; i < bars.length; i++) {
        var bar = bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'color-blindness-simulator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'color-blindness-simulator-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processImage() {
      if (!currentImage) { return; }
      var type = typeSelect ? typeSelect.value : 'protanopia';
      var canvas = document.createElement('canvas');
      canvas.width = currentImage.naturalWidth || currentImage.width;
      canvas.height = currentImage.naturalHeight || currentImage.height;
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      ctx.drawImage(currentImage, 0, 0);
      var imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      var data = imageData.data;
      for (var i = 0; i < data.length; i += 4) {
        var out = simulate({ r: data[i], g: data[i + 1], b: data[i + 2] }, type);
        data[i] = out.r;
        data[i + 1] = out.g;
        data[i + 2] = out.b;
      }
      ctx.putImageData(imageData, 0, 0);
      if (preview) { preview.setAttribute('src', canvas.toDataURL('image/png')); }
    }

    function generate() {
      var rgb = hexToRgb(hexField.value);
      if (!rgb) {
        result.textContent = 'That is not a valid hex colour. Type a hex colour such as #ff0000.';
        lastSummary = '';
        renderVisual(null, null);
        return;
      }
      var type = typeSelect ? typeSelect.value : 'protanopia';
      var simulated = simulate(rgb, type);
      picker.value = rgbToHex(rgb);
      lastSummary = 'Original colour: ' + rgbToHex(rgb) + ' rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')\nWith ' + type + ': ' + rgbToHex(simulated) + ' rgb(' + simulated.r + ', ' + simulated.g + ', ' + simulated.b + ')\nThis simulation is an approximation, not a medical test. The work happens in your browser and nothing is sent anywhere.';
      result.textContent = lastSummary;
      renderVisual(rgb, simulated);
      processImage();
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!isValidImageType(file.type)) {
        result.textContent = 'That file is not an image. Pick an image file such as a JPG, PNG or WebP file.';
        if (status) { status.textContent = ''; }
        return;
      }
      currentName = file.name || 'image';
      var reader = new FileReader();
      reader.addEventListener('load', function () {
        var image = new Image();
        image.addEventListener('load', function () {
          currentImage = image;
          generate();
          if (status) { status.textContent = 'Image loaded: ' + currentName + '.'; }
        });
        image.addEventListener('error', function () {
          result.textContent = 'That file could not be read as an image. Pick another image file.';
        });
        image.setAttribute('src', reader.result);
      });
      reader.addEventListener('error', function () {
        result.textContent = 'That file could not be read. Pick another image file.';
      });
      reader.readAsDataURL(file);
    }

    function loadSample() {
      picker.value = '#ff0000';
      hexField.value = '#ff0000';
      if (typeSelect) { typeSelect.value = 'protanopia'; }
      generate();
      if (status) { status.textContent = 'Example loaded: red, #ff0000, with protanopia.'; }
    }

    function clearAll() {
      picker.value = '#ff0000';
      hexField.value = '';
      if (typeSelect) { typeSelect.value = 'protanopia'; }
      if (fileInput) { fileInput.value = ''; }
      currentImage = null;
      lastSummary = '';
      if (preview) { preview.removeAttribute('src'); }
      result.textContent = 'Pick a colour to see how it looks with the picked type.';
      if (status) { status.textContent = ''; }
      renderVisual(null, null);
    }

    picker.addEventListener('input', function () {
      hexField.value = picker.value;
      generate();
    });

    hexField.addEventListener('input', generate);

    if (typeSelect) { typeSelect.addEventListener('change', generate); }

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        loadFile(fileInput.files && fileInput.files[0]);
      });
    }

    root.querySelector('#color-blindness-simulator-example').addEventListener('click', loadSample);

    root.querySelector('#color-blindness-simulator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#color-blindness-simulator-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Pick a colour first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'color-blindness-simulator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#color-blindness-simulator-clear').addEventListener('click', clearAll);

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
