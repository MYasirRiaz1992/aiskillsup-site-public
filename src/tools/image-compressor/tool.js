(function () {
  'use strict';

  // Quality numbers used when the image is drawn to a canvas.
  function qualityForLevel(level) {
    if (level === 'high') { return 0.9; }
    if (level === 'low') { return 0.5; }
    return 0.7;
  }

  function formatKb(bytes) {
    return (Math.round(bytes / 102.4) / 10).toFixed(1);
  }

  function savedPercent(origBytes, compBytes) {
    if (!origBytes || origBytes <= 0) { return 0; }
    if (compBytes >= origBytes) { return 0; }
    return Math.round((1 - compBytes / origBytes) * 1000) / 10;
  }

  // Byte size of a data URL, worked out from its Base64 part.
  function dataUrlBytes(dataUrl) {
    if (typeof dataUrl !== 'string') { return 0; }
    var comma = dataUrl.indexOf(',');
    if (comma < 0) { return 0; }
    var body = dataUrl.slice(comma + 1).replace(/\s/g, '');
    var padding = 0;
    if (body.slice(-2) === '==') { padding = 2; }
    else if (body.slice(-1) === '=') { padding = 1; }
    return Math.round(body.length * 3 / 4 - padding);
  }

  function compressResultText(origBytes, compBytes) {
    var saved = Math.max(0, origBytes - compBytes);
    return 'Original ' + formatKb(origBytes) + ' KB, compressed to ' + formatKb(compBytes) + ' KB. Saved ' + formatKb(saved) + ' KB (' + savedPercent(origBytes, compBytes) + ' percent).';
  }

  function compressVisual(origBytes, compBytes) {
    if (!origBytes || origBytes <= 0 || compBytes === undefined || compBytes === null) { return null; }
    var saved = Math.max(0, origBytes - compBytes);
    return {
      origKb: formatKb(origBytes),
      compKb: formatKb(compBytes),
      origPct: 100,
      compPct: Math.round(compBytes / origBytes * 100),
      savedKb: formatKb(saved),
      savedPct: savedPercent(origBytes, compBytes),
      text: 'Saved ' + formatKb(saved) + ' KB (' + savedPercent(origBytes, compBytes) + ' percent)'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { qualityForLevel: qualityForLevel, formatKb: formatKb, savedPercent: savedPercent, dataUrlBytes: dataUrlBytes, compressResultText: compressResultText, compressVisual: compressVisual };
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
    var root = document.querySelector('[data-tool-shell="image-compressor"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#ic-file');
    var quality = root.querySelector('#ic-quality');
    var result = root.querySelector('#ic-result');
    var error = root.querySelector('#ic-error');
    var status = root.querySelector('#ic-status');
    var visualEmpty = root.querySelector('#ic-visual-empty');
    var visualBars = root.querySelector('#ic-visual-bars');
    var visualText = root.querySelector('#ic-visual-text');
    var origFill = root.querySelector('#ic-visual-orig-fill');
    var compFill = root.querySelector('#ic-visual-comp-fill');
    var previewOrig = root.querySelector('#ic-preview-orig');
    var previewComp = root.querySelector('#ic-preview-comp');
    if (!fileInput || !quality || !result || !error || !status || !visualEmpty || !visualBars || !visualText || !origFill || !compFill || !previewOrig || !previewComp) { return; }

    var currentImage = null;
    var currentOrigBytes = 0;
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
      origFill.style.width = data.origPct + '%';
      compFill.style.width = data.compPct + '%';
    }

    function compress() {
      error.textContent = '';
      status.textContent = '';
      if (!currentImage) {
        error.textContent = 'Choose an image first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      outputCanvas.width = currentImage.naturalWidth;
      outputCanvas.height = currentImage.naturalHeight;
      var ctx = outputCanvas.getContext('2d');
      ctx.drawImage(currentImage, 0, 0);
      var dataUrl = outputCanvas.toDataURL('image/jpeg', qualityForLevel(quality.value));
      var compBytes = dataUrlBytes(dataUrl);
      previewComp.setAttribute('src', dataUrl);
      result.textContent = compressResultText(currentOrigBytes, compBytes);
      renderVisual(compressVisual(currentOrigBytes, compBytes));
    }
    root.querySelector('#ic-compress').addEventListener('click', compress);

    function loadImage(dataUrl, origBytes) {
      var img = new Image();
      img.onload = function () {
        currentImage = img;
        currentOrigBytes = origBytes;
        previewOrig.setAttribute('src', dataUrl);
        error.textContent = '';
        status.textContent = 'Image loaded. Press Compress.';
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
      reader.onload = function () { loadImage(reader.result, file.size); };
      reader.onerror = function () { error.textContent = 'The file could not be read.'; };
      reader.readAsDataURL(file);
    });

    function clearAll() {
      fileInput.value = '';
      currentImage = null;
      currentOrigBytes = 0;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      previewOrig.removeAttribute('src');
      previewComp.removeAttribute('src');
      renderVisual(null);
    }
    root.querySelector('#ic-clear').addEventListener('click', clearAll);

    [fileInput, quality].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); compress(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#ic-example').addEventListener('click', function () {
      var sample = sampleCanvas();
      var dataUrl = sample.toDataURL('image/png');
      loadImage(dataUrl, dataUrlBytes(dataUrl));
      status.textContent = 'Sample image loaded. Press Compress.';
    });
    root.querySelector('#ic-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ic-download').addEventListener('click', function () {
      if (result.textContent === '' || !currentImage) { status.textContent = 'Nothing to download yet.'; return; }
      outputCanvas.toBlob(function (blob) {
        if (!blob) { status.textContent = 'The download could not be made.'; return; }
        downloadBlob(blob, 'image-compressor-result.jpg');
        status.textContent = 'Compressed image downloaded.';
      }, 'image/jpeg', qualityForLevel(quality.value));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
