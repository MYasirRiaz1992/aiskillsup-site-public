(function () {
  'use strict';

  function clampByte(value) {
    var v = Math.round(Number(value) || 0);
    if (v < 0) { return 0; }
    if (v > 255) { return 255; }
    return v;
  }

  function clampFloor(value) {
    var v = Math.floor(Number(value) || 0);
    if (v < 0) { return 0; }
    if (v > 255) { return 255; }
    return v;
  }

  function copyData(data) {
    var out = [];
    if (!data || typeof data !== 'object' || typeof data.length !== 'number') { return out; }
    for (var i = 0; i < data.length; i++) { out.push(data[i]); }
    return out;
  }

  function applySepia(data) {
    var out = copyData(data);
    for (var i = 0; i + 3 < out.length; i += 4) {
      var r = out[i];
      var g = out[i + 1];
      var b = out[i + 2];
      out[i] = clampFloor(0.393 * r + 0.769 * g + 0.189 * b);
      out[i + 1] = clampFloor(0.349 * r + 0.686 * g + 0.168 * b);
      out[i + 2] = clampFloor(0.272 * r + 0.534 * g + 0.131 * b);
    }
    return out;
  }

  function applyInvert(data) {
    var out = copyData(data);
    for (var i = 0; i + 3 < out.length; i += 4) {
      out[i] = 255 - out[i];
      out[i + 1] = 255 - out[i + 1];
      out[i + 2] = 255 - out[i + 2];
    }
    return out;
  }

  function applySaturate(data, amount) {
    var out = copyData(data);
    var s = Number(amount);
    if (isNaN(s)) { s = 1.5; }
    var rw = 0.213 + 0.787 * s;
    var gw = 0.715 - 0.715 * s;
    var bw = 0.072 - 0.072 * s;
    var r2w = 0.213 - 0.213 * s;
    var g2w = 0.715 + 0.285 * s;
    var b2w = 0.072 - 0.072 * s;
    var r3w = 0.213 - 0.213 * s;
    var g3w = 0.715 - 0.715 * s;
    var b3w = 0.072 + 0.928 * s;
    for (var i = 0; i + 3 < out.length; i += 4) {
      var r = out[i];
      var g = out[i + 1];
      var b = out[i + 2];
      out[i] = clampByte(rw * r + gw * g + bw * b);
      out[i + 1] = clampByte(r2w * r + g2w * g + b2w * b);
      out[i + 2] = clampByte(r3w * r + g3w * g + b3w * b);
    }
    return out;
  }

  function applyHueRotate(data, degrees) {
    var out = copyData(data);
    var angle = Number(degrees);
    if (isNaN(angle)) { angle = 90; }
    var rad = angle * Math.PI / 180;
    var cosA = Math.cos(rad);
    var sinA = Math.sin(rad);
    var m00 = 0.213 + cosA * 0.787 - sinA * 0.213;
    var m01 = 0.715 - cosA * 0.715 - sinA * 0.715;
    var m02 = 0.072 - cosA * 0.072 + sinA * 0.928;
    var m10 = 0.213 - cosA * 0.213 + sinA * 0.143;
    var m11 = 0.715 + cosA * 0.285 + sinA * 0.140;
    var m12 = 0.072 - cosA * 0.072 - sinA * 0.283;
    var m20 = 0.213 - cosA * 0.213 - sinA * 0.787;
    var m21 = 0.715 - cosA * 0.715 + sinA * 0.715;
    var m22 = 0.072 + cosA * 0.928 + sinA * 0.072;
    for (var i = 0; i + 3 < out.length; i += 4) {
      var r = out[i];
      var g = out[i + 1];
      var b = out[i + 2];
      out[i] = clampByte(m00 * r + m01 * g + m02 * b);
      out[i + 1] = clampByte(m10 * r + m11 * g + m12 * b);
      out[i + 2] = clampByte(m20 * r + m21 * g + m22 * b);
    }
    return out;
  }

  function applyWarm(data) {
    var out = copyData(data);
    for (var i = 0; i + 3 < out.length; i += 4) {
      out[i] = clampByte(out[i] + 20);
      out[i + 1] = clampByte(out[i + 1] + 10);
      out[i + 2] = clampByte(out[i + 2] - 15);
    }
    return out;
  }

  function applyCool(data) {
    var out = copyData(data);
    for (var i = 0; i + 3 < out.length; i += 4) {
      out[i] = clampByte(out[i] - 15);
      out[i + 1] = clampByte(out[i + 1] + 5);
      out[i + 2] = clampByte(out[i + 2] + 20);
    }
    return out;
  }

  function applyFilter(data, filterName) {
    var name = String(filterName || '').toLowerCase();
    if (name === 'sepia') { return applySepia(data); }
    if (name === 'invert') { return applyInvert(data); }
    if (name === 'saturate') { return applySaturate(data, 1.5); }
    if (name === 'hue-rotate' || name === 'hue rotate') { return applyHueRotate(data, 90); }
    if (name === 'warm') { return applyWarm(data); }
    if (name === 'cool') { return applyCool(data); }
    return copyData(data);
  }

  function outputFileName(inputName, filterName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    var tag = String(filterName || 'filtered').replace(/[^a-z0-9]+/gi, '-');
    return base + '-' + tag + '.png';
  }

  function formatSize(bytes) {
    var size = Number(bytes) || 0;
    if (size < 1024) { return size + ' B'; }
    if (size < 1048576) { return (size / 1024).toFixed(1) + ' KB'; }
    return (size / 1048576).toFixed(1) + ' MB';
  }

  function formatDimensions(width, height) {
    return width + ' by ' + height + ' pixels';
  }

  function resultSummary(inputName, width, height, filterName, bytes) {
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Applied the ' + filterName + ' filter to ' + (inputName || 'image') + ' in the browser. Size: ' + formatDimensions(width, height) + '. Output file: ' + outputFileName(inputName, filterName) + ' (' + sizeText + ').';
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

  function visualData(width, height, bytes) {
    var biggest = Math.max(width, height, 1);
    var sizeKb = bytes ? bytes / 1024 : 0;
    return {
      bars: [
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 },
        { label: 'Output size in KB', value: Math.round(sizeKb * 10) / 10, percent: Math.min(sizeKb, 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampByte: clampByte, clampFloor: clampFloor, copyData: copyData, applySepia: applySepia, applyInvert: applyInvert, applySaturate: applySaturate, applyHueRotate: applyHueRotate, applyWarm: applyWarm, applyCool: applyCool, applyFilter: applyFilter, outputFileName: outputFileName, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-filter-editor"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-filter-editor-file');
    var filterSelect = root.querySelector('#image-filter-editor-filter');
    var result = root.querySelector('#image-filter-editor-result');
    var status = root.querySelector('#image-filter-editor-status');
    var visual = root.querySelector('#image-filter-editor-visual');
    var preview = root.querySelector('#image-filter-editor-preview');
    if (!fileInput || !result) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var lastBlob = null;
    var lastSummary = '';

    function filterName() {
      return filterSelect.value || 'sepia';
    }

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!currentSource) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick an image to see the sizes.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(currentWidth, currentHeight, lastBlob ? lastBlob.size : 0);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-filter-editor-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-filter-editor-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processImage() {
      if (!currentSource) { return; }
      var canvas = document.createElement('canvas');
      canvas.width = currentWidth;
      canvas.height = currentHeight;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot change images.';
        return;
      }
      ctx.drawImage(currentSource, 0, 0, currentWidth, currentHeight);
      var imageData = ctx.getImageData(0, 0, currentWidth, currentHeight);
      var changed = applyFilter(imageData.data, filterName());
      var outData = new ImageData(new Uint8ClampedArray(changed), currentWidth, currentHeight);
      ctx.putImageData(outData, 0, 0);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The filtered image could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, filterName(), blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image file. Pick an image file to apply a filter.';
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
          processImage();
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
      processImage();
      if (status) { status.textContent = 'Sample picture loaded. It is 200 by 100 pixels.'; }
    }

    function clearAll() {
      fileInput.value = '';
      filterSelect.value = 'sepia';
      currentSource = null;
      currentName = 'image';
      currentWidth = 0;
      currentHeight = 0;
      lastBlob = null;
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Pick an image file to apply a filter.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    filterSelect.addEventListener('change', function () {
      processImage();
    });

    root.querySelector('#image-filter-editor-example').addEventListener('click', loadSample);

    root.querySelector('#image-filter-editor-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-filter-editor-download').addEventListener('click', function () {
      if (!lastBlob) {
        if (status) { status.textContent = 'Pick an image first, then download the result.'; }
        return;
      }
      var url = URL.createObjectURL(lastBlob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', outputFileName(currentName, filterName()));
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#image-filter-editor-clear').addEventListener('click', clearAll);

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
