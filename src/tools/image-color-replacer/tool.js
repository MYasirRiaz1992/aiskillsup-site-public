(function () {
  'use strict';

  function hexToRgb(hex) {
    if (typeof hex !== 'string') { throw new Error('Enter a colour first.'); }
    var text = hex.trim().replace(/^#/, '');
    if (text.length === 3) {
      text = text[0] + text[0] + text[1] + text[1] + text[2] + text[2];
    }
    if (text.length !== 6 || /[^0-9a-fA-F]/.test(text)) {
      throw new Error('Enter a colour in hex form, like #ff0000.');
    }
    return {
      r: parseInt(text.slice(0, 2), 16),
      g: parseInt(text.slice(2, 4), 16),
      b: parseInt(text.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    function part(n) {
      var text = Math.round(Number(n)).toString(16);
      if (text.length === 1) { text = '0' + text; }
      return text;
    }
    return '#' + part(r) + part(g) + part(b);
  }

  function replaceColor(r, g, b, target, replacement, tolerance) {
    var tol = Number(tolerance);
    if (isNaN(tol) || tol < 0) { tol = 0; }
    if (!target || !replacement) { throw new Error('Choose the colour to replace and the new colour.'); }
    var dr = Math.abs(Number(r) - Number(target.r));
    var dg = Math.abs(Number(g) - Number(target.g));
    var db = Math.abs(Number(b) - Number(target.b));
    if (dr <= tol && dg <= tol && db <= tol) {
      return [Number(replacement.r), Number(replacement.g), Number(replacement.b)];
    }
    return [Number(r), Number(g), Number(b)];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hexToRgb: hexToRgb, rgbToHex: rgbToHex, replaceColor: replaceColor };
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

  function downloadBlob(blob, filename) {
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
    canvas.width = 200;
    canvas.height = 200;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(0, 0, 200, 200);
    return canvas;
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-color-replacer"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#ic-file');
    var targetInput = root.querySelector('#ic-target');
    var replacementInput = root.querySelector('#ic-replacement');
    var toleranceInput = root.querySelector('#ic-tolerance');
    var previewOrig = root.querySelector('#ic-preview-orig');
    var previewNew = root.querySelector('#ic-preview-new');
    var result = root.querySelector('#ic-result');
    var error = root.querySelector('#ic-error');
    var status = root.querySelector('#ic-status');
    if (!fileInput || !targetInput || !replacementInput || !toleranceInput || !previewOrig || !previewNew || !result || !error || !status) { return; }

    var currentImage = null;
    var outputCanvas = document.createElement('canvas');

    function replaceNow() {
      error.textContent = '';
      status.textContent = '';
      if (!currentImage) {
        error.textContent = 'Choose an image first.';
        result.textContent = '';
        return;
      }
      try {
        var target = hexToRgb(targetInput.value);
        var replacement = hexToRgb(replacementInput.value);
        var tolText = toleranceInput.value;
        var tolNum = Math.floor(Number(tolText));
        if (isNaN(tolNum) || tolNum < 0 || tolNum > 100) {
          error.textContent = 'Enter a tolerance between 0 and 100.';
          result.textContent = '';
          return;
        }
        outputCanvas.width = currentImage.naturalWidth;
        outputCanvas.height = currentImage.naturalHeight;
        var ctx = outputCanvas.getContext('2d');
        ctx.drawImage(currentImage, 0, 0);
        var imageData = ctx.getImageData(0, 0, outputCanvas.width, outputCanvas.height);
        var data = imageData.data;
        var i;
        var changed = 0;
        var out;
        for (i = 0; i < data.length; i = i + 4) {
          out = replaceColor(data[i], data[i + 1], data[i + 2], target, replacement, tolNum);
          if (out[0] !== data[i] || out[1] !== data[i + 1] || out[2] !== data[i + 2]) { changed = changed + 1; }
          data[i] = out[0];
          data[i + 1] = out[1];
          data[i + 2] = out[2];
        }
        ctx.putImageData(imageData, 0, 0);
        previewNew.setAttribute('src', outputCanvas.toDataURL('image/png'));
        result.textContent = 'Done. ' + changed + ' pixels changed from ' + targetInput.value + ' to ' + replacementInput.value + '.';
        status.textContent = 'New image ready. Your image never left your browser.';
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    function loadImage(dataUrl) {
      var img = new Image();
      img.onload = function () {
        currentImage = img;
        previewOrig.setAttribute('src', dataUrl);
        error.textContent = '';
        status.textContent = 'Image loaded. Press Replace colour.';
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
      targetInput.value = '#ff0000';
      replacementInput.value = '#0000ff';
      toleranceInput.value = '30';
      currentImage = null;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      previewOrig.removeAttribute('src');
      previewNew.removeAttribute('src');
      fileInput.focus();
    }

    [fileInput, targetInput, replacementInput, toleranceInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#ic-replace').addEventListener('click', replaceNow);
    root.querySelector('#ic-clear').addEventListener('click', clearAll);
    root.querySelector('#ic-example').addEventListener('click', function () {
      var sample = sampleCanvas();
      loadImage(sample.toDataURL('image/png'));
      targetInput.value = '#ff0000';
      replacementInput.value = '#0000ff';
      toleranceInput.value = '30';
      status.textContent = 'Sample red image loaded. Press Replace colour.';
    });
    root.querySelector('#ic-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ic-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      outputCanvas.toBlob(function (blob) {
        if (!blob) { status.textContent = 'The download could not be made.'; return; }
        downloadBlob(blob, 'image-color-replacer-result.png');
        status.textContent = 'New image downloaded.';
      }, 'image/png');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
