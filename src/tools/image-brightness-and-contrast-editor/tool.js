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

  function clampAmount(amount) {
    var a = Number(amount);
    if (isNaN(a)) { return 0; }
    if (a < -100) { return -100; }
    if (a > 100) { return 100; }
    return a;
  }

  function applyBrightness(data, amount) {
    var out = copyData(data);
    var delta = Number(amount);
    if (isNaN(delta)) { return out; }
    for (var i = 0; i + 3 < out.length; i += 4) {
      out[i] = clampByte(out[i] + delta);
      out[i + 1] = clampByte(out[i + 1] + delta);
      out[i + 2] = clampByte(out[i + 2] + delta);
    }
    return out;
  }

  function contrastFactor(amount) {
    var a = clampAmount(amount);
    return (259 * (a + 255)) / (255 * (259 - a));
  }

  function applyContrast(data, amount) {
    var out = copyData(data);
    var a = Number(amount);
    if (isNaN(a)) { return out; }
    var factor = (259 * (a + 255)) / (255 * (259 - a));
    for (var i = 0; i + 3 < out.length; i += 4) {
      out[i] = clampByte(factor * (out[i] - 128) + 128);
      out[i + 1] = clampByte(factor * (out[i + 1] - 128) + 128);
      out[i + 2] = clampByte(factor * (out[i + 2] - 128) + 128);
    }
    return out;
  }

  function applyBrightnessAndContrast(data, brightness, contrast) {
    var brightened = applyBrightness(data, brightness);
    return applyContrast(brightened, contrast);
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-edited.png';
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

  function resultSummary(inputName, width, height, brightness, contrast, bytes) {
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Edited ' + (inputName || 'image') + ' in the browser with brightness ' + brightness + ' and contrast ' + contrast + '. Size: ' + formatDimensions(width, height) + '. Output file: ' + outputFileName(inputName) + ' (' + sizeText + ').';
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

  function visualData(width, height, brightness, contrast) {
    var biggest = Math.max(width, height, 1);
    return {
      bars: [
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 },
        { label: 'Brightness', value: brightness, percent: (brightness + 100) / 2 },
        { label: 'Contrast', value: contrast, percent: (contrast + 100) / 2 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampByte: clampByte, copyData: copyData, clampAmount: clampAmount, applyBrightness: applyBrightness, contrastFactor: contrastFactor, applyContrast: applyContrast, applyBrightnessAndContrast: applyBrightnessAndContrast, outputFileName: outputFileName, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-brightness-and-contrast-editor"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-brightness-and-contrast-editor-file');
    var brightnessInput = root.querySelector('#image-brightness-and-contrast-editor-brightness');
    var brightnessValue = root.querySelector('#image-brightness-and-contrast-editor-brightness-value');
    var contrastInput = root.querySelector('#image-brightness-and-contrast-editor-contrast');
    var contrastValue = root.querySelector('#image-brightness-and-contrast-editor-contrast-value');
    var result = root.querySelector('#image-brightness-and-contrast-editor-result');
    var status = root.querySelector('#image-brightness-and-contrast-editor-status');
    var visual = root.querySelector('#image-brightness-and-contrast-editor-visual');
    var preview = root.querySelector('#image-brightness-and-contrast-editor-preview');
    if (!fileInput || !result) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var lastBlob = null;
    var lastSummary = '';

    function brightnessAmount() {
      return clampAmount(parseInt(brightnessInput.value, 10));
    }

    function contrastAmount() {
      return clampAmount(parseInt(contrastInput.value, 10));
    }

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!currentSource) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick an image to see the sizes.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(currentWidth, currentHeight, brightnessAmount(), contrastAmount());
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-brightness-and-contrast-editor-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-brightness-and-contrast-editor-visual-bar';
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
      var changed = applyBrightnessAndContrast(imageData.data, brightnessAmount(), contrastAmount());
      var outData = new ImageData(new Uint8ClampedArray(changed), currentWidth, currentHeight);
      ctx.putImageData(outData, 0, 0);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The edited image could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, brightnessAmount(), contrastAmount(), blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image file. Pick an image file to edit it.';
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
      brightnessInput.value = '0';
      contrastInput.value = '0';
      brightnessValue.textContent = '0';
      contrastValue.textContent = '0';
      currentSource = null;
      currentName = 'image';
      currentWidth = 0;
      currentHeight = 0;
      lastBlob = null;
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Pick an image file to edit it.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    brightnessInput.addEventListener('input', function () {
      brightnessValue.textContent = String(brightnessAmount());
      processImage();
    });

    contrastInput.addEventListener('input', function () {
      contrastValue.textContent = String(contrastAmount());
      processImage();
    });

    root.querySelector('#image-brightness-and-contrast-editor-example').addEventListener('click', loadSample);

    root.querySelector('#image-brightness-and-contrast-editor-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-brightness-and-contrast-editor-download').addEventListener('click', function () {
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

    root.querySelector('#image-brightness-and-contrast-editor-clear').addEventListener('click', clearAll);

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
