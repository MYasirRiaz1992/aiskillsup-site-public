(function () {
  'use strict';

  function layoutRects(layout, width, height, count) {
    var w = Number(width);
    var h = Number(height);
    var n = Math.floor(Number(count));
    if (!(w > 0) || !(h > 0) || n < 2 || n > 4) { return []; }
    var rects = [];
    var i;
    if (layout === 'side-by-side') {
      var cellW = w / n;
      for (i = 0; i < n; i++) {
        rects.push({ x: Math.round(i * cellW), y: 0, width: Math.round(cellW), height: h });
      }
      rects[n - 1].width = w - rects[n - 1].x;
      return rects;
    }
    if (layout === 'grid') {
      var gridW = Math.floor(w / 2);
      var gridH = Math.floor(h / 2);
      var positions = [
        { x: 0, y: 0 },
        { x: gridW, y: 0 },
        { x: 0, y: gridH },
        { x: gridW, y: gridH }
      ];
      for (i = 0; i < n; i++) {
        rects.push({ x: positions[i].x, y: positions[i].y, width: gridW, height: gridH });
      }
      return rects;
    }
    if (layout === 'stacked') {
      var cellH = h / n;
      for (i = 0; i < n; i++) {
        rects.push({ x: 0, y: Math.round(i * cellH), width: w, height: Math.round(cellH) });
      }
      rects[n - 1].height = h - rects[n - 1].y;
      return rects;
    }
    return [];
  }

  function collageSize(layout, count) {
    var rects = layoutRects(layout, 800, 400, count);
    if (rects.length === 0) { return { width: 0, height: 0 }; }
    return { width: 800, height: 400 };
  }

  function outputFileName(inputName) {
    var base = (inputName || 'collage').replace(/\.[^.]*$/, '');
    if (!base) { base = 'collage'; }
    return base + '-collage.png';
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

  function resultSummary(count, layout, width, height, bytes) {
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Made a collage from ' + count + ' pictures with the ' + layout + ' layout in the browser. Size: ' + formatDimensions(width, height) + '. Output file: ' + outputFileName('collage') + ' (' + sizeText + ').';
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

  function visualData(width, height, bytes, count) {
    var biggest = Math.max(width, height, 1);
    var sizeKb = bytes ? bytes / 1024 : 0;
    return {
      bars: [
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 },
        { label: 'Pictures in the collage', value: count, percent: count / 4 * 100 },
        { label: 'Output size in KB', value: Math.round(sizeKb * 10) / 10, percent: Math.min(sizeKb, 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { layoutRects: layoutRects, collageSize: collageSize, outputFileName: outputFileName, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, drawSamplePictureAlt: drawSamplePictureAlt, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-collage-maker"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-collage-maker-file');
    var layoutSelect = root.querySelector('#image-collage-maker-layout');
    var result = root.querySelector('#image-collage-maker-result');
    var status = root.querySelector('#image-collage-maker-status');
    var visual = root.querySelector('#image-collage-maker-visual');
    var preview = root.querySelector('#image-collage-maker-preview');
    if (!fileInput || !result) { return; }

    var images = [];
    var currentLayout = 'side-by-side';
    var lastBlob = null;
    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (images.length < 2) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick images to see the collage size.';
        visual.appendChild(emptyLine);
        return;
      }
      var size = collageSize(currentLayout, images.length);
      var data = visualData(size.width, size.height, lastBlob ? lastBlob.size : 0, images.length);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-collage-maker-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-collage-maker-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processCollage() {
      if (images.length < 2) {
        result.textContent = 'Pick at least 2 images to make a collage. You can pick up to 4.';
        renderVisual();
        return;
      }
      var size = collageSize(currentLayout, images.length);
      var rects = layoutRects(currentLayout, size.width, size.height, images.length);
      var canvas = document.createElement('canvas');
      canvas.width = size.width;
      canvas.height = size.height;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot make a collage.';
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size.width, size.height);
      for (var i = 0; i < images.length; i++) {
        var rect = rects[i];
        ctx.drawImage(images[i], 0, 0, images[i].width, images[i].height, rect.x, rect.y, rect.width, rect.height);
      }
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The collage could not be made. Try other image files.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL('image/png');
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(images.length, currentLayout, size.width, size.height, blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, 'image/png');
    }

    function loadFiles(fileList) {
      var files = [];
      for (var i = 0; i < fileList.length && files.length < 4; i++) {
        files.push(fileList[i]);
      }
      if (files.length < 2) {
        result.textContent = 'Pick at least 2 images to make a collage. You can pick up to 4.';
        return;
      }
      var bad = false;
      for (var j = 0; j < files.length; j++) {
        if (!files[j].type || files[j].type.indexOf('image/') !== 0) { bad = true; }
      }
      if (bad) {
        result.textContent = 'One of the files is not an image. Pick image files only.';
        return;
      }
      images = [];
      lastBlob = null;
      var loaded = 0;
      files.forEach(function (file) {
        var reader = new FileReader();
        reader.addEventListener('load', function () {
          var image = new Image();
          image.addEventListener('load', function () {
            images.push(image);
            loaded += 1;
            if (loaded === files.length) { processCollage(); }
          });
          image.addEventListener('error', function () {
            result.textContent = 'One file could not be read as an image. Pick other image files.';
          });
          image.setAttribute('src', reader.result);
        });
        reader.addEventListener('error', function () {
          result.textContent = 'One file could not be read. Pick other image files.';
        });
        reader.readAsDataURL(file);
      });
    }

    function loadSample() {
      var first = document.createElement('canvas');
      first.width = 200;
      first.height = 100;
      drawSamplePicture(first.getContext('2d'), 200, 100);
      var second = document.createElement('canvas');
      second.width = 200;
      second.height = 100;
      drawSamplePictureAlt(second.getContext('2d'), 200, 100);
      images = [first, second];
      lastBlob = null;
      processCollage();
      if (status) { status.textContent = 'Sample pictures loaded. The collage is 800 by 400 pixels.'; }
    }

    function clearAll() {
      fileInput.value = '';
      images = [];
      lastBlob = null;
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Pick 2 to 4 image files to make a collage.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFiles(fileInput.files || []);
    });

    layoutSelect.addEventListener('change', function () {
      currentLayout = layoutSelect.value;
      processCollage();
    });

    root.querySelector('#image-collage-maker-example').addEventListener('click', loadSample);

    root.querySelector('#image-collage-maker-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-collage-maker-download').addEventListener('click', function () {
      if (!lastBlob) {
        if (status) { status.textContent = 'Pick images first, then download the result.'; }
        return;
      }
      var url = URL.createObjectURL(lastBlob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', outputFileName('collage'));
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#image-collage-maker-clear').addEventListener('click', clearAll);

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
