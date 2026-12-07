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

  function rgbToHex(r, g, b) {
    if (typeof r === 'object' && r !== null) {
      if (Array.isArray(r)) { return '#' + padHex(r[0]) + padHex(r[1]) + padHex(r[2]); }
      return '#' + padHex(r.r) + padHex(r.g) + padHex(r.b);
    }
    return '#' + padHex(r) + padHex(g) + padHex(b);
  }

  function roundToStep(value, step) {
    var stepSize = Number(step) || 1;
    if (stepSize <= 0) { return clampByte(value); }
    return Math.min(255, Math.round(Number(value) / stepSize) * stepSize);
  }

  function pixelParts(pixel) {
    if (Array.isArray(pixel)) { return { r: pixel[0], g: pixel[1], b: pixel[2] }; }
    return { r: pixel.r, g: pixel.g, b: pixel.b };
  }

  function topColors(pixels, count) {
    if (!Array.isArray(pixels) || pixels.length === 0) { return []; }
    var wanted = Number(count) || 5;
    var counts = {};
    var order = [];
    for (var i = 0; i < pixels.length; i++) {
      var parts = pixelParts(pixels[i]);
      var key = clampByte(parts.r) + ',' + clampByte(parts.g) + ',' + clampByte(parts.b);
      if (!counts[key]) {
        counts[key] = { rgb: { r: clampByte(parts.r), g: clampByte(parts.g), b: clampByte(parts.b) }, total: 0 };
        order.push(key);
      }
      counts[key].total += 1;
    }
    var rows = [];
    for (var j = 0; j < order.length; j++) { rows.push(counts[order[j]]); }
    rows.sort(function (a, b) { return b.total - a.total; });
    var out = [];
    var limit = Math.min(wanted, rows.length);
    for (var k = 0; k < limit; k++) {
      out.push(rgbToHex(rows[k].rgb));
    }
    return out;
  }

  function topColorsWithCounts(pixels, count) {
    if (!Array.isArray(pixels) || pixels.length === 0) { return []; }
    var wanted = Number(count) || 5;
    var counts = {};
    var order = [];
    for (var i = 0; i < pixels.length; i++) {
      var parts = pixelParts(pixels[i]);
      var key = clampByte(parts.r) + ',' + clampByte(parts.g) + ',' + clampByte(parts.b);
      if (!counts[key]) {
        counts[key] = { rgb: { r: clampByte(parts.r), g: clampByte(parts.g), b: clampByte(parts.b) }, total: 0 };
        order.push(key);
      }
      counts[key].total += 1;
    }
    var rows = [];
    for (var j = 0; j < order.length; j++) { rows.push(counts[order[j]]); }
    rows.sort(function (a, b) { return b.total - a.total; });
    var out = [];
    var limit = Math.min(wanted, rows.length);
    for (var k = 0; k < limit; k++) {
      out.push({ hex: rgbToHex(rows[k].rgb), total: rows[k].total, share: pixels.length ? rows[k].total / pixels.length : 0 });
    }
    return out;
  }

  function isValidImageType(fileType) {
    return typeof fileType === 'string' && fileType.indexOf('image/') === 0;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { roundToStep: roundToStep, topColors: topColors, topColorsWithCounts: topColorsWithCounts, rgbToHex: rgbToHex, isValidImageType: isValidImageType };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="palette-from-image"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#palette-from-image-file');
    var result = root.querySelector('#palette-from-image-result');
    var status = root.querySelector('#palette-from-image-status');
    var visual = root.querySelector('#palette-from-image-visual');
    var preview = root.querySelector('#palette-from-image-preview');
    if (!fileInput || !result) { return; }

    var lastSummary = '';
    var lastPalette = [];

    function renderVisual(rows) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!rows || rows.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick an image to see the palette.';
        visual.appendChild(emptyLine);
        return;
      }
      for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var swatch = document.createElement('div');
        swatch.className = 'palette-from-image-swatch';
        swatch.style.backgroundColor = row.hex;
        swatch.setAttribute('role', 'img');
        swatch.setAttribute('aria-label', 'Colour swatch for ' + row.hex);
        visual.appendChild(swatch);
        var label = document.createElement('p');
        label.textContent = (i + 1) + '. ' + row.hex + ' appears in ' + Math.round(row.share * 1000) / 10 + '% of the sampled pixels.';
        visual.appendChild(label);
        var track = document.createElement('div');
        track.className = 'palette-from-image-visual-track';
        var fill = document.createElement('div');
        fill.className = 'palette-from-image-visual-bar';
        fill.style.width = (row.share * 100) + '%';
        track.appendChild(fill);
        visual.appendChild(track);
      }
    }

    function showPalette(pixels, totalSampled) {
      var rows = topColorsWithCounts(pixels, 5);
      lastPalette = rows;
      if (rows.length === 0) {
        result.textContent = 'No colours could be read from that image. Try another image file.';
        renderVisual([]);
        return;
      }
      var lines = ['The 5 most common colours in this image are:'];
      for (var i = 0; i < rows.length; i++) {
        lines.push((i + 1) + '. ' + rows[i].hex);
      }
      lines.push('The colours are picked from the image pixels in the browser. Nothing is sent anywhere.');
      lastSummary = lines.join('\n');
      result.textContent = lastSummary;
      renderVisual(rows);
    }

    function readImage(source, name) {
      var canvas = document.createElement('canvas');
      var maxSide = 200;
      var scale = Math.min(1, maxSide / Math.max(source.width || 1, source.height || 1));
      canvas.width = Math.max(1, Math.round((source.width || 1) * scale));
      canvas.height = Math.max(1, Math.round((source.height || 1) * scale));
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot read image pixels.';
        return;
      }
      ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
      var data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      var pixels = [];
      for (var i = 0; i < data.length; i += 16) {
        pixels.push([
          roundToStep(data[i], 32),
          roundToStep(data[i + 1], 32),
          roundToStep(data[i + 2], 32)
        ]);
      }
      if (preview) {
        preview.setAttribute('src', canvas.toDataURL('image/png'));
      }
      showPalette(pixels, pixels.length);
      if (status) { status.textContent = 'Palette made from ' + name + '.'; }
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!isValidImageType(file.type)) {
        result.textContent = 'That file is not an image. Pick an image file such as a JPG, PNG or WebP file.';
        if (status) { status.textContent = ''; }
        return;
      }
      var reader = new FileReader();
      reader.addEventListener('load', function () {
        var image = new Image();
        image.addEventListener('load', function () {
          readImage(image, file.name || 'image');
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
      if (!ctx) { return; }
      ctx.fillStyle = '#ff0000';
      ctx.fillRect(0, 0, 120, 100);
      ctx.fillStyle = '#0000ff';
      ctx.fillRect(120, 0, 50, 100);
      ctx.fillStyle = '#00ff00';
      ctx.fillRect(170, 0, 30, 100);
      readImage(sample, 'sample.png');
      if (status) { status.textContent = 'Sample picture loaded. Most of it is red, then blue, then green.'; }
    }

    function clearAll() {
      fileInput.value = '';
      lastSummary = '';
      lastPalette = [];
      if (preview) { preview.removeAttribute('src'); }
      result.textContent = 'Pick an image file to see its 5 most common colours.';
      if (status) { status.textContent = ''; }
      renderVisual([]);
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    root.querySelector('#palette-from-image-example').addEventListener('click', loadSample);

    root.querySelector('#palette-from-image-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#palette-from-image-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Pick an image first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'palette-from-image-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#palette-from-image-clear').addEventListener('click', clearAll);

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
