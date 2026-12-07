(function () {
  'use strict';

  function resizeFit(width, height, targetWidth, targetHeight) {
    var scale = Math.min(targetWidth / width, targetHeight / height);
    return { width: Math.round(width * scale), height: Math.round(height * scale) };
  }

  function parsePreset(value) {
    var parts = String(value || '').split('x');
    var width = parseInt(parts[0], 10);
    var height = parseInt(parts[1], 10);
    if (!width || !height) { return { width: 1080, height: 1080 }; }
    return { width: width, height: height };
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-resized.png';
  }

  function isValidImageType(fileType) {
    return typeof fileType === 'string' && fileType.indexOf('image/') === 0;
  }

  function formatDimensions(width, height) {
    return width + ' by ' + height + ' pixels';
  }

  function resultSummary(inputName, width, height, targetWidth, targetHeight) {
    var fitted = resizeFit(width, height, targetWidth, targetHeight);
    return 'Resized ' + (inputName || 'image') + ' for a target of ' + formatDimensions(targetWidth, targetHeight) + '. Original size: ' + formatDimensions(width, height) + '. New size: ' + formatDimensions(fitted.width, fitted.height) + '. Output file: ' + outputFileName(inputName) + '.';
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

  function visualData(width, height, targetWidth, targetHeight) {
    var fitted = resizeFit(width, height, targetWidth, targetHeight);
    var biggest = Math.max(width, height, targetWidth, targetHeight, 1);
    return {
      bars: [
        { label: 'Original width', value: width, percent: width / biggest * 100 },
        { label: 'Original height', value: height, percent: height / biggest * 100 },
        { label: 'Target width', value: targetWidth, percent: targetWidth / biggest * 100 },
        { label: 'Target height', value: targetHeight, percent: targetHeight / biggest * 100 },
        { label: 'New width', value: fitted.width, percent: fitted.width / biggest * 100 },
        { label: 'New height', value: fitted.height, percent: fitted.height / biggest * 100 }
      ],
      fitted: fitted
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { resizeFit: resizeFit, parsePreset: parsePreset, outputFileName: outputFileName, isValidImageType: isValidImageType, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="social-media-image-resizer"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#social-media-image-resizer-file');
    var sizeSelect = root.querySelector('#social-media-image-resizer-size');
    var result = root.querySelector('#social-media-image-resizer-result');
    var status = root.querySelector('#social-media-image-resizer-status');
    var visual = root.querySelector('#social-media-image-resizer-visual');
    var preview = root.querySelector('#social-media-image-resizer-preview');
    if (!fileInput || !result) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var lastBlob = null;
    var lastSummary = '';

    function currentTarget() {
      return parsePreset(sizeSelect ? sizeSelect.value : '1080x1080');
    }

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!currentSource) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick an image to see the sizes.';
        visual.appendChild(emptyLine);
        return;
      }
      var target = currentTarget();
      var data = visualData(currentWidth, currentHeight, target.width, target.height);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'social-media-image-resizer-visual-track';
        var fill = document.createElement('div');
        fill.className = 'social-media-image-resizer-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processImage() {
      if (!currentSource) { return; }
      var target = currentTarget();
      var fitted = resizeFit(currentWidth, currentHeight, target.width, target.height);
      var canvas = document.createElement('canvas');
      canvas.width = fitted.width;
      canvas.height = fitted.height;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot resize images.';
        return;
      }
      ctx.drawImage(currentSource, 0, 0, fitted.width, fitted.height);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The resized image could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, target.width, target.height);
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
      if (sizeSelect) { sizeSelect.value = '1080x1080'; }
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
      result.textContent = 'Pick an image file to resize it.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    if (sizeSelect) { sizeSelect.addEventListener('change', processImage); }

    root.querySelector('#social-media-image-resizer-example').addEventListener('click', loadSample);

    root.querySelector('#social-media-image-resizer-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#social-media-image-resizer-download').addEventListener('click', function () {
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

    root.querySelector('#social-media-image-resizer-clear').addEventListener('click', clearAll);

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
