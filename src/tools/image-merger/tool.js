(function () {
  'use strict';

  function mergedSize(width1, height1, width2, height2, mode) {
    var w1 = Number(width1);
    var h1 = Number(height1);
    var w2 = Number(width2);
    var h2 = Number(height2);
    if (!(w1 > 0) || !(h1 > 0) || !(w2 > 0) || !(h2 > 0)) { return { width: 0, height: 0 }; }
    if (mode === 'side-by-side') {
      return { width: w1 + w2, height: Math.max(h1, h2) };
    }
    if (mode === 'stacked') {
      return { width: Math.max(w1, w2), height: h1 + h2 };
    }
    return { width: 0, height: 0 };
  }

  function placementRects(width1, height1, width2, height2, mode) {
    var size = mergedSize(width1, height1, width2, height2, mode);
    if (size.width === 0) { return []; }
    if (mode === 'side-by-side') {
      return [
        { x: 0, y: 0, width: width1, height: height1 },
        { x: width1, y: 0, width: width2, height: height2 }
      ];
    }
    return [
      { x: 0, y: 0, width: width1, height: height1 },
      { x: 0, y: height1, width: width2, height: height2 }
    ];
  }

  function outputFileName(firstName) {
    var base = (firstName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-merged.png';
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

  function resultSummary(firstName, secondName, width1, height1, width2, height2, mode, bytes) {
    var size = mergedSize(width1, height1, width2, height2, mode);
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Merged ' + (firstName || 'image') + ' (' + formatDimensions(width1, height1) + ') and ' + (secondName || 'image') + ' (' + formatDimensions(width2, height2) + ') ' + mode + ' in the browser. Merged size: ' + formatDimensions(size.width, size.height) + '. Output file: ' + outputFileName(firstName) + ' (' + sizeText + ').';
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

  function drawSamplePictureAlt(ctx, width, height) {
    ctx.fillStyle = '#7c3aed';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(Math.floor(width / 2), 0, Math.floor(width / 2), height);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(Math.floor(width / 2), Math.floor(height / 2), Math.floor(height * 0.3), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111111';
    ctx.font = '20px sans-serif';
    ctx.fillText('Sample 2', 10, Math.floor(height / 2));
  }

  function visualData(width1, height1, width2, height2, mergedWidth, mergedHeight, bytes) {
    var biggest = Math.max(width1, width2, mergedWidth, mergedHeight, 1);
    var sizeKb = bytes ? bytes / 1024 : 0;
    return {
      bars: [
        { label: 'First picture width', value: width1, percent: width1 / biggest * 100 },
        { label: 'Second picture width', value: width2, percent: width2 / biggest * 100 },
        { label: 'Merged width', value: mergedWidth, percent: mergedWidth / biggest * 100 },
        { label: 'Merged height', value: mergedHeight, percent: mergedHeight / biggest * 100 },
        { label: 'Output size in KB', value: Math.round(sizeKb * 10) / 10, percent: Math.min(sizeKb, 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mergedSize: mergedSize, placementRects: placementRects, outputFileName: outputFileName, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, drawSamplePictureAlt: drawSamplePictureAlt, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-merger"]');
    if (!root) { return; }
    var firstInput = root.querySelector('#image-merger-first');
    var secondInput = root.querySelector('#image-merger-second');
    var modeSelect = root.querySelector('#image-merger-mode');
    var result = root.querySelector('#image-merger-result');
    var status = root.querySelector('#image-merger-status');
    var visual = root.querySelector('#image-merger-visual');
    var preview = root.querySelector('#image-merger-preview');
    if (!firstInput || !secondInput || !result) { return; }

    var firstImage = null;
    var secondImage = null;
    var firstName = 'image';
    var secondName = 'image';
    var currentMode = 'side-by-side';
    var lastBlob = null;
    var lastSummary = '';

    function imageSize(image) {
      return { width: image.naturalWidth || image.width, height: image.naturalHeight || image.height };
    }

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!firstImage || !secondImage) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick two images to see the merged size.';
        visual.appendChild(emptyLine);
        return;
      }
      var firstSize = imageSize(firstImage);
      var secondSize = imageSize(secondImage);
      var size = mergedSize(firstSize.width, firstSize.height, secondSize.width, secondSize.height, currentMode);
      var data = visualData(firstSize.width, firstSize.height, secondSize.width, secondSize.height, size.width, size.height, lastBlob ? lastBlob.size : 0);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-merger-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-merger-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processMerge() {
      if (!firstImage || !secondImage) {
        result.textContent = 'Pick two image files to merge them.';
        renderVisual();
        return;
      }
      var firstSize = imageSize(firstImage);
      var secondSize = imageSize(secondImage);
      var size = mergedSize(firstSize.width, firstSize.height, secondSize.width, secondSize.height, currentMode);
      var rects = placementRects(firstSize.width, firstSize.height, secondSize.width, secondSize.height, currentMode);
      if (size.width === 0 || rects.length !== 2) {
        result.textContent = 'That merge direction is not known. Pick another direction.';
        return;
      }
      var canvas = document.createElement('canvas');
      canvas.width = size.width;
      canvas.height = size.height;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot merge images.';
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size.width, size.height);
      ctx.drawImage(firstImage, 0, 0, firstSize.width, firstSize.height, rects[0].x, rects[0].y, rects[0].width, rects[0].height);
      ctx.drawImage(secondImage, 0, 0, secondSize.width, secondSize.height, rects[1].x, rects[1].y, rects[1].width, rects[1].height);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The merged picture could not be made. Try other image files.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(firstName, secondName, firstSize.width, firstSize.height, secondSize.width, secondSize.height, currentMode, blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
    }

    function loadInto(file, slot) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        result.textContent = 'That file is not an image. Pick an image file.';
        return;
      }
      var reader = new FileReader();
      reader.addEventListener('load', function () {
        var image = new Image();
        image.addEventListener('load', function () {
          if (slot === 1) { firstImage = image; firstName = file.name || 'image'; }
          if (slot === 2) { secondImage = image; secondName = file.name || 'image'; }
          processMerge();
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
      var first = document.createElement('canvas');
      first.width = 200;
      first.height = 100;
      drawSamplePicture(first.getContext('2d'), 200, 100);
      var second = document.createElement('canvas');
      second.width = 100;
      second.height = 50;
      drawSamplePictureAlt(second.getContext('2d'), 100, 50);
      firstImage = first;
      secondImage = second;
      firstName = 'sample.png';
      secondName = 'sample2.png';
      lastBlob = null;
      processMerge();
      if (status) { status.textContent = 'Sample pictures loaded. The first is 200 by 100 pixels and the second is 100 by 50 pixels.'; }
    }

    function clearAll() {
      firstInput.value = '';
      secondInput.value = '';
      firstImage = null;
      secondImage = null;
      firstName = 'image';
      secondName = 'image';
      lastBlob = null;
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Pick two image files to merge them.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    firstInput.addEventListener('change', function () {
      loadInto(firstInput.files && firstInput.files[0], 1);
    });

    secondInput.addEventListener('change', function () {
      loadInto(secondInput.files && secondInput.files[0], 2);
    });

    modeSelect.addEventListener('change', function () {
      currentMode = modeSelect.value;
      processMerge();
    });

    root.querySelector('#image-merger-example').addEventListener('click', loadSample);

    root.querySelector('#image-merger-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-merger-download').addEventListener('click', function () {
      if (!lastBlob) {
        if (status) { status.textContent = 'Pick two images first, then download the result.'; }
        return;
      }
      var url = URL.createObjectURL(lastBlob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', outputFileName(firstName));
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#image-merger-clear').addEventListener('click', clearAll);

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
