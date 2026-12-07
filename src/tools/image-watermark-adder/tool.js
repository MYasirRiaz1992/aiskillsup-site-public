(function () {
  'use strict';

  function watermarkPosition(position, imageWidth, imageHeight, textWidth, textHeight, padding) {
    var pad = Number(padding);
    if (!(pad >= 0)) { pad = 10; }
    var x = pad;
    var y = pad;
    if (position === 'top-left') { x = pad; y = pad; }
    else if (position === 'top-right') { x = imageWidth - textWidth - pad; y = pad; }
    else if (position === 'bottom-left') { x = pad; y = imageHeight - textHeight - pad; }
    else if (position === 'bottom-right') { x = imageWidth - textWidth - pad; y = imageHeight - textHeight - pad; }
    else if (position === 'centre') { x = Math.floor((imageWidth - textWidth) / 2); y = Math.floor((imageHeight - textHeight) / 2); }
    else { x = pad; y = pad; }
    if (x < 0) { x = 0; }
    if (y < 0) { y = 0; }
    return { x: x, y: y };
  }

  function clampOpacity(value) {
    var number = Number(value);
    if (isNaN(number)) { return 0.5; }
    if (number < 0.1) { return 0.1; }
    if (number > 1) { return 1; }
    return number;
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-watermarked.png';
  }

  function formatSize(bytes) {
    var size = Number(bytes) || 0;
    if (size < 1024) { return size + ' B'; }
    if (size < 1048576) { return (size / 1024).toFixed(1) + ' KB'; }
    return (size / 1048576).toFixed(1) + ' MB';
  }

  function resultSummary(inputName, text, position, opacity, width, height, bytes) {
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Added the watermark "' + text + '" at ' + position + ' with opacity ' + opacity + ' on ' + (inputName || 'image') + ' in the browser. Size: ' + width + ' by ' + height + ' pixels. Output file: ' + outputFileName(inputName) + ' (' + sizeText + ').';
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

  function visualData(width, height, opacity) {
    var biggest = Math.max(width, height, 1);
    return {
      bars: [
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 },
        { label: 'Opacity percent', value: Math.round(opacity * 100), percent: opacity * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { watermarkPosition: watermarkPosition, clampOpacity: clampOpacity, outputFileName: outputFileName, formatSize: formatSize, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-watermark-adder"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-watermark-adder-file');
    var textInput = root.querySelector('#image-watermark-adder-text');
    var positionSelect = root.querySelector('#image-watermark-adder-position');
    var opacityInput = root.querySelector('#image-watermark-adder-opacity');
    var result = root.querySelector('#image-watermark-adder-result');
    var status = root.querySelector('#image-watermark-adder-status');
    var visual = root.querySelector('#image-watermark-adder-visual');
    var preview = root.querySelector('#image-watermark-adder-preview');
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
      var data = visualData(currentWidth, currentHeight, clampOpacity(opacityInput.value));
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-watermark-adder-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-watermark-adder-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processImage() {
      if (!currentSource) { return; }
      var text = textInput.value || 'AISkillsUp';
      var canvas = document.createElement('canvas');
      canvas.width = currentWidth;
      canvas.height = currentHeight;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot edit images.';
        return;
      }
      ctx.drawImage(currentSource, 0, 0, currentWidth, currentHeight);
      var fontSize = Math.max(16, Math.floor(currentHeight / 8));
      ctx.font = 'bold ' + fontSize + 'px sans-serif';
      var textWidth = ctx.measureText(text).width;
      var pos = watermarkPosition(positionSelect.value, currentWidth, currentHeight, textWidth, fontSize, 10);
      ctx.globalAlpha = clampOpacity(opacityInput.value);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, pos.x, pos.y + fontSize);
      ctx.globalAlpha = 1;
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The watermarked image could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, text, positionSelect.value, clampOpacity(opacityInput.value), currentWidth, currentHeight, blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image file. Pick an image file to add a watermark.';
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
      result.textContent = 'Pick an image file to add a watermark.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });
    textInput.addEventListener('input', processImage);
    positionSelect.addEventListener('change', processImage);
    opacityInput.addEventListener('input', processImage);

    root.querySelector('#image-watermark-adder-example').addEventListener('click', loadSample);

    root.querySelector('#image-watermark-adder-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-watermark-adder-download').addEventListener('click', function () {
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

    root.querySelector('#image-watermark-adder-clear').addEventListener('click', clearAll);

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
