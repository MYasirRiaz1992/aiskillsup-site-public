(function () {
  'use strict';

  function clampByte(value) {
    var v = Math.round(Number(value) || 0);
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

  function pixelate(data, width, height, blockSize) {
    var out = copyData(data);
    var w = Math.floor(Number(width) || 0);
    var h = Math.floor(Number(height) || 0);
    var size = Math.floor(Number(blockSize) || 0);
    if (w < 1 || h < 1 || size < 1 || out.length < w * h * 4) { return out; }
    for (var by = 0; by < h; by += size) {
      for (var bx = 0; bx < w; bx += size) {
        var rSum = 0;
        var gSum = 0;
        var bSum = 0;
        var aSum = 0;
        var count = 0;
        var yEnd = Math.min(by + size, h);
        var xEnd = Math.min(bx + size, w);
        for (var y = by; y < yEnd; y++) {
          for (var x = bx; x < xEnd; x++) {
            var idx = (y * w + x) * 4;
            rSum += out[idx];
            gSum += out[idx + 1];
            bSum += out[idx + 2];
            aSum += out[idx + 3];
            count++;
          }
        }
        var rAvg = Math.round(rSum / count);
        var gAvg = Math.round(gSum / count);
        var bAvg = Math.round(bSum / count);
        var aAvg = Math.round(aSum / count);
        for (var fy = by; fy < yEnd; fy++) {
          for (var fx = bx; fx < xEnd; fx++) {
            var fIdx = (fy * w + fx) * 4;
            out[fIdx] = rAvg;
            out[fIdx + 1] = gAvg;
            out[fIdx + 2] = bAvg;
            out[fIdx + 3] = aAvg;
          }
        }
      }
    }
    return out;
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-pixelated.png';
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

  function resultSummary(inputName, width, height, blockSize, bytes) {
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Pixelated ' + (inputName || 'image') + ' in the browser with block size ' + blockSize + '. Size: ' + formatDimensions(width, height) + '. Output file: ' + outputFileName(inputName) + ' (' + sizeText + ').';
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

  function visualData(width, height, blockSize) {
    var biggest = Math.max(width, height, 1);
    return {
      bars: [
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 },
        { label: 'Block size', value: blockSize, percent: Math.min(blockSize / 32 * 100, 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampByte: clampByte, copyData: copyData, pixelate: pixelate, outputFileName: outputFileName, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-pixelate-tool"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-pixelate-tool-file');
    var blockInput = root.querySelector('#image-pixelate-tool-block-size');
    var blockValue = root.querySelector('#image-pixelate-tool-block-value');
    var result = root.querySelector('#image-pixelate-tool-result');
    var status = root.querySelector('#image-pixelate-tool-status');
    var visual = root.querySelector('#image-pixelate-tool-visual');
    var preview = root.querySelector('#image-pixelate-tool-preview');
    if (!fileInput || !result) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var lastBlob = null;
    var lastSummary = '';

    function blockSize() {
      var value = parseInt(blockInput.value, 10);
      if (isNaN(value)) { return 8; }
      if (value < 2) { return 2; }
      if (value > 32) { return 32; }
      return value;
    }

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!currentSource) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick an image to see the sizes.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(currentWidth, currentHeight, blockSize());
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-pixelate-tool-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-pixelate-tool-visual-bar';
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
      var changed = pixelate(imageData.data, currentWidth, currentHeight, blockSize());
      var outData = new ImageData(new Uint8ClampedArray(changed), currentWidth, currentHeight);
      ctx.putImageData(outData, 0, 0);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The pixelated image could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, blockSize(), blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image file. Pick an image file to pixelate it.';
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
      currentSource = null;
      currentName = 'image';
      currentWidth = 0;
      currentHeight = 0;
      lastBlob = null;
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Pick an image file to pixelate it.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    blockInput.addEventListener('input', function () {
      blockValue.textContent = String(blockSize());
      processImage();
    });

    root.querySelector('#image-pixelate-tool-example').addEventListener('click', loadSample);

    root.querySelector('#image-pixelate-tool-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-pixelate-tool-download').addEventListener('click', function () {
      if (!lastBlob) {
        if (status) { status.textContent = 'Pick an image first, then download the result.'; }
        return;
      }
      var url = URL.createObjectURL(lastBlob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', outputFileName(currentName));
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#image-pixelate-tool-clear').addEventListener('click', clearAll);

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
