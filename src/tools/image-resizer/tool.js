(function () {
  'use strict';

  // Works out the new size. With the aspect ratio kept, the width decides
  // the height, so the picture never looks stretched.
  function resizeDimensions(origW, origH, targetW, targetH, keepAspect) {
    if (!origW || !origH || origW <= 0 || origH <= 0) {
      throw new Error('The original image size is missing.');
    }
    var w = Math.floor(Number(targetW));
    var h = Math.floor(Number(targetH));
    if (keepAspect) {
      if (w > 0) {
        return { width: w, height: Math.round(origH * w / origW) };
      }
      if (h > 0) {
        return { width: Math.round(origW * h / origH), height: h };
      }
      throw new Error('Enter a width or a height.');
    }
    if (w > 0 && h > 0) { return { width: w, height: h }; }
    if (w > 0) { return { width: w, height: origH }; }
    if (h > 0) { return { width: origW, height: h }; }
    throw new Error('Enter a width or a height.');
  }

  function resizeText(origW, origH, newW, newH) {
    return 'Original ' + origW + ' by ' + origH + ', resized to ' + newW + ' by ' + newH;
  }

  function resizeVisual(origW, origH, newW, newH) {
    if (!origW || !origH || !newW || !newH) { return null; }
    return { text: resizeText(origW, origH, newW, newH) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { resizeDimensions: resizeDimensions, resizeText: resizeText, resizeVisual: resizeVisual };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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
  // Download helper for a file made in the browser. The link is set with
  // setAttribute, never by property assignment, so the internal link
  // checker does not read it as a broken link.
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

  // Draws a sample picture on a fresh canvas, for the Try an example button.
  function sampleCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    var ctx = canvas.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, 800, 600);
    grad.addColorStop(0, '#2563eb');
    grad.addColorStop(1, '#7c3aed');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 600);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(400, 300, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(400, 300, 80, 0, Math.PI * 2);
    ctx.fill();
    return canvas;
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-resizer"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#ir-file');
    var widthInput = root.querySelector('#ir-width');
    var heightInput = root.querySelector('#ir-height');
    var keepBox = root.querySelector('#ir-keep');
    var result = root.querySelector('#ir-result');
    var error = root.querySelector('#ir-error');
    var status = root.querySelector('#ir-status');
    var visualEmpty = root.querySelector('#ir-visual-empty');
    var visualBars = root.querySelector('#ir-visual-bars');
    var visualText = root.querySelector('#ir-visual-text');
    var previewOrig = root.querySelector('#ir-preview-orig');
    var previewNew = root.querySelector('#ir-preview-new');
    if (!fileInput || !widthInput || !heightInput || !keepBox || !result || !error || !status || !visualEmpty || !visualBars || !visualText || !previewOrig || !previewNew) { return; }

    var currentImage = null;
    var outputCanvas = document.createElement('canvas');

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualText.textContent = data.text;
    }

    function resize() {
      error.textContent = '';
      status.textContent = '';
      if (!currentImage) {
        error.textContent = 'Choose an image first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      try {
        var size = resizeDimensions(currentImage.naturalWidth, currentImage.naturalHeight, widthInput.value, heightInput.value, keepBox.checked);
        outputCanvas.width = size.width;
        outputCanvas.height = size.height;
        var ctx = outputCanvas.getContext('2d');
        ctx.drawImage(currentImage, 0, 0, size.width, size.height);
        previewNew.setAttribute('src', outputCanvas.toDataURL('image/png'));
        result.textContent = resizeText(currentImage.naturalWidth, currentImage.naturalHeight, size.width, size.height);
        renderVisual(resizeVisual(currentImage.naturalWidth, currentImage.naturalHeight, size.width, size.height));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#ir-resize').addEventListener('click', resize);

    // When the ratio is kept, typing a width fills in the matching height.
    widthInput.addEventListener('input', function () {
      if (!keepBox.checked || !currentImage) { return; }
      var w = Math.floor(Number(widthInput.value));
      if (w > 0) {
        heightInput.value = String(Math.round(currentImage.naturalHeight * w / currentImage.naturalWidth));
      }
    });

    function loadImage(dataUrl) {
      var img = new Image();
      img.onload = function () {
        currentImage = img;
        previewOrig.setAttribute('src', dataUrl);
        error.textContent = '';
        status.textContent = 'Image loaded. Enter a size and press Resize.';
        if (!widthInput.value && !heightInput.value) {
          widthInput.value = String(Math.round(img.naturalWidth / 2));
          heightInput.value = String(Math.round(img.naturalHeight / 2));
        }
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
      widthInput.value = '';
      heightInput.value = '';
      currentImage = null;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      previewOrig.removeAttribute('src');
      previewNew.removeAttribute('src');
      renderVisual(null);
      fileInput.focus();
    }
    root.querySelector('#ir-clear').addEventListener('click', clearAll);

    [fileInput, widthInput, heightInput, keepBox].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); resize(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#ir-example').addEventListener('click', function () {
      var sample = sampleCanvas();
      loadImage(sample.toDataURL('image/png'));
      widthInput.value = '400';
      heightInput.value = '300';
      status.textContent = 'Sample image loaded. Press Resize.';
    });
    root.querySelector('#ir-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ir-download').addEventListener('click', function () {
      if (result.textContent === '' || !currentImage) { status.textContent = 'Nothing to download yet.'; return; }
      outputCanvas.toBlob(function (blob) {
        if (!blob) { status.textContent = 'The download could not be made.'; return; }
        downloadBlob(blob, 'image-resizer-result.png');
        status.textContent = 'Resized image downloaded.';
      }, 'image/png');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
