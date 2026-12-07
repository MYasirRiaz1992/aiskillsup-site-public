(function () {
  'use strict';

  function cropRect(imgWidth, imgHeight, cropWidth, cropHeight) {
    if (!isFinite(imgWidth) || !isFinite(imgHeight) || imgWidth <= 0 || imgHeight <= 0) { return null; }
    var w = cropWidth;
    if (!isFinite(w) || w <= 0 || w > imgWidth) { w = imgWidth; }
    var h = cropHeight;
    if (!isFinite(h) || h <= 0 || h > imgHeight) { h = imgHeight; }
    return { x: Math.round((imgWidth - w) / 2), y: Math.round((imgHeight - h) / 2), width: Math.round(w), height: Math.round(h) };
  }

  function applySettings(r, g, b, grayscale, contrast) {
    var nr = r;
    var ng = g;
    var nb = b;
    if (grayscale) {
      var avg = Math.round((r + g + b) / 3);
      nr = avg;
      ng = avg;
      nb = avg;
    }
    var c = contrast;
    if (!isFinite(c)) { c = 100; }
    if (c < 0) { c = 0; }
    if (c > 200) { c = 200; }
    var level = c - 100;
    var factor = (259 * (level + 255)) / (255 * (259 - level));
    function adjust(v) {
      var out = Math.round(factor * (v - 128) + 128);
      if (out < 0) { return 0; }
      if (out > 255) { return 255; }
      return out;
    }
    return [adjust(nr), adjust(ng), adjust(nb)];
  }

  function rotateDimensions(width, height, steps) {
    var s = ((steps % 4) + 4) % 4;
    if (s % 2 === 1) { return { width: height, height: width }; }
    return { width: width, height: height };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { cropRect: cropRect, applySettings: applySettings, rotateDimensions: rotateDimensions };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="document-scanner"]');
    if (!root) { return; }
    var fileField = root.querySelector('#document-scanner-file');
    var cropWidthField = root.querySelector('#document-scanner-crop-width');
    var cropHeightField = root.querySelector('#document-scanner-crop-height');
    var contrastField = root.querySelector('#document-scanner-contrast');
    var grayscaleField = root.querySelector('#document-scanner-grayscale');
    var canvas = root.querySelector('#document-scanner-canvas');
    var result = root.querySelector('#document-scanner-result');
    var status = root.querySelector('#document-scanner-status');
    if (!fileField || !canvas || !result) { return; }

    var ctx = canvas.getContext('2d');
    var sourceImage = null;
    var sourceWidth = 0;
    var sourceHeight = 0;
    var rotationSteps = 0;
    var lastSummary = '';

    function drawProcessed() {
      if (!sourceImage) { return; }
      var rect = cropRect(sourceWidth, sourceHeight, Number(cropWidthField.value), Number(cropHeightField.value));
      if (!rect) { return; }
      var dims = rotateDimensions(rect.width, rect.height, rotationSteps);
      canvas.width = dims.width;
      canvas.height = dims.height;
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(rotationSteps * Math.PI / 2);
      ctx.drawImage(sourceImage, rect.x, rect.y, rect.width, rect.height, -rect.width / 2, -rect.height / 2, rect.width, rect.height);
      ctx.restore();
      var imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      var data = imageData.data;
      var grey = grayscaleField.checked;
      var contrast = Number(contrastField.value);
      for (var i = 0; i < data.length; i += 4) {
        var out = applySettings(data[i], data[i + 1], data[i + 2], grey, contrast);
        data[i] = out[0];
        data[i + 1] = out[1];
        data[i + 2] = out[2];
      }
      ctx.putImageData(imageData, 0, 0);
      var greyWord = grey ? 'grey' : 'colour';
      lastSummary = 'Document ready: ' + dims.width + ' by ' + dims.height + ' pixels, ' + greyWord + ', contrast ' + contrast + ', rotated ' + (rotationSteps * 90) + ' degrees. The image never left your browser, and no text was read from it.';
      result.textContent = lastSummary;
    }

    function loadPattern() {
      var pattern = document.createElement('canvas');
      pattern.width = 400;
      pattern.height = 300;
      var pctx = pattern.getContext('2d');
      pctx.fillStyle = '#e5e7eb';
      pctx.fillRect(0, 0, 400, 300);
      pctx.fillStyle = '#9ca3af';
      pctx.fillRect(40, 40, 320, 60);
      pctx.fillStyle = '#6b7280';
      for (var y = 130; y < 280; y += 24) {
        pctx.fillRect(40, y, 320, 8);
      }
      sourceImage = pattern;
      sourceWidth = 400;
      sourceHeight = 300;
      rotationSteps = 0;
      grayscaleField.checked = true;
      contrastField.value = '120';
      cropWidthField.value = '400';
      cropHeightField.value = '300';
      drawProcessed();
      if (status) { status.textContent = 'Example loaded. A grey test pattern was drawn, turned grey and given stronger contrast.'; }
    }

    function clearAll() {
      fileField.value = '';
      sourceImage = null;
      sourceWidth = 0;
      sourceHeight = 0;
      rotationSteps = 0;
      grayscaleField.checked = false;
      contrastField.value = '100';
      cropWidthField.value = '400';
      cropHeightField.value = '300';
      canvas.width = 400;
      canvas.height = 300;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      lastSummary = '';
      result.textContent = 'Choose an image to start, or press Try an example to see a test pattern.';
      if (status) { status.textContent = ''; }
    }

    fileField.addEventListener('change', function () {
      var file = fileField.files && fileField.files[0];
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image. Please choose an image file, such as a PNG or JPG photo of a document.';
        if (status) { status.textContent = 'Not an image file.'; }
        return;
      }
      var imgUrl = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        sourceImage = img;
        sourceWidth = img.naturalWidth;
        sourceHeight = img.naturalHeight;
        rotationSteps = 0;
        cropWidthField.value = String(sourceWidth);
        cropHeightField.value = String(sourceHeight);
        URL.revokeObjectURL(imgUrl);
        drawProcessed();
        if (status) { status.textContent = 'Image loaded.'; }
      };
      img.onerror = function () {
        URL.revokeObjectURL(imgUrl);
        result.textContent = 'That file could not be opened as an image. Please choose a different image file.';
        if (status) { status.textContent = 'Image could not be opened.'; }
      };
      img.setAttribute('src', imgUrl);
    });

    cropWidthField.addEventListener('input', drawProcessed);
    cropHeightField.addEventListener('input', drawProcessed);
    contrastField.addEventListener('input', drawProcessed);
    grayscaleField.addEventListener('change', drawProcessed);

    root.querySelector('#document-scanner-rotate').addEventListener('click', function () {
      rotationSteps = (rotationSteps + 1) % 4;
      drawProcessed();
      if (status) { status.textContent = 'Rotated to ' + (rotationSteps * 90) + ' degrees.'; }
    });

    root.querySelector('#document-scanner-example').addEventListener('click', loadPattern);

    root.querySelector('#document-scanner-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#document-scanner-download').addEventListener('click', function () {
      if (!sourceImage) {
        if (status) { status.textContent = 'Choose an image or load the example first.'; }
        return;
      }
      canvas.toBlob(function (blob) {
        if (!blob) {
          if (status) { status.textContent = 'The image could not be saved.'; }
          return;
        }
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'document-scanner.png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        if (status) { status.textContent = 'Image downloaded as a PNG.'; }
      }, 'image/png');
    });

    root.querySelector('#document-scanner-clear').addEventListener('click', clearAll);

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
