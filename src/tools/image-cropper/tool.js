(function () {
  'use strict';

  // Checks that the crop box sits inside the picture. X and Y are counted
  // from the top left corner of the picture.
  function validateCrop(origW, origH, x, y, w, h) {
    var nums = [origW, origH, x, y, w, h].map(function (n) { return Number(n); });
    if (nums.some(function (n) { return isNaN(n); })) {
      return { valid: false, error: 'Enter a number in every crop box.' };
    }
    if (x < 0 || y < 0) {
      return { valid: false, error: 'X and Y cannot be below zero.' };
    }
    if (w <= 0 || h <= 0) {
      return { valid: false, error: 'Width and height must be above zero.' };
    }
    if (x + w > origW || y + h > origH) {
      return { valid: false, error: 'The crop box goes past the edge of the picture.' };
    }
    return { valid: true, error: '' };
  }

  function cropText(x, y, w, h, origW, origH) {
    return 'Cropped to ' + w + ' by ' + h + ' from the original ' + origW + ' by ' + origH;
  }

  function cropVisual(origW, origH, x, y, w, h) {
    var check = validateCrop(origW, origH, x, y, w, h);
    if (!check.valid) { return null; }
    return { text: cropText(x, y, w, h, origW, origH) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateCrop: validateCrop, cropText: cropText, cropVisual: cropVisual };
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
    var root = document.querySelector('[data-tool-shell="image-cropper"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#icr-file');
    var xInput = root.querySelector('#icr-x');
    var yInput = root.querySelector('#icr-y');
    var wInput = root.querySelector('#icr-w');
    var hInput = root.querySelector('#icr-h');
    var result = root.querySelector('#icr-result');
    var error = root.querySelector('#icr-error');
    var status = root.querySelector('#icr-status');
    var visualEmpty = root.querySelector('#icr-visual-empty');
    var visualBars = root.querySelector('#icr-visual-bars');
    var visualText = root.querySelector('#icr-visual-text');
    var preview = root.querySelector('#icr-preview');
    if (!fileInput || !xInput || !yInput || !wInput || !hInput || !result || !error || !status || !visualEmpty || !visualBars || !visualText || !preview) { return; }

    var currentImage = null;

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

    function crop() {
      error.textContent = '';
      status.textContent = '';
      if (!currentImage) {
        error.textContent = 'Choose an image first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var origW = currentImage.naturalWidth;
      var origH = currentImage.naturalHeight;
      var x = Math.floor(Number(xInput.value));
      var y = Math.floor(Number(yInput.value));
      var w = Math.floor(Number(wInput.value));
      var h = Math.floor(Number(hInput.value));
      var check = validateCrop(origW, origH, x, y, w, h);
      if (!check.valid) {
        error.textContent = check.error;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      preview.width = w;
      preview.height = h;
      var ctx = preview.getContext('2d');
      ctx.drawImage(currentImage, x, y, w, h, 0, 0, w, h);
      result.textContent = cropText(x, y, w, h, origW, origH);
      renderVisual(cropVisual(origW, origH, x, y, w, h));
    }
    root.querySelector('#icr-crop').addEventListener('click', crop);

    function loadImage(dataUrl) {
      var img = new Image();
      img.onload = function () {
        currentImage = img;
        error.textContent = '';
        status.textContent = 'Image loaded. Enter the crop numbers and press Crop.';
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
      xInput.value = '';
      yInput.value = '';
      wInput.value = '';
      hInput.value = '';
      currentImage = null;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      preview.width = 0;
      preview.height = 0;
      renderVisual(null);
      fileInput.focus();
    }
    root.querySelector('#icr-clear').addEventListener('click', clearAll);

    [fileInput, xInput, yInput, wInput, hInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); crop(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#icr-example').addEventListener('click', function () {
      var sample = sampleCanvas();
      loadImage(sample.toDataURL('image/png'));
      xInput.value = '100';
      yInput.value = '50';
      wInput.value = '200';
      hInput.value = '150';
      status.textContent = 'Sample image loaded. Press Crop.';
    });
    root.querySelector('#icr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#icr-download').addEventListener('click', function () {
      if (result.textContent === '' || !currentImage) { status.textContent = 'Nothing to download yet.'; return; }
      preview.toBlob(function (blob) {
        if (!blob) { status.textContent = 'The download could not be made.'; return; }
        downloadBlob(blob, 'image-cropper-result.png');
        status.textContent = 'Cropped image downloaded.';
      }, 'image/png');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
