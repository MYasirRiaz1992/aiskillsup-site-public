(function () {
  'use strict';

  function cropSquareRect(width, height) {
    var size = Math.min(width, height);
    var x = Math.floor((width - size) / 2);
    var y = Math.floor((height - size) / 2);
    return { x: x, y: y, size: size };
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-profile.png';
  }

  function isValidImageType(fileType) {
    return typeof fileType === 'string' && fileType.indexOf('image/') === 0;
  }

  function formatDimensions(width, height) {
    return width + ' by ' + height + ' pixels';
  }

  function resultSummary(inputName, width, height, shape) {
    var crop = cropSquareRect(width, height);
    return 'Made a profile picture from ' + (inputName || 'image') + '. Original size: ' + formatDimensions(width, height) + '. Square crop: ' + crop.size + ' by ' + crop.size + ' pixels, starting at ' + crop.x + ', ' + crop.y + '. Shape: ' + shape + '. Output: 512 by 512 pixels. Output file: ' + outputFileName(inputName) + '.';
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

  function visualData(width, height) {
    var crop = cropSquareRect(width, height);
    var biggest = Math.max(width, height, 512, 1);
    return {
      bars: [
        { label: 'Original width', value: width, percent: width / biggest * 100 },
        { label: 'Original height', value: height, percent: height / biggest * 100 },
        { label: 'Square crop size', value: crop.size, percent: crop.size / biggest * 100 },
        { label: 'Output width', value: 512, percent: 512 / biggest * 100 },
        { label: 'Output height', value: 512, percent: 512 / biggest * 100 }
      ],
      crop: crop
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { cropSquareRect: cropSquareRect, outputFileName: outputFileName, isValidImageType: isValidImageType, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="profile-picture-maker"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#profile-picture-maker-file');
    var shapeSelect = root.querySelector('#profile-picture-maker-shape');
    var result = root.querySelector('#profile-picture-maker-result');
    var status = root.querySelector('#profile-picture-maker-status');
    var visual = root.querySelector('#profile-picture-maker-visual');
    var preview = root.querySelector('#profile-picture-maker-preview');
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
      var data = visualData(currentWidth, currentHeight);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'profile-picture-maker-visual-track';
        var fill = document.createElement('div');
        fill.className = 'profile-picture-maker-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processImage() {
      if (!currentSource) { return; }
      var shape = shapeSelect ? shapeSelect.value : 'square';
      var crop = cropSquareRect(currentWidth, currentHeight);
      var canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot make profile pictures.';
        return;
      }
      if (shape === 'circle') {
        ctx.save();
        ctx.beginPath();
        ctx.arc(256, 256, 256, 0, Math.PI * 2);
        ctx.clip();
      }
      ctx.drawImage(currentSource, crop.x, crop.y, crop.size, crop.size, 0, 0, 512, 512);
      if (shape === 'circle') {
        ctx.restore();
      }
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The profile picture could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, shape);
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
      if (shapeSelect) { shapeSelect.value = 'square'; }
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
      result.textContent = 'Pick an image file to make a profile picture.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    if (shapeSelect) { shapeSelect.addEventListener('change', processImage); }

    root.querySelector('#profile-picture-maker-example').addEventListener('click', loadSample);

    root.querySelector('#profile-picture-maker-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#profile-picture-maker-download').addEventListener('click', function () {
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

    root.querySelector('#profile-picture-maker-clear').addEventListener('click', clearAll);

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
