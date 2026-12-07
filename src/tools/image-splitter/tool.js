(function () {
  'use strict';

  function splitRects(width, height, mode) {
    var w = Number(width);
    var h = Number(height);
    if (!(w > 0) || !(h > 0)) { return []; }
    var halfW = Math.floor(w / 2);
    var halfH = Math.floor(h / 2);
    if (mode === 'left-right') {
      return [
        { x: 0, y: 0, width: halfW, height: h },
        { x: halfW, y: 0, width: w - halfW, height: h }
      ];
    }
    if (mode === 'top-bottom') {
      return [
        { x: 0, y: 0, width: w, height: halfH },
        { x: 0, y: halfH, width: w, height: h - halfH }
      ];
    }
    if (mode === 'quarters') {
      return [
        { x: 0, y: 0, width: halfW, height: halfH },
        { x: halfW, y: 0, width: w - halfW, height: halfH },
        { x: 0, y: halfH, width: halfW, height: h - halfH },
        { x: halfW, y: halfH, width: w - halfW, height: h - halfH }
      ];
    }
    return [];
  }

  function partFileName(inputName, partIndex, partCount) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-part-' + (partIndex + 1) + '-of-' + partCount + '.png';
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

  function resultSummary(inputName, width, height, mode, partCount) {
    var rects = splitRects(width, height, mode);
    var first = rects[0] || { width: 0, height: 0 };
    return 'Split ' + (inputName || 'image') + ' (' + formatDimensions(width, height) + ') into ' + partCount + ' equal parts with the ' + mode + ' split in the browser. Each part is ' + formatDimensions(first.width, first.height) + '.';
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

  function visualData(width, height, partCount, partWidth, partHeight) {
    var biggest = Math.max(width, height, 1);
    return {
      bars: [
        { label: 'Full width', value: width, percent: width / biggest * 100 },
        { label: 'Full height', value: height, percent: height / biggest * 100 },
        { label: 'Parts', value: partCount, percent: partCount / 4 * 100 },
        { label: 'Part width', value: partWidth, percent: partWidth / biggest * 100 },
        { label: 'Part height', value: partHeight, percent: partHeight / biggest * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { splitRects: splitRects, partFileName: partFileName, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-splitter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-splitter-file');
    var modeSelect = root.querySelector('#image-splitter-mode');
    var partSelect = root.querySelector('#image-splitter-part');
    var result = root.querySelector('#image-splitter-result');
    var status = root.querySelector('#image-splitter-status');
    var visual = root.querySelector('#image-splitter-visual');
    var preview = root.querySelector('#image-splitter-preview');
    if (!fileInput || !result) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var currentMode = 'left-right';
    var partBlobs = [];
    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!currentSource) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick an image to see the part sizes.';
        visual.appendChild(emptyLine);
        return;
      }
      var rects = splitRects(currentWidth, currentHeight, currentMode);
      var first = rects[0] || { width: 0, height: 0 };
      var data = visualData(currentWidth, currentHeight, rects.length, first.width, first.height);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-splitter-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-splitter-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processSplit() {
      if (!currentSource) { return; }
      var rects = splitRects(currentWidth, currentHeight, currentMode);
      if (rects.length === 0) {
        result.textContent = 'That split mode is not known. Pick another split mode.';
        return;
      }
      partBlobs = [];
      var done = 0;
      var firstDataUrl = '';
      rects.forEach(function (rect, index) {
        var canvas = document.createElement('canvas');
        canvas.width = rect.width;
        canvas.height = rect.height;
        var ctx = canvas.getContext('2d');
        if (!ctx) {
          result.textContent = 'This browser cannot split images.';
          return;
        }
        ctx.drawImage(currentSource, rect.x, rect.y, rect.width, rect.height, 0, 0, rect.width, rect.height);
        if (index === 0) { firstDataUrl = canvas.toDataURL('image/png'); }
        canvas.toBlob(function (blob) {
          partBlobs[index] = blob || null;
          done += 1;
          if (done === rects.length) {
            preview.setAttribute('src', firstDataUrl);
            lastSummary = resultSummary(currentName, currentWidth, currentHeight, currentMode, rects.length);
            result.textContent = lastSummary;
            renderVisual();
          }
        }, 'image/png');
      });
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image. Pick an image file to split it.';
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
          processSplit();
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
      processSplit();
      if (status) { status.textContent = 'Sample picture loaded. It is 200 by 100 pixels.'; }
    }

    function clearAll() {
      fileInput.value = '';
      currentSource = null;
      currentName = 'image';
      currentWidth = 0;
      currentHeight = 0;
      partBlobs = [];
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Pick an image file to split it.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    modeSelect.addEventListener('change', function () {
      currentMode = modeSelect.value;
      processSplit();
    });

    root.querySelector('#image-splitter-example').addEventListener('click', loadSample);

    root.querySelector('#image-splitter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-splitter-download').addEventListener('click', function () {
      var partIndex = Number(partSelect.value) || 0;
      var blob = partBlobs[partIndex];
      if (!blob) {
        if (status) { status.textContent = 'Pick an image first, then download a part.'; }
        return;
      }
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', partFileName(currentName, partIndex, partBlobs.length));
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Part ' + (partIndex + 1) + ' downloaded.'; }
    });

    root.querySelector('#image-splitter-clear').addEventListener('click', clearAll);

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
