(function () {
  'use strict';

  function outputMime() {
    return 'image/png';
  }

  function outputExtension() {
    return 'png';
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '.' + outputExtension();
  }

  function isSvgText(text) {
    if (typeof text !== 'string') { return false; }
    var trimmed = text.replace(/^\s+/, '').replace(/\s+$/, '');
    if (trimmed.length < 10) { return false; }
    if (trimmed.indexOf('<svg') !== 0) { return false; }
    if (trimmed.indexOf('</svg>') === -1 && trimmed.indexOf('/>') === -1) { return false; }
    return true;
  }

  function readNumber(text, name) {
    var marker = name + '="';
    var at = text.indexOf(marker);
    if (at === -1) { return 0; }
    var start = at + marker.length;
    var end = text.indexOf('"', start);
    if (end === -1) { return 0; }
    var value = parseFloat(text.slice(start, end));
    return value > 0 ? value : 0;
  }

  function extractSvgSize(text) {
    if (!isSvgText(text)) { return { width: 0, height: 0 }; }
    var width = readNumber(text, 'width');
    var height = readNumber(text, 'height');
    if (width > 0 && height > 0) { return { width: Math.round(width), height: Math.round(height) }; }
    var viewAt = text.indexOf('viewBox="');
    if (viewAt !== -1) {
      var start = viewAt + 9;
      var end = text.indexOf('"', start);
      if (end !== -1) {
        var parts = text.slice(start, end).split(/\s+/);
        if (parts.length >= 4) {
          var vw = parseFloat(parts[2]);
          var vh = parseFloat(parts[3]);
          if (vw > 0 && vh > 0) { return { width: Math.round(vw), height: Math.round(vh) }; }
        }
      }
    }
    return { width: 200, height: 100 };
  }

  function sampleSvgText() {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100" viewBox="0 0 200 100"><rect width="200" height="100" fill="#2563eb"/><rect width="100" height="100" fill="#f59e0b"/><rect x="120" y="20" width="60" height="60" fill="#ffffff"/><text x="10" y="55" font-size="20" fill="#111111">Sample</text></svg>';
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
    return 'Converted ' + (inputName || 'image') + ' from SVG to PNG in the browser. Size: ' + formatDimensions(width, height) + '. Output file: ' + outputFileName(inputName) + ' (' + sizeText + ').';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { outputMime: outputMime, outputExtension: outputExtension, outputFileName: outputFileName, isSvgText: isSvgText, extractSvgSize: extractSvgSize, sampleSvgText: sampleSvgText, formatSize: formatSize, formatDimensions: formatDimensions, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="svg-to-png-converter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#svg-to-png-converter-file');
    var textInput = root.querySelector('#svg-to-png-converter-text');
    var result = root.querySelector('#svg-to-png-converter-result');
    var status = root.querySelector('#svg-to-png-converter-status');
    var visual = root.querySelector('#svg-to-png-converter-visual');
    var preview = root.querySelector('#svg-to-png-converter-preview');
    if (!textInput || !result) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var lastBlob = null;
    var lastSummary = '';
    var lastObjectUrl = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!currentSource) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Paste SVG text to see the sizes.';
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
        track.className = 'svg-to-png-converter-visual-track';
        var fill = document.createElement('div');
        fill.className = 'svg-to-png-converter-visual-bar';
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
        result.textContent = 'This browser cannot convert images.';
        return;
      }
      ctx.drawImage(currentSource, 0, 0, currentWidth, currentHeight);
      canvas.toBlob(function (blob) {
        if (!blob) {
          result.textContent = 'The converted image could not be made. Try another SVG picture.';
          return;
        }
        lastBlob = blob;
        var dataUrl = canvas.toDataURL(outputMime());
        preview.setAttribute('src', dataUrl);
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, blob.size);
        result.textContent = lastSummary;
        renderVisual();
      }, outputMime());
    }

    function convertSvgText(text, name) {
      if (!isSvgText(text)) {
        result.textContent = 'That text is not valid SVG. Paste SVG text that starts with <svg and ends with </svg>.';
        if (status) { status.textContent = ''; }
        return;
      }
      var size = extractSvgSize(text);
      currentName = name || 'image';
      currentWidth = size.width;
      currentHeight = size.height;
      if (lastObjectUrl) { URL.revokeObjectURL(lastObjectUrl); }
      var blob = new Blob([text], { type: 'image/svg+xml' });
      var objectUrl = URL.createObjectURL(blob);
      lastObjectUrl = objectUrl;
      var image = new Image();
      image.addEventListener('load', function () {
        currentSource = image;
        currentWidth = image.naturalWidth || size.width;
        currentHeight = image.naturalHeight || size.height;
        processImage();
      });
      image.addEventListener('error', function () {
        result.textContent = 'That SVG text could not be read as a picture. Check the SVG text and try again.';
      });
      image.setAttribute('src', objectUrl);
    }

    function loadFile(file) {
      if (!file) { return; }
      currentName = file.name || 'image';
      var reader = new FileReader();
      reader.addEventListener('load', function () {
        textInput.value = reader.result;
        convertSvgText(reader.result, currentName);
      });
      reader.addEventListener('error', function () {
        result.textContent = 'That file could not be read. Pick another SVG file.';
      });
      reader.readAsText(file);
    }

    function loadSample() {
      var sample = sampleSvgText();
      textInput.value = sample;
      currentName = 'sample.svg';
      convertSvgText(sample, 'sample.svg');
      if (status) { status.textContent = 'Sample SVG loaded. It is 200 by 100 pixels.'; }
    }

    function clearAll() {
      if (fileInput) { fileInput.value = ''; }
      textInput.value = '';
      currentSource = null;
      currentName = 'image';
      currentWidth = 0;
      currentHeight = 0;
      lastBlob = null;
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Paste SVG text to convert it to PNG.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        loadFile(fileInput.files && fileInput.files[0]);
      });
    }

    textInput.addEventListener('change', function () {
      convertSvgText(textInput.value, currentName);
    });

    root.querySelector('#svg-to-png-converter-example').addEventListener('click', loadSample);

    root.querySelector('#svg-to-png-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#svg-to-png-converter-download').addEventListener('click', function () {
      if (!lastBlob) {
        if (status) { status.textContent = 'Paste SVG text first, then download the result.'; }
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

    root.querySelector('#svg-to-png-converter-clear').addEventListener('click', clearAll);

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
