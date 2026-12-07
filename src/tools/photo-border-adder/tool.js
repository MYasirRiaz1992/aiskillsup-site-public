(function () {
  'use strict';

  function clampBorderWidth(width) {
    var n = Number(width);
    if (!(n > 0)) { return 10; }
    if (n < 1) { return 1; }
    if (n > 50) { return 50; }
    return Math.floor(n);
  }

  function newSize(width, height, border) {
    var w = Number(width);
    var h = Number(height);
    var b = clampBorderWidth(border);
    if (!(w > 0) || !(h > 0)) { return { width: 0, height: 0 }; }
    return { width: w + 2 * b, height: h + 2 * b };
  }

  function isValidHexColor(value) {
    return typeof value === 'string' && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value);
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-border.png';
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

  function resultSummary(inputName, width, height, border, color, bytes) {
    var size = newSize(width, height, border);
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Added a ' + clampBorderWidth(border) + ' pixel ' + color + ' border to ' + (inputName || 'image') + ' (' + formatDimensions(width, height) + ') in the browser. New size: ' + formatDimensions(size.width, size.height) + '. Output file: ' + outputFileName(inputName) + ' (' + sizeText + ').';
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

  function visualData(width, height, border, newWidth, newHeight, bytes) {
    var biggest = Math.max(newWidth, newHeight, 1);
    var sizeKb = bytes ? bytes / 1024 : 0;
    return {
      bars: [
        { label: 'Original width', value: width, percent: width / biggest * 100 },
        { label: 'Original height', value: height, percent: height / biggest * 100 },
        { label: 'Border width', value: clampBorderWidth(border), percent: clampBorderWidth(border) / 50 * 100 },
        { label: 'New width', value: newWidth, percent: newWidth / biggest * 100 },
        { label: 'New height', value: newHeight, percent: newHeight / biggest * 100 },
        { label: 'Output size in KB', value: Math.round(sizeKb * 10) / 10, percent: Math.min(sizeKb, 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampBorderWidth: clampBorderWidth, newSize: newSize, isValidHexColor: isValidHexColor, outputFileName: outputFileName, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="photo-border-adder"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#photo-border-adder-file');
    var widthInput = root.querySelector('#photo-border-adder-width');
    var colorInput = root.querySelector('#photo-border-adder-color');
    var result = root.querySelector('#photo-border-adder-result');
    var status = root.querySelector('#photo-border-adder-status');
    var visual = root.querySelector('#photo-border-adder-visual');
    var preview = root.querySelector('#photo-border-adder-preview');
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
        emptyLine.textContent = 'Pick an image to see the bordered size.';
        visual.appendChild(emptyLine);
        return;
      }
      var size = newSize(currentWidth, currentHeight, widthInput.value);
      var data = visualData(currentWidth, currentHeight, widthInput.value, size.width, size.height, lastBlob ? lastBlob.size : 0);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'photo-border-adder-visual-track';
        var fill = document.createElement('div');
        fill.className = 'photo-border-adder-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processBorder() {
      if (!currentSource) { return; }
      var border = clampBorderWidth(widthInput.value);
      var color = isValidHexColor(colorInput.value) ? colorInput.value : '#000000';
      var size = newSize(currentWidth, currentHeight, border);
      var canvas = document.createElement('canvas');
      canvas.width = size.width;
      canvas.height = size.height;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot add a border.';
        return;
      }
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, size.width, size.height);
      ctx.drawImage(currentSource, 0, 0, currentWidth, currentHeight, border, border, currentWidth, currentHeight);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The bordered picture could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, border, color, blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image. Pick an image file to add a border.';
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
          processBorder();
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
      drawSamplePicture(sample.getContext('2d'), 200, 100);
      currentSource = sample;
      currentName = 'sample.png';
      currentWidth = 200;
      currentHeight = 100;
      processBorder();
      if (status) { status.textContent = 'Sample picture loaded. It is 200 by 100 pixels.'; }
    }

    function clearAll() {
      fileInput.value = '';
      widthInput.value = '10';
      colorInput.value = '#000000';
      currentSource = null;
      currentName = 'image';
      currentWidth = 0;
      currentHeight = 0;
      lastBlob = null;
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Pick an image file to add a border.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    widthInput.addEventListener('input', processBorder);
    colorInput.addEventListener('input', processBorder);

    root.querySelector('#photo-border-adder-example').addEventListener('click', loadSample);

    root.querySelector('#photo-border-adder-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#photo-border-adder-download').addEventListener('click', function () {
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

    root.querySelector('#photo-border-adder-clear').addEventListener('click', clearAll);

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
