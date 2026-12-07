(function () {
  'use strict';

  function outputMime() {
    return 'image/x-icon';
  }

  function outputExtension() {
    return 'ico';
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '.' + outputExtension();
  }

  function isValidImageType(fileType) {
    return typeof fileType === 'string' && fileType.indexOf('image/') === 0;
  }

  function pngSignatureBytes() {
    return [137, 80, 78, 71, 13, 10, 26, 10];
  }

  function hasPngSignature(bytes) {
    if (!bytes || bytes.length < 8) { return false; }
    var sig = pngSignatureBytes();
    for (var i = 0; i < 8; i++) {
      if (bytes[i] !== sig[i]) { return false; }
    }
    return true;
  }

  function containsPngData(bytes) {
    if (!bytes || bytes.length < 8) { return false; }
    var sig = pngSignatureBytes();
    for (var start = 0; start + 8 <= bytes.length; start++) {
      var found = true;
      for (var i = 0; i < 8; i++) {
        if (bytes[start + i] !== sig[i]) { found = false; break; }
      }
      if (found) { return true; }
    }
    return false;
  }

  function buildIcoFile(pngBytes, width, height) {
    if (!pngBytes || !hasPngSignature(pngBytes)) { return null; }
    var w = Math.round(Number(width)) || 0;
    var h = Math.round(Number(height)) || 0;
    if (w <= 0 || h <= 0) { return null; }
    var size = pngBytes.length;
    var out = new Uint8Array(22 + size);
    out[0] = 0; out[1] = 0; out[2] = 1; out[3] = 0;
    out[4] = 1; out[5] = 0;
    out[6] = w >= 256 ? 0 : w;
    out[7] = h >= 256 ? 0 : h;
    out[8] = 0; out[9] = 0;
    out[10] = 1; out[11] = 0;
    out[12] = 32; out[13] = 0;
    out[14] = size & 255;
    out[15] = (size >> 8) & 255;
    out[16] = (size >> 16) & 255;
    out[17] = (size >> 24) & 255;
    out[18] = 22; out[19] = 0; out[20] = 0; out[21] = 0;
    for (var i = 0; i < size; i++) { out[22 + i] = pngBytes[i]; }
    return out;
  }

  function isIcoBytes(bytes) {
    if (!bytes || bytes.length < 22) { return false; }
    return bytes[0] === 0 && bytes[1] === 0 && bytes[2] === 1 && bytes[3] === 0 && bytes[4] === 1 && bytes[5] === 0;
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

  function resultSummary(inputName, width, height, bytes) {
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Made ' + outputFileName(inputName) + ' from ' + (inputName || 'image') + ' in the browser. Icon size: ' + formatDimensions(width, height) + '. Output file: ' + outputFileName(inputName) + ' (' + sizeText + ').';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { outputMime: outputMime, outputExtension: outputExtension, outputFileName: outputFileName, isValidImageType: isValidImageType, pngSignatureBytes: pngSignatureBytes, hasPngSignature: hasPngSignature, containsPngData: containsPngData, buildIcoFile: buildIcoFile, isIcoBytes: isIcoBytes, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="ico-converter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#ico-converter-file');
    var result = root.querySelector('#ico-converter-result');
    var status = root.querySelector('#ico-converter-status');
    var visual = root.querySelector('#ico-converter-visual');
    var preview = root.querySelector('#ico-converter-preview');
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
      var data = visualData(currentWidth, currentHeight, lastBlob ? lastBlob.size : 0);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'ico-converter-visual-track';
        var fill = document.createElement('div');
        fill.className = 'ico-converter-visual-bar';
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
        result.textContent = 'This browser cannot make icon files.';
        return;
      }
      ctx.drawImage(currentSource, 0, 0, currentWidth, currentHeight);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The icon file could not be made. Try another image file.';
          return;
        }
        blob.arrayBuffer().then(function (buffer) {
          var pngBytes = new Uint8Array(buffer);
          var icoBytes = buildIcoFile(pngBytes, currentWidth, currentHeight);
          if (!icoBytes) {
            result.textContent = 'The icon file could not be made. Try another image file.';
            return;
          }
          lastBlob = new Blob([icoBytes], { type: outputMime() });
          var dataUrl = canvas.toDataURL('image/png');
          preview.setAttribute('src', dataUrl);
          lastSummary = resultSummary(currentName, currentWidth, currentHeight, lastBlob.size);
          result.textContent = lastSummary;
          renderVisual();
        });
      }, 'image/png');
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!isValidImageType(file.type)) {
        result.textContent = 'That file is not an image file. Pick an image file to make an icon.';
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
      result.textContent = 'Pick an image file to make an ICO icon.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    root.querySelector('#ico-converter-example').addEventListener('click', loadSample);

    root.querySelector('#ico-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#ico-converter-download').addEventListener('click', function () {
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

    root.querySelector('#ico-converter-clear').addEventListener('click', clearAll);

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
