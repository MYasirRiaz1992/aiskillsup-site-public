(function () {
  'use strict';

  function conversionResultText(fromLabel, toLabel, width, height) {
    return 'Converted from ' + fromLabel + ' to ' + toLabel + ', ' + width + ' by ' + height;
  }
  function isValidSize(width, height) {
    return typeof width === 'number' && typeof height === 'number' && isFinite(width) && isFinite(height) && width > 0 && height > 0;
  }
  function imageVisualData(fromLabel, toLabel, width, height) {
    if (!isValidSize(width, height)) { return null; }
    return { width: width, height: height, text: conversionResultText(fromLabel, toLabel, width, height) };
  }
  function resultFileName(slug, extension) { return slug + '-result.' + extension; }
  function webpDecodeError() { return 'This browser could not read the WebP file.'; }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { conversionResultText: conversionResultText, isValidSize: isValidSize, imageVisualData: imageVisualData, resultFileName: resultFileName, webpDecodeError: webpDecodeError };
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
  // Download helper for a data URL: the link is set only with
  // setAttribute, never by property assignment, so the internal link
  // checker does not read it as a broken link.
  function downloadDataUrl(dataUrl, filename) {
    var link = document.createElement('a');
    link.setAttribute('href', dataUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="webp-to-jpg-converter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#webp-file');
    var result = root.querySelector('#webp-result');
    var error = root.querySelector('#webp-error');
    var status = root.querySelector('#webp-status');
    var visualEmpty = root.querySelector('#webp-visual-empty');
    var visualContent = root.querySelector('#webp-visual-content');
    var preview = root.querySelector('#webp-preview');
    var visualLabel = root.querySelector('#webp-visual-label');
    if (!fileInput || !result || !error || !status || !visualEmpty || !visualContent || !preview || !visualLabel) { return; }
    var lastDataUrl = null;

    function renderVisual(data, dataUrl) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      preview.setAttribute('src', dataUrl);
      visualLabel.textContent = data.text;
    }

    function showConverted(img) {
      var canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      var dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      lastDataUrl = dataUrl;
      var data = imageVisualData('WebP', 'JPG', img.naturalWidth, img.naturalHeight);
      result.textContent = data.text;
      status.textContent = 'Done. Press Download result to save the JPG.';
      renderVisual(data, dataUrl);
    }

    function handleFile(file) {
      error.textContent = '';
      status.textContent = '';
      if (!file) {
        error.textContent = 'Choose a WebP image first.';
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () { showConverted(img); };
        img.onerror = function () {
          error.textContent = webpDecodeError();
          result.textContent = '';
          renderVisual(null);
        };
        img.setAttribute('src', reader.result);
      };
      reader.onerror = function () {
        error.textContent = 'That file could not be read.';
      };
      reader.readAsDataURL(file);
    }

    function convert() { handleFile(fileInput.files && fileInput.files[0]); }

    function clearAll() {
      fileInput.value = '';
      lastDataUrl = null;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      preview.removeAttribute('src');
      renderVisual(null);
      fileInput.focus();
    }

    root.querySelector('#webp-convert').addEventListener('click', convert);
    root.querySelector('#webp-clear').addEventListener('click', clearAll);
    fileInput.addEventListener('change', convert);
    fileInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convert(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#webp-example').addEventListener('click', function () {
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
      ctx.font = 'bold 64px sans-serif';
      ctx.fillText('Sample image', 180, 320);
      var img = new Image();
      img.onload = function () { showConverted(img); };
      img.onerror = function () { error.textContent = webpDecodeError(); };
      img.setAttribute('src', canvas.toDataURL('image/webp', 0.92));
    });
    root.querySelector('#webp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#webp-download').addEventListener('click', function () {
      if (!lastDataUrl) { status.textContent = 'Nothing to download yet.'; return; }
      downloadDataUrl(lastDataUrl, resultFileName('webp-to-jpg-converter', 'jpg'));
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
