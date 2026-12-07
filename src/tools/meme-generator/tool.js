(function () {
  'use strict';

  function clampFontSize(size) {
    var n = Number(size);
    if (!(n > 0)) { return 40; }
    if (n < 10) { return 10; }
    if (n > 100) { return 100; }
    return Math.floor(n);
  }

  function textPositions(height, fontSize) {
    var h = Number(height);
    var size = clampFontSize(fontSize);
    if (!(h > 0)) { return { topY: 0, bottomY: 0 }; }
    return { topY: size + 10, bottomY: h - 10 };
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-meme.png';
  }

  function isValidHexColor(value) {
    return typeof value === 'string' && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value);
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

  function resultSummary(inputName, width, height, fontSize, color, bytes) {
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Made a meme from ' + (inputName || 'image') + ' (' + formatDimensions(width, height) + ') in the browser. Text size: ' + clampFontSize(fontSize) + ' pixels. Text colour: ' + color + '. Output file: ' + outputFileName(inputName) + ' (' + sizeText + ').';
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

  function visualData(width, height, fontSize, bytes) {
    var biggest = Math.max(width, height, 1);
    var sizeKb = bytes ? bytes / 1024 : 0;
    return {
      bars: [
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 },
        { label: 'Text size', value: clampFontSize(fontSize), percent: clampFontSize(fontSize) },
        { label: 'Output size in KB', value: Math.round(sizeKb * 10) / 10, percent: Math.min(sizeKb, 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampFontSize: clampFontSize, textPositions: textPositions, outputFileName: outputFileName, isValidHexColor: isValidHexColor, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="meme-generator"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#meme-generator-file');
    var topInput = root.querySelector('#meme-generator-top');
    var bottomInput = root.querySelector('#meme-generator-bottom');
    var sizeInput = root.querySelector('#meme-generator-size');
    var colorInput = root.querySelector('#meme-generator-color');
    var result = root.querySelector('#meme-generator-result');
    var status = root.querySelector('#meme-generator-status');
    var visual = root.querySelector('#meme-generator-visual');
    var preview = root.querySelector('#meme-generator-preview');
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
        emptyLine.textContent = 'Pick an image to see the meme size.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(currentWidth, currentHeight, sizeInput.value, lastBlob ? lastBlob.size : 0);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'meme-generator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'meme-generator-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processMeme() {
      if (!currentSource) { return; }
      var fontSize = clampFontSize(sizeInput.value);
      var color = isValidHexColor(colorInput.value) ? colorInput.value : '#ffffff';
      var positions = textPositions(currentHeight, fontSize);
      var canvas = document.createElement('canvas');
      canvas.width = currentWidth;
      canvas.height = currentHeight;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot make a meme.';
        return;
      }
      ctx.drawImage(currentSource, 0, 0, currentWidth, currentHeight);
      ctx.font = 'bold ' + fontSize + 'px sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = Math.max(2, Math.floor(fontSize / 8));
      ctx.strokeStyle = '#000000';
      ctx.fillStyle = color;
      var topText = (topInput.value || '').toUpperCase();
      var bottomText = (bottomInput.value || '').toUpperCase();
      if (topText) {
        ctx.strokeText(topText, Math.floor(currentWidth / 2), positions.topY);
        ctx.fillText(topText, Math.floor(currentWidth / 2), positions.topY);
      }
      if (bottomText) {
        ctx.strokeText(bottomText, Math.floor(currentWidth / 2), positions.bottomY);
        ctx.fillText(bottomText, Math.floor(currentWidth / 2), positions.bottomY);
      }
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The meme could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, fontSize, color, blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image. Pick an image file to make a meme.';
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
          processMeme();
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
      processMeme();
      if (status) { status.textContent = 'Sample picture loaded. It is 200 by 100 pixels.'; }
    }

    function clearAll() {
      fileInput.value = '';
      topInput.value = 'TOP TEXT';
      bottomInput.value = 'BOTTOM TEXT';
      sizeInput.value = '40';
      colorInput.value = '#ffffff';
      currentSource = null;
      currentName = 'image';
      currentWidth = 0;
      currentHeight = 0;
      lastBlob = null;
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Pick an image file to make a meme.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    topInput.addEventListener('input', processMeme);
    bottomInput.addEventListener('input', processMeme);
    sizeInput.addEventListener('input', processMeme);
    colorInput.addEventListener('input', processMeme);

    root.querySelector('#meme-generator-example').addEventListener('click', loadSample);

    root.querySelector('#meme-generator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#meme-generator-download').addEventListener('click', function () {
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

    root.querySelector('#meme-generator-clear').addEventListener('click', clearAll);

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
