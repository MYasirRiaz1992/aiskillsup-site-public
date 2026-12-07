(function () {
  'use strict';

  function rotatedDimensions(width, height, angle) {
    var turn = ((angle % 360) + 360) % 360;
    if (turn === 90 || turn === 270) {
      return { width: height, height: width };
    }
    return { width: width, height: height };
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-rotated.png';
  }

  function isValidImageType(fileType) {
    return typeof fileType === 'string' && fileType.indexOf('image/') === 0;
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

  function resultSummary(inputName, width, height, angle, bytes) {
    var rotated = rotatedDimensions(width, height, angle);
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Rotated ' + (inputName || 'image') + ' by ' + angle + ' degrees. Original size: ' + formatDimensions(width, height) + '. New size: ' + formatDimensions(rotated.width, rotated.height) + '. Output file: ' + outputFileName(inputName) + ' (' + sizeText + ').';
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

  function visualData(width, height, angle, bytes) {
    var rotated = rotatedDimensions(width, height, angle);
    var biggest = Math.max(width, height, rotated.width, rotated.height, 1);
    var sizeKb = bytes ? bytes / 1024 : 0;
    return {
      bars: [
        { label: 'Original width', value: width, percent: width / biggest * 100 },
        { label: 'Original height', value: height, percent: height / biggest * 100 },
        { label: 'New width', value: rotated.width, percent: rotated.width / biggest * 100 },
        { label: 'New height', value: rotated.height, percent: rotated.height / biggest * 100 },
        { label: 'Output size in KB', value: Math.round(sizeKb * 10) / 10, percent: Math.min(sizeKb, 100) }
      ],
      rotated: rotated
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { rotatedDimensions: rotatedDimensions, outputFileName: outputFileName, isValidImageType: isValidImageType, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-rotator"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-rotator-file');
    var angleSelect = root.querySelector('#image-rotator-angle');
    var result = root.querySelector('#image-rotator-result');
    var status = root.querySelector('#image-rotator-status');
    var visual = root.querySelector('#image-rotator-visual');
    var preview = root.querySelector('#image-rotator-preview');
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
        emptyLine.textContent = 'Pick an image to see the sizes.';
        visual.appendChild(emptyLine);
        return;
      }
      var angle = parseInt(angleSelect.value, 10) || 90;
      var data = visualData(currentWidth, currentHeight, angle, lastBlob ? lastBlob.size : 0);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-rotator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-rotator-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processImage() {
      if (!currentSource) { return; }
      var angle = parseInt(angleSelect.value, 10) || 90;
      var rotated = rotatedDimensions(currentWidth, currentHeight, angle);
      var canvas = document.createElement('canvas');
      canvas.width = rotated.width;
      canvas.height = rotated.height;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot rotate images.';
        return;
      }
      ctx.translate(rotated.width / 2, rotated.height / 2);
      ctx.rotate(angle * Math.PI / 180);
      ctx.drawImage(currentSource, -currentWidth / 2, -currentHeight / 2, currentWidth, currentHeight);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The rotated image could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, angle, blob.size);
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
      if (angleSelect) { angleSelect.value = '90'; }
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
      result.textContent = 'Pick an image file to rotate it.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    angleSelect.addEventListener('change', processImage);

    root.querySelector('#image-rotator-example').addEventListener('click', loadSample);

    root.querySelector('#image-rotator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-rotator-download').addEventListener('click', function () {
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

    root.querySelector('#image-rotator-clear').addEventListener('click', clearAll);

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
