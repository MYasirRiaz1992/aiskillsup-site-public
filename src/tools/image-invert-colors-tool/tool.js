(function () {
  'use strict';

  function clampByte(value) {
    var v = Math.round(Number(value) || 0);
    if (v < 0) { return 0; }
    if (v > 255) { return 255; }
    return v;
  }

  function invertPixel(r, g, b) {
    return [255 - clampByte(r), 255 - clampByte(g), 255 - clampByte(b)];
  }

  function invertData(data) {
    var out = [];
    var i;
    if (!data || typeof data !== 'object' || typeof data.length !== 'number') { return out; }
    for (i = 0; i < data.length; i = i + 1) { out.push(data[i]); }
    for (i = 0; i + 3 < out.length; i += 4) {
      var changed = invertPixel(out[i], out[i + 1], out[i + 2]);
      out[i] = changed[0];
      out[i + 1] = changed[1];
      out[i + 2] = changed[2];
    }
    return out;
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-inverted.png';
  }

  function formatSize(bytes) {
    var size = Number(bytes) || 0;
    if (size < 1024) { return size + ' B'; }
    if (size < 1048576) { return (size / 1024).toFixed(1) + ' KB'; }
    return (size / 1048576).toFixed(1) + ' MB';
  }

  function resultSummary(inputName, width, height, bytes) {
    var sizeText = bytes ? formatSize(bytes) : 'unknown size';
    return 'Inverted ' + (inputName || 'image') + ' in your browser. Size: ' + width + ' by ' + height + ' pixels. Output file: ' + outputFileName(inputName) + ' (' + sizeText + '). A white pixel (255, 255, 255) becomes black (0, 0, 0), and a red pixel (255, 0, 0) becomes cyan (0, 255, 255). Your image never leaves your browser.';
  }

  function drawSamplePicture(ctx, width, height) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, Math.floor(width / 2), height);
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(Math.floor(width / 2), 0, Math.ceil(width / 2), height);
    ctx.fillStyle = '#111111';
    ctx.font = '20px sans-serif';
    ctx.fillText('Sample', 10, Math.floor(height / 2));
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampByte: clampByte, invertPixel: invertPixel, invertData: invertData, outputFileName: outputFileName, formatSize: formatSize, resultSummary: resultSummary, drawSamplePicture: drawSamplePicture };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="image-invert-colors-tool"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-invert-colors-tool-file');
    var result = root.querySelector('#image-invert-colors-tool-result');
    var error = root.querySelector('#image-invert-colors-tool-error');
    var status = root.querySelector('#image-invert-colors-tool-status');
    var preview = root.querySelector('#image-invert-colors-tool-preview');
    if (!fileInput || !result || !error || !status || !preview) { return; }

    var currentSource = null;
    var currentName = 'image';
    var currentWidth = 0;
    var currentHeight = 0;
    var lastBlob = null;
    var lastSummary = '';

    function processImage() {
      if (!currentSource) { return; }
      var canvas = document.createElement('canvas');
      canvas.width = currentWidth;
      canvas.height = currentHeight;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        error.textContent = 'This browser cannot change images.';
        return;
      }
      ctx.drawImage(currentSource, 0, 0, currentWidth, currentHeight);
      var imageData = ctx.getImageData(0, 0, currentWidth, currentHeight);
      var changed = invertData(imageData.data);
      var outData = new ImageData(new Uint8ClampedArray(changed), currentWidth, currentHeight);
      ctx.putImageData(outData, 0, 0);
      canvas.toBlob(function (blob) {
        if (!blob) {
          error.textContent = 'The inverted image could not be made. Try another image file.';
          return;
        }
        lastBlob = blob;
        preview.setAttribute('src', canvas.toDataURL('image/png'));
        lastSummary = resultSummary(currentName, currentWidth, currentHeight, blob.size);
        result.textContent = lastSummary;
        error.textContent = '';
      }, 'image/png');
    }

    function loadFile(file) {
      if (!file) { return; }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        error.textContent = 'That file is not an image file. Pick an image file to invert.';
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
      sample.width = 200;
      sample.height = 100;
      var ctx = sample.getContext('2d');
      drawSamplePicture(ctx, 200, 100);
      currentSource = sample;
      currentName = 'sample.png';
      currentWidth = 200;
      currentHeight = 100;
      processImage();
      status.textContent = 'Sample picture loaded. The left half was white and is now black, and the right half was red and is now cyan.';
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
      result.textContent = 'Pick an image file to invert its colours.';
      error.textContent = '';
      status.textContent = '';
      fileInput.focus();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    root.querySelector('#image-invert-colors-tool-invert').addEventListener('click', function () {
      error.textContent = '';
      status.textContent = '';
      if (!currentSource) {
        error.textContent = 'Pick an image file first, or press Try an example.';
        return;
      }
      processImage();
    });
    root.querySelector('#image-invert-colors-tool-clear').addEventListener('click', clearAll);
    root.querySelector('#image-invert-colors-tool-example').addEventListener('click', loadSample);
    root.querySelector('#image-invert-colors-tool-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      copyText(line, status, 'Result copied.');
    });
    root.querySelector('#image-invert-colors-tool-download').addEventListener('click', function () {
      if (!lastBlob) {
        status.textContent = 'Pick an image first, then download the result.';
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
