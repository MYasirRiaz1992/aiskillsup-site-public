(function () {
  'use strict';

  var TARGET_WIDTH = 413;
  var TARGET_HEIGHT = 531;

  function targetSize() {
    return { width: TARGET_WIDTH, height: TARGET_HEIGHT };
  }

  function cropRect(width, height) {
    var w = Number(width) || 0;
    var h = Number(height) || 0;
    var targetRatio = TARGET_WIDTH / TARGET_HEIGHT;
    var imageRatio = w / h;
    if (imageRatio > targetRatio) {
      var cropW = Math.floor(h * TARGET_WIDTH / TARGET_HEIGHT);
      return { x: Math.floor((w - cropW) / 2), y: 0, width: cropW, height: h };
    }
    var cropH = Math.floor(w * TARGET_HEIGHT / TARGET_WIDTH);
    return { x: 0, y: Math.floor((h - cropH) / 2), width: w, height: cropH };
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-passport-photo.png';
  }

  function formatSize(bytes) {
    var size = Number(bytes) || 0;
    if (size < 1024) { return size + ' B'; }
    if (size < 1048576) { return (size / 1024).toFixed(1) + ' KB'; }
    return (size / 1048576).toFixed(1) + ' MB';
  }

  function resultSummary(inputName, width, height, bytes) {
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Made a passport photo from ' + (inputName || 'image') + ' at ' + TARGET_WIDTH + ' by ' + TARGET_HEIGHT + ' pixels, which is 35 by 45 millimetres at 300 DPI, on a white background. The first picture was ' + width + ' by ' + height + ' pixels. Output file: ' + outputFileName(inputName) + ' (' + sizeText + '). The picture never leaves the browser. This tool makes a photo of the right size. It does not check whether the photo meets any official passport rules.';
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
    var biggest = Math.max(width, height, 1);
    return {
      bars: [
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 },
        { label: 'Passport width', value: TARGET_WIDTH, percent: TARGET_WIDTH / biggest * 100 },
        { label: 'Passport height', value: TARGET_HEIGHT, percent: TARGET_HEIGHT / biggest * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TARGET_WIDTH: TARGET_WIDTH, TARGET_HEIGHT: TARGET_HEIGHT, targetSize: targetSize, cropRect: cropRect, outputFileName: outputFileName, formatSize: formatSize, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="passport-photo-maker"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#passport-photo-maker-file');
    var result = root.querySelector('#passport-photo-maker-result');
    var status = root.querySelector('#passport-photo-maker-status');
    var visual = root.querySelector('#passport-photo-maker-visual');
    var preview = root.querySelector('#passport-photo-maker-preview');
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
        track.className = 'passport-photo-maker-visual-track';
        var fill = document.createElement('div');
        fill.className = 'passport-photo-maker-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processImage() {
      if (!currentSource) { return; }
      var box = cropRect(currentWidth, currentHeight);
      var canvas = document.createElement('canvas');
      canvas.width = TARGET_WIDTH;
      canvas.height = TARGET_HEIGHT;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot edit images.';
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, TARGET_WIDTH, TARGET_HEIGHT);
      ctx.drawImage(currentSource, box.x, box.y, box.width, box.height, 0, 0, TARGET_WIDTH, TARGET_HEIGHT);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The passport photo could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
    }

    function loadFile(file) {
      if (!file) { return; }
      if (typeof file.type !== 'string' || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image file. Pick an image file to make a passport photo.';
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
      if (status) { status.textContent = 'Sample picture loaded. It is 200 by 100 pixels, cropped and resized to 413 by 531 pixels.'; }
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
      result.textContent = 'Pick an image file to make a passport photo of 413 by 531 pixels.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    root.querySelector('#passport-photo-maker-example').addEventListener('click', loadSample);

    root.querySelector('#passport-photo-maker-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#passport-photo-maker-download').addEventListener('click', function () {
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

    root.querySelector('#passport-photo-maker-clear').addEventListener('click', clearAll);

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
