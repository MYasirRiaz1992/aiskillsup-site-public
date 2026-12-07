(function () {
  'use strict';

  function cleanBase64(input) {
    var text = (input || '').replace(/\s+/g, '');
    var marker = text.indexOf(',');
    if (text.slice(0, 5) === 'data:' && marker !== -1) { text = text.slice(marker + 1); }
    return text;
  }

  function isValidBase64(input) {
    var text = cleanBase64(input);
    if (!text) { return false; }
    if (text.length % 4 !== 0) { return false; }
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(text)) { return false; }
    return true;
  }

  function decodedSize(input) {
    var text = cleanBase64(input);
    if (!isValidBase64(input)) { return 0; }
    var padding = 0;
    if (text.slice(-2) === '==') { padding = 2; } else if (text.slice(-1) === '=') { padding = 1; }
    return Math.floor(text.length * 3 / 4) - padding;
  }

  function buildDataUrl(input) {
    var text = cleanBase64(input);
    return 'data:image/png;base64,' + text;
  }

  function outputFileName() {
    return 'decoded-image.png';
  }

  function formatSize(bytes) {
    var size = Number(bytes) || 0;
    if (size < 1024) { return size + ' B'; }
    if (size < 1048576) { return (size / 1024).toFixed(1) + ' KB'; }
    return (size / 1048576).toFixed(1) + ' MB';
  }

  function resultSummary(width, height, bytes) {
    return 'Decoded the Base64 string into a picture in the browser. Size: ' + width + ' by ' + height + ' pixels. Decoded file: ' + outputFileName() + ' (' + formatSize(bytes) + ').';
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

  function visualData(inputLength, bytes, width, height) {
    var biggest = Math.max(inputLength, bytes, width, height, 1);
    return {
      bars: [
        { label: 'Base64 characters', value: inputLength, percent: inputLength / biggest * 100 },
        { label: 'Decoded bytes', value: bytes, percent: bytes / biggest * 100 },
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { cleanBase64: cleanBase64, isValidBase64: isValidBase64, decodedSize: decodedSize, buildDataUrl: buildDataUrl, outputFileName: outputFileName, formatSize: formatSize, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="base64-to-image-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#base64-to-image-converter-input');
    var result = root.querySelector('#base64-to-image-converter-result');
    var status = root.querySelector('#base64-to-image-converter-status');
    var visual = root.querySelector('#base64-to-image-converter-visual');
    var preview = root.querySelector('#base64-to-image-converter-preview');
    if (!input || !result) { return; }

    var lastBlob = null;
    var lastSummary = '';
    var currentWidth = 0;
    var currentHeight = 0;
    var currentBytes = 0;

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!lastBlob && !currentWidth) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Paste a Base64 string to see the sizes.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(input.value.length, currentBytes, currentWidth, currentHeight);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'base64-to-image-converter-visual-track';
        var fill = document.createElement('div');
        fill.className = 'base64-to-image-converter-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function showPicture() {
      var text = input.value;
      if (!isValidBase64(text)) {
        result.textContent = 'That is not a valid Base64 string. Paste a Base64 string made of letters, numbers, plus, slash and equals signs.';
        if (status) { status.textContent = ''; }
        return;
      }
      var dataUrl = buildDataUrl(text);
      var image = new Image();
      image.addEventListener('load', function () {
        currentWidth = image.naturalWidth || image.width;
        currentHeight = image.naturalHeight || image.height;
        currentBytes = decodedSize(text);
        preview.setAttribute('src', dataUrl);
        var binary = '';
        try { binary = window.atob(cleanBase64(text)); } catch (err) {
          result.textContent = 'That Base64 string could not be decoded. Paste a valid Base64 string.';
          return;
        }
        var bytesArray = new Uint8Array(binary.length);
        for (var i = 0; i < binary.length; i++) { bytesArray[i] = binary.charCodeAt(i); }
        lastBlob = new Blob([bytesArray], { type: 'image/png' });
        lastSummary = resultSummary(currentWidth, currentHeight, currentBytes);
        result.textContent = lastSummary;
        renderVisual();
      });
      image.addEventListener('error', function () {
        result.textContent = 'That Base64 string is valid, but it is not a picture. Paste Base64 code from a picture file.';
      });
      image.setAttribute('src', dataUrl);
    }

    function loadSample() {
      var sample = document.createElement('canvas');
      sample.width = 200;
      sample.height = 100;
      var ctx = sample.getContext('2d');
      drawSamplePicture(ctx, 200, 100);
      var dataUrl = sample.toDataURL('image/png');
      input.value = dataUrl.split(',')[1];
      showPicture();
      if (status) { status.textContent = 'Sample picture loaded. It is 200 by 100 pixels.'; }
    }

    function clearAll() {
      input.value = '';
      lastBlob = null;
      lastSummary = '';
      currentWidth = 0;
      currentHeight = 0;
      currentBytes = 0;
      preview.removeAttribute('src');
      result.textContent = 'Paste a Base64 string to see the picture.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    input.addEventListener('input', showPicture);

    root.querySelector('#base64-to-image-converter-example').addEventListener('click', loadSample);

    root.querySelector('#base64-to-image-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#base64-to-image-converter-download').addEventListener('click', function () {
      if (!lastBlob) {
        if (status) { status.textContent = 'Paste a Base64 string first, then download the result.'; }
        return;
      }
      var url = URL.createObjectURL(lastBlob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', outputFileName());
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#base64-to-image-converter-clear').addEventListener('click', clearAll);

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
