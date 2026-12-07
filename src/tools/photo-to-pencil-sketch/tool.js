(function () {
  'use strict';

  function grayPixel(red, green, blue) {
    return Math.round(0.299 * red + 0.587 * green + 0.114 * blue);
  }

  function dodge(base, blend) {
    if (blend >= 255) { return 255; }
    var value = Math.round(base * 255 / (255 - blend));
    if (value > 255) { value = 255; }
    return value;
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-sketch.png';
  }

  function isValidImageType(fileType) {
    return typeof fileType === 'string' && fileType.indexOf('image/') === 0;
  }

  function formatDimensions(width, height) {
    return width + ' by ' + height + ' pixels';
  }

  function resultSummary(inputName, width, height) {
    return 'Turned ' + (inputName || 'image') + ' into a pencil sketch look. Size: ' + formatDimensions(width, height) + '. Output file: ' + outputFileName(inputName) + '. The result is a sketch look, not a real drawing.';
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

  function visualData() {
    var redGray = grayPixel(255, 0, 0);
    var greenGray = grayPixel(0, 255, 0);
    var blueGray = grayPixel(0, 0, 255);
    var dodgeValue = dodge(100, 100);
    return {
      bars: [
        { label: 'Gray of pure red', value: redGray, percent: redGray / 255 * 100 },
        { label: 'Gray of pure green', value: greenGray, percent: greenGray / 255 * 100 },
        { label: 'Gray of pure blue', value: blueGray, percent: blueGray / 255 * 100 },
        { label: 'Dodge of 100 with 100', value: dodgeValue, percent: dodgeValue / 255 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { grayPixel: grayPixel, dodge: dodge, outputFileName: outputFileName, isValidImageType: isValidImageType, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="photo-to-pencil-sketch"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#photo-to-pencil-sketch-file');
    var result = root.querySelector('#photo-to-pencil-sketch-result');
    var status = root.querySelector('#photo-to-pencil-sketch-status');
    var visual = root.querySelector('#photo-to-pencil-sketch-visual');
    var preview = root.querySelector('#photo-to-pencil-sketch-preview');
    if (!fileInput || !result) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var lastBlob = null;
    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!currentSource) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick an image to see the sketch values.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData();
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'photo-to-pencil-sketch-visual-track';
        var fill = document.createElement('div');
        fill.className = 'photo-to-pencil-sketch-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processImage() {
      if (!currentSource) { return; }
      var grayCanvas = document.createElement('canvas');
      grayCanvas.width = currentWidth;
      grayCanvas.height = currentHeight;
      var grayCtx = grayCanvas.getContext('2d');
      if (!grayCtx) {
        result.textContent = 'This browser cannot make pencil sketches.';
        return;
      }
      grayCtx.drawImage(currentSource, 0, 0);
      var grayData = grayCtx.getImageData(0, 0, currentWidth, currentHeight);
      var pixels = grayData.data;
      for (var p = 0; p < pixels.length; p += 4) {
        var gray = grayPixel(pixels[p], pixels[p + 1], pixels[p + 2]);
        pixels[p] = gray;
        pixels[p + 1] = gray;
        pixels[p + 2] = gray;
      }
      grayCtx.putImageData(grayData, 0, 0);

      var invertedCanvas = document.createElement('canvas');
      invertedCanvas.width = currentWidth;
      invertedCanvas.height = currentHeight;
      var invertedCtx = invertedCanvas.getContext('2d');
      if (!invertedCtx) {
        result.textContent = 'This browser cannot make pencil sketches.';
        return;
      }
      invertedCtx.drawImage(grayCanvas, 0, 0);
      var invertedData = invertedCtx.getImageData(0, 0, currentWidth, currentHeight);
      var invertedPixels = invertedData.data;
      for (var q = 0; q < invertedPixels.length; q += 4) {
        invertedPixels[q] = 255 - invertedPixels[q];
        invertedPixels[q + 1] = 255 - invertedPixels[q + 1];
        invertedPixels[q + 2] = 255 - invertedPixels[q + 2];
      }
      invertedCtx.putImageData(invertedData, 0, 0);

      var blurredCanvas = document.createElement('canvas');
      blurredCanvas.width = currentWidth;
      blurredCanvas.height = currentHeight;
      var blurredCtx = blurredCanvas.getContext('2d');
      if (!blurredCtx) {
        result.textContent = 'This browser cannot make pencil sketches.';
        return;
      }
      blurredCtx.filter = 'blur(3px)';
      blurredCtx.drawImage(invertedCanvas, 0, 0);
      var blurredData = blurredCtx.getImageData(0, 0, currentWidth, currentHeight);

      var outCanvas = document.createElement('canvas');
      outCanvas.width = currentWidth;
      outCanvas.height = currentHeight;
      var outCtx = outCanvas.getContext('2d');
      if (!outCtx) {
        result.textContent = 'This browser cannot make pencil sketches.';
        return;
      }
      var outData = outCtx.createImageData(currentWidth, currentHeight);
      var outPixels = outData.data;
      var blurredPixels = blurredData.data;
      for (var r = 0; r < outPixels.length; r += 4) {
        var sketch = dodge(pixels[r], blurredPixels[r]);
        outPixels[r] = sketch;
        outPixels[r + 1] = sketch;
        outPixels[r + 2] = sketch;
        outPixels[r + 3] = 255;
      }
      outCtx.putImageData(outData, 0, 0);
      outCanvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The sketch could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = outCanvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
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
      result.textContent = 'Pick an image file to turn it into a pencil sketch.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    root.querySelector('#photo-to-pencil-sketch-example').addEventListener('click', loadSample);

    root.querySelector('#photo-to-pencil-sketch-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#photo-to-pencil-sketch-download').addEventListener('click', function () {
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

    root.querySelector('#photo-to-pencil-sketch-clear').addEventListener('click', clearAll);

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
