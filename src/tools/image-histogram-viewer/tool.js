(function () {
  'use strict';

  function clampByte(value) {
    var v = Math.round(Number(value) || 0);
    if (v < 0) { return 0; }
    if (v > 255) { return 255; }
    return v;
  }

  function brightnessOf(r, g, b) {
    return Math.round(0.299 * r + 0.587 * g + 0.114 * b);
  }

  function histogramFromBrightness(values) {
    var counts = [];
    var i;
    for (i = 0; i < 256; i = i + 1) { counts.push(0); }
    if (!values || typeof values !== 'object' || typeof values.length !== 'number') { return counts; }
    for (i = 0; i < values.length; i = i + 1) {
      counts[clampByte(values[i])] = counts[clampByte(values[i])] + 1;
    }
    return counts;
  }

  function histogramFromPixels(data) {
    var values = [];
    var i;
    if (!data || typeof data !== 'object' || typeof data.length !== 'number') { return histogramFromBrightness(values); }
    for (i = 0; i + 3 < data.length; i += 4) {
      values.push(brightnessOf(data[i], data[i + 1], data[i + 2]));
    }
    return histogramFromBrightness(values);
  }

  function histogramPeak(counts) {
    var bestLevel = 0;
    var bestCount = 0;
    var i;
    if (!counts || typeof counts.length !== 'number') { return { level: 0, count: 0 }; }
    for (i = 0; i < counts.length; i = i + 1) {
      if (counts[i] > bestCount) { bestCount = counts[i]; bestLevel = i; }
    }
    return { level: bestLevel, count: bestCount };
  }

  function countRange(counts, low, high) {
    var total = 0;
    var i;
    for (i = low; i <= high && i < counts.length; i = i + 1) { total = total + counts[i]; }
    return total;
  }

  function histogramSummary(counts, totalPixels) {
    var total = Number(totalPixels) || 0;
    var peak = histogramPeak(counts);
    var dark = countRange(counts, 0, 85);
    var mid = countRange(counts, 86, 170);
    var bright = countRange(counts, 171, 255);
    return 'Histogram for ' + total + ' pixels. Peak brightness: ' + peak.level + ' with ' + peak.count + ' pixels. Dark pixels (0 to 85): ' + dark + '. Mid pixels (86 to 170): ' + mid + '. Bright pixels (171 to 255): ' + bright + '.';
  }

  function drawSamplePicture(ctx, width, height) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, Math.floor(width / 3), height);
    ctx.fillStyle = '#808080';
    ctx.fillRect(Math.floor(width / 3), 0, Math.floor(width / 3), height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.floor(width * 2 / 3), 0, Math.ceil(width / 3), height);
  }

  function drawHistogramChart(ctx, counts, width, height) {
    var peak = histogramPeak(counts);
    var top = Math.max(peak.count, 1);
    var i;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#2563eb';
    for (i = 0; i < 256; i = i + 1) {
      var barHeight = counts[i] / top * height;
      ctx.fillRect(i, height - barHeight, 1, barHeight);
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampByte: clampByte, brightnessOf: brightnessOf, histogramFromBrightness: histogramFromBrightness, histogramFromPixels: histogramFromPixels, histogramPeak: histogramPeak, countRange: countRange, histogramSummary: histogramSummary, drawSamplePicture: drawSamplePicture, drawHistogramChart: drawHistogramChart };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }

  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-histogram-viewer"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-histogram-viewer-file');
    var result = root.querySelector('#image-histogram-viewer-result');
    var error = root.querySelector('#image-histogram-viewer-error');
    var status = root.querySelector('#image-histogram-viewer-status');
    var chart = root.querySelector('#image-histogram-viewer-chart');
    if (!fileInput || !result || !error || !status || !chart) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var lastSummary = '';

    function processImage() {
      if (!currentSource) { return; }
      var canvas = document.createElement('canvas');
      canvas.width = currentWidth;
      canvas.height = currentHeight;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        error.textContent = 'This browser cannot read images.';
        return;
      }
      ctx.drawImage(currentSource, 0, 0, currentWidth, currentHeight);
      var imageData = ctx.getImageData(0, 0, currentWidth, currentHeight);
      var counts = histogramFromPixels(imageData.data);
      var totalPixels = currentWidth * currentHeight;
      var chartCtx = chart.getContext('2d');
      if (chartCtx) { drawHistogramChart(chartCtx, counts, chart.width, chart.height); }
      lastSummary = histogramSummary(counts, totalPixels);
      result.textContent = lastSummary + ' Your image never leaves your browser.';
      error.textContent = '';
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        error.textContent = 'That file is not an image file. Pick an image file to see its histogram.';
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
          error.textContent = 'That file could not be read as an image. Pick another image file.';
        });
        image.setAttribute('src', reader.result);
      });
      reader.addEventListener('error', function () {
        error.textContent = 'That file could not be read. Pick another image file.';
      });
      reader.readAsDataURL(file);
    }

    function loadSample() {
      var sample = document.createElement('canvas');
      sample.width = 300;
      sample.height = 100;
      var ctx = sample.getContext('2d');
      drawSamplePicture(ctx, 300, 100);
      currentSource = sample;
      currentName = 'sample.png';
      currentWidth = 300;
      currentHeight = 100;
      processImage();
      status.textContent = 'Sample picture loaded. It has black, grey and white thirds, so the histogram has peaks at 0, 128 and 255.';
    }

    function clearAll() {
      fileInput.value = '';
      currentSource = null;
      currentName = 'image';
      currentWidth = 0;
      currentHeight = 0;
      lastSummary = '';
      var chartCtx = chart.getContext('2d');
      if (chartCtx) { chartCtx.clearRect(0, 0, chart.width, chart.height); }
      result.textContent = 'Pick an image file to see its histogram.';
      error.textContent = '';
      status.textContent = '';
      fileInput.focus();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    root.querySelector('#image-histogram-viewer-show').addEventListener('click', function () {
      error.textContent = '';
      status.textContent = '';
      if (!currentSource) {
        error.textContent = 'Pick an image file first, or press Try an example.';
        return;
      }
      processImage();
    });
    root.querySelector('#image-histogram-viewer-clear').addEventListener('click', clearAll);
    root.querySelector('#image-histogram-viewer-example').addEventListener('click', loadSample);
    root.querySelector('#image-histogram-viewer-copy').addEventListener('click', function () {
      if (lastSummary === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastSummary, status, 'Result copied.');
    });
    root.querySelector('#image-histogram-viewer-download').addEventListener('click', function () {
      if (lastSummary === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastSummary + '\n', 'image-histogram-viewer-result.txt');
      status.textContent = 'Result downloaded.';
    });

    fileInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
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
