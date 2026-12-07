(function () {
  'use strict';

  function frameCanvasSize(width, height, frame) {
    if (frame === 'phone') {
      return { width: width + 40, height: height + 40 };
    }
    return { width: width, height: height + 36 };
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-mockup.png';
  }

  function isValidImageType(fileType) {
    return typeof fileType === 'string' && fileType.indexOf('image/') === 0;
  }

  function formatDimensions(width, height) {
    return width + ' by ' + height + ' pixels';
  }

  function resultSummary(inputName, width, height, frame) {
    var framed = frameCanvasSize(width, height, frame);
    var frameName = frame === 'phone' ? 'phone' : 'browser window';
    return 'Put ' + (inputName || 'image') + ' in a ' + frameName + ' frame. Original size: ' + formatDimensions(width, height) + '. Framed size: ' + formatDimensions(framed.width, framed.height) + '. Output file: ' + outputFileName(inputName) + '.';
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

  function visualData(width, height, frame) {
    var framed = frameCanvasSize(width, height, frame);
    var biggest = Math.max(width, height, framed.width, framed.height, 1);
    return {
      bars: [
        { label: 'Original width', value: width, percent: width / biggest * 100 },
        { label: 'Original height', value: height, percent: height / biggest * 100 },
        { label: 'Framed width', value: framed.width, percent: framed.width / biggest * 100 },
        { label: 'Framed height', value: framed.height, percent: framed.height / biggest * 100 }
      ],
      framed: framed
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { frameCanvasSize: frameCanvasSize, outputFileName: outputFileName, isValidImageType: isValidImageType, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="screenshot-mockup-frame-generator"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#screenshot-mockup-frame-generator-file');
    var frameSelect = root.querySelector('#screenshot-mockup-frame-generator-frame');
    var result = root.querySelector('#screenshot-mockup-frame-generator-result');
    var status = root.querySelector('#screenshot-mockup-frame-generator-status');
    var visual = root.querySelector('#screenshot-mockup-frame-generator-visual');
    var preview = root.querySelector('#screenshot-mockup-frame-generator-preview');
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
      var frame = frameSelect ? frameSelect.value : 'browser';
      var data = visualData(currentWidth, currentHeight, frame);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'screenshot-mockup-frame-generator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'screenshot-mockup-frame-generator-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function drawBrowserFrame(ctx, width, height) {
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(0, 0, width, 36);
      var dots = ['#ef4444', '#f59e0b', '#22c55e'];
      for (var i = 0; i < dots.length; i++) {
        ctx.fillStyle = dots[i];
        ctx.beginPath();
        ctx.arc(20 + i * 24, 18, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(84, 10, Math.max(width - 100, 40), 16);
    }

    function drawPhoneFrame(ctx, width, height) {
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = '#f9fafb';
      ctx.fillRect(8, 8, width - 16, height - 16);
    }

    function processImage() {
      if (!currentSource) { return; }
      var frame = frameSelect ? frameSelect.value : 'browser';
      var framed = frameCanvasSize(currentWidth, currentHeight, frame);
      var canvas = document.createElement('canvas');
      canvas.width = framed.width;
      canvas.height = framed.height;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot make framed screenshots.';
        return;
      }
      if (frame === 'phone') {
        drawPhoneFrame(ctx, framed.width, framed.height);
        ctx.drawImage(currentSource, 20, 20, currentWidth, currentHeight);
      } else {
        drawBrowserFrame(ctx, framed.width, framed.height);
        ctx.drawImage(currentSource, 0, 36, currentWidth, currentHeight);
      }
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The framed screenshot could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, frame);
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
      if (frameSelect) { frameSelect.value = 'browser'; }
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
      result.textContent = 'Pick an image file to put it in a frame.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    if (frameSelect) { frameSelect.addEventListener('change', processImage); }

    root.querySelector('#screenshot-mockup-frame-generator-example').addEventListener('click', loadSample);

    root.querySelector('#screenshot-mockup-frame-generator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#screenshot-mockup-frame-generator-download').addEventListener('click', function () {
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

    root.querySelector('#screenshot-mockup-frame-generator-clear').addEventListener('click', clearAll);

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
