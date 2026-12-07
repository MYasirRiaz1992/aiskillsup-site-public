(function () {
  'use strict';

  var RAMP = '@%#*+=-:. ';

  function brightnessToChar(brightness, invert) {
    var num = Math.round(Number(brightness));
    if (isNaN(num)) { num = 0; }
    if (num < 0) { num = 0; }
    if (num > 255) { num = 255; }
    var index = Math.floor(num / 256 * RAMP.length);
    if (index >= RAMP.length) { index = RAMP.length - 1; }
    if (invert) { index = RAMP.length - 1 - index; }
    return RAMP[index];
  }

  function brightnessFromRgb(r, g, b) {
    return Math.round(0.299 * Number(r) + 0.587 * Number(g) + 0.114 * Number(b));
  }

  function asciiArtFromBrightness(rows, invert) {
    var lines = [];
    var y;
    var x;
    var line;
    if (!rows || rows.length === 0) { return ''; }
    for (y = 0; y < rows.length; y = y + 1) {
      line = '';
      for (x = 0; x < rows[y].length; x = x + 1) {
        line += brightnessToChar(rows[y][x], invert);
      }
      lines.push(line);
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { brightnessToChar: brightnessToChar, brightnessFromRgb: brightnessFromRgb, asciiArtFromBrightness: asciiArtFromBrightness };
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

  function sampleCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 80;
    canvas.height = 40;
    var ctx = canvas.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, 80, 0);
    grad.addColorStop(0, '#000000');
    grad.addColorStop(1, '#ffffff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 80, 40);
    return canvas;
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-to-ascii-art-converter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#ia-file');
    var widthInput = root.querySelector('#ia-width');
    var invertInput = root.querySelector('#ia-invert');
    var preview = root.querySelector('#ia-preview');
    var result = root.querySelector('#ia-result');
    var error = root.querySelector('#ia-error');
    var status = root.querySelector('#ia-status');
    if (!fileInput || !widthInput || !invertInput || !preview || !result || !error || !status) { return; }

    var currentImage = null;

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (!currentImage) {
        error.textContent = 'Choose an image first.';
        result.textContent = '';
        return;
      }
      var widthChars = Math.floor(Number(widthInput.value));
      if (!widthChars || widthChars < 10 || widthChars > 200) {
        error.textContent = 'Enter a width between 10 and 200.';
        result.textContent = '';
        return;
      }
      var heightChars = Math.max(1, Math.round(widthChars * currentImage.naturalHeight / currentImage.naturalWidth * 0.5));
      var canvas = document.createElement('canvas');
      canvas.width = widthChars;
      canvas.height = heightChars;
      var ctx = canvas.getContext('2d');
      ctx.drawImage(currentImage, 0, 0, widthChars, heightChars);
      var data = ctx.getImageData(0, 0, widthChars, heightChars).data;
      var rows = [];
      var y;
      var x;
      var pos;
      var row;
      for (y = 0; y < heightChars; y = y + 1) {
        row = [];
        for (x = 0; x < widthChars; x = x + 1) {
          pos = (y * widthChars + x) * 4;
          row.push(brightnessFromRgb(data[pos], data[pos + 1], data[pos + 2]));
        }
        rows.push(row);
      }
      result.textContent = asciiArtFromBrightness(rows, invertInput.checked);
      status.textContent = 'ASCII art ready. Your image never left your browser.';
    }

    function loadImage(dataUrl) {
      var img = new Image();
      img.onload = function () {
        currentImage = img;
        preview.setAttribute('src', dataUrl);
        error.textContent = '';
        status.textContent = 'Image loaded. Press Convert to ASCII art.';
      };
      img.onerror = function () {
        error.textContent = 'This file could not be read as an image.';
        currentImage = null;
      };
      img.setAttribute('src', dataUrl);
    }

    fileInput.addEventListener('change', function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) { return; }
      if (file.type.indexOf('image/') !== 0) {
        error.textContent = 'Choose an image file.';
        return;
      }
      var reader = new FileReader();
      reader.onload = function () { loadImage(reader.result); };
      reader.onerror = function () { error.textContent = 'The file could not be read.'; };
      reader.readAsDataURL(file);
    });

    function clearAll() {
      fileInput.value = '';
      widthInput.value = '80';
      invertInput.checked = false;
      currentImage = null;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      preview.removeAttribute('src');
      fileInput.focus();
    }

    [fileInput, widthInput, invertInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#ia-convert').addEventListener('click', convertNow);
    root.querySelector('#ia-clear').addEventListener('click', clearAll);
    root.querySelector('#ia-example').addEventListener('click', function () {
      var sample = sampleCanvas();
      loadImage(sample.toDataURL('image/png'));
      widthInput.value = '80';
      status.textContent = 'Sample pattern loaded. Press Convert to ASCII art.';
    });
    root.querySelector('#ia-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ia-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'image-to-ascii-art-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
