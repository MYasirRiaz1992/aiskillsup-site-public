(function () {
  'use strict';

  function clampByte(value) {
    var v = Math.round(Number(value) || 0);
    if (v < 0) { return 0; }
    if (v > 255) { return 255; }
    return v;
  }

  function toHexByte(value) {
    var hex = clampByte(value).toString(16);
    if (hex.length < 2) { hex = '0' + hex; }
    return hex;
  }

  function rgbToHex(r, g, b) {
    return '#' + toHexByte(r) + toHexByte(g) + toHexByte(b);
  }

  function hexToRgb(hex) {
    if (typeof hex !== 'string') { return null; }
    var clean = hex.replace(/^#/, '').toLowerCase();
    if (clean.length === 3) {
      clean = clean.charAt(0) + clean.charAt(0) + clean.charAt(1) + clean.charAt(1) + clean.charAt(2) + clean.charAt(2);
    }
    if (clean.length !== 6 || /[^0-9a-f]/.test(clean)) { return null; }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function getPixel(data, width, x, y) {
    if (!data || typeof data.length !== 'number') { return null; }
    var w = Math.floor(Number(width) || 0);
    var px = Math.floor(Number(x));
    var py = Math.floor(Number(y));
    if (w < 1 || isNaN(px) || isNaN(py)) { return null; }
    var height = Math.floor(data.length / (w * 4));
    if (px < 0 || py < 0 || px >= w || py >= height) { return null; }
    var idx = (py * w + px) * 4;
    return { r: data[idx], g: data[idx + 1], b: data[idx + 2], a: data[idx + 3] };
  }

  function colorSummary(hex, r, g, b) {
    return 'Picked colour ' + hex + ', rgb(' + r + ', ' + g + ', ' + b + '). The colour was read in your browser and never sent anywhere.';
  }

  function drawSamplePicture(ctx, width, height) {
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 0, Math.floor(width / 2), height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.floor(width * 0.6), Math.floor(height * 0.2), Math.floor(width * 0.3), Math.floor(height * 0.6));
    ctx.fillStyle = '#111111';
    ctx.font = '20px sans-serif';
    ctx.fillText('Sample', 10, Math.floor(height / 2));
  }

  function visualData(r, g, b) {
    return {
      bars: [
        { label: 'Red', value: r, percent: r / 255 * 100 },
        { label: 'Green', value: g, percent: g / 255 * 100 },
        { label: 'Blue', value: b, percent: b / 255 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampByte: clampByte, toHexByte: toHexByte, rgbToHex: rgbToHex, hexToRgb: hexToRgb, getPixel: getPixel, colorSummary: colorSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-color-picker"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-color-picker-file');
    var canvas = root.querySelector('#image-color-picker-canvas');
    var swatch = root.querySelector('#image-color-picker-swatch');
    var result = root.querySelector('#image-color-picker-result');
    var status = root.querySelector('#image-color-picker-status');
    var visual = root.querySelector('#image-color-picker-visual');
    if (!fileInput || !result || !canvas) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var lastColor = null;
    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!lastColor) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Click on the picture to see the red, green and blue amounts.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(lastColor.r, lastColor.g, lastColor.b);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-color-picker-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-color-picker-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function drawCurrent() {
      if (!currentSource) { return; }
      canvas.width = currentWidth;
      canvas.height = currentHeight;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot show images.';
        return;
      }
      ctx.drawImage(currentSource, 0, 0, currentWidth, currentHeight);
    }

    function pickAt(clientX, clientY) {
      if (!currentSource) {
        if (status) { status.textContent = 'Pick an image first, then click on it.'; }
        return;
      }
      var rect = canvas.getBoundingClientRect();
      var scaleX = currentWidth / rect.width;
      var scaleY = currentHeight / rect.height;
      var x = Math.floor((clientX - rect.left) * scaleX);
      var y = Math.floor((clientY - rect.top) * scaleY);
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      var pixel = ctx.getImageData(x, y, 1, 1).data;
      var r = pixel[0];
      var g = pixel[1];
      var b = pixel[2];
      var hex = rgbToHex(r, g, b);
      lastColor = { r: r, g: g, b: b, hex: hex, x: x, y: y };
      swatch.style.backgroundColor = hex;
      lastSummary = colorSummary(hex, r, g, b);
      result.textContent = lastSummary + ' Clicked at ' + x + ', ' + y + '.';
      renderVisual();
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image file. Pick an image file to pick colours from it.';
        if (status) { status.textContent = ''; }
        return;
      }
      currentName = file.name || 'image';
      var reader = new FileReader();
      reader.addEventListener('load', function () {
        var image = new Image();
        image.addEventListener('load', function () {
          currentSource = image;
          currentWidth = image.naturalWidth || image.width;
          currentHeight = image.naturalHeight || image.height;
          drawCurrent();
          result.textContent = 'Image loaded. Click anywhere on the picture to see the colour at that point.';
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
      var sample = document.createElement('canvas');
      sample.width = 200;
      sample.height = 100;
      var ctx = sample.getContext('2d');
      drawSamplePicture(ctx, 200, 100);
      currentSource = sample;
      currentName = 'sample.png';
      currentWidth = 200;
      currentHeight = 100;
      drawCurrent();
      result.textContent = 'Sample picture loaded. It is 200 by 100 pixels. Click on it to pick a colour.';
      if (status) { status.textContent = 'Sample picture loaded.'; }
    }

    function clearAll() {
      fileInput.value = '';
      currentSource = null;
      currentName = 'image';
      currentWidth = 0;
      currentHeight = 0;
      lastColor = null;
      lastSummary = '';
      var ctx = canvas.getContext('2d');
      if (ctx) { ctx.clearRect(0, 0, canvas.width, canvas.height); }
      swatch.style.backgroundColor = '#ffffff';
      result.textContent = 'Pick an image file, then click on it to see the colour.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    canvas.addEventListener('click', function (event) {
      pickAt(event.clientX, event.clientY);
    });

    root.querySelector('#image-color-picker-example').addEventListener('click', loadSample);

    root.querySelector('#image-color-picker-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-color-picker-download').addEventListener('click', function () {
      if (!lastColor) {
        if (status) { status.textContent = 'Click on the picture first to pick a colour, then download it.'; }
        return;
      }
      var text = 'Picked colour\nHex: ' + lastColor.hex + '\nRGB: rgb(' + lastColor.r + ', ' + lastColor.g + ', ' + lastColor.b + ')\nPosition: ' + lastColor.x + ', ' + lastColor.y + '\n';
      var blob = new Blob([text], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'picked-color.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#image-color-picker-clear').addEventListener('click', clearAll);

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
