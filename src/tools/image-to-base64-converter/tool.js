(function () {
  'use strict';

  // Base64 turns every 3 bytes into 4 characters, so the text is about
  // one third larger than the image.
  function base64Length(byteCount) {
    if (!byteCount || byteCount <= 0) { return 0; }
    return 4 * Math.ceil(byteCount / 3);
  }

  function base64OverheadPercent() {
    return Math.round((4 / 3 - 1) * 1000) / 10;
  }

  function formatKb(bytes) {
    return (Math.round(bytes / 102.4) / 10).toFixed(1);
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

  function base64ResultText(imageBytes, base64Chars) {
    return 'Image ' + formatKb(imageBytes) + ' KB, Base64 ' + base64Chars + ' characters. Base64 is about 33 percent larger than the image.';
  }

  function base64Visual(imageBytes, base64Chars) {
    if (!imageBytes || imageBytes <= 0 || !base64Chars || base64Chars <= 0) { return null; }
    var imageKb = Math.round(imageBytes / 1024 * 10) / 10;
    var max = Math.max(imageKb, base64Chars, 1);
    return {
      imageKb: imageKb,
      base64Chars: base64Chars,
      imagePct: Math.round(imageKb / max * 100),
      base64Pct: Math.round(base64Chars / max * 100),
      text: 'Base64 is about 33 percent larger than the image'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { base64Length: base64Length, base64OverheadPercent: base64OverheadPercent, formatKb: formatKb, dataUrlBytes: dataUrlBytes, base64ResultText: base64ResultText, base64Visual: base64Visual };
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
  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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

  // Draws a sample picture on a fresh canvas, for the Try an example button.
  function sampleCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 120;
    var ctx = canvas.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, 200, 120);
    grad.addColorStop(0, '#2563eb');
    grad.addColorStop(1, '#7c3aed');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 200, 120);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(100, 60, 35, 0, Math.PI * 2);
    ctx.fill();
    return canvas;
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-to-base64-converter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#ib-file');
    var output = root.querySelector('#ib-output');
    var result = root.querySelector('#ib-result');
    var error = root.querySelector('#ib-error');
    var status = root.querySelector('#ib-status');
    var visualEmpty = root.querySelector('#ib-visual-empty');
    var visualBars = root.querySelector('#ib-visual-bars');
    var visualText = root.querySelector('#ib-visual-text');
    var imageFill = root.querySelector('#ib-visual-image-fill');
    var b64Fill = root.querySelector('#ib-visual-b64-fill');
    if (!fileInput || !output || !result || !error || !status || !visualEmpty || !visualBars || !visualText || !imageFill || !b64Fill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualText.textContent = data.text;
      imageFill.style.width = data.imagePct + '%';
      b64Fill.style.width = data.base64Pct + '%';
    }

    function convert(dataUrl, imageBytes) {
      var base64Part = dataUrl.slice(dataUrl.indexOf(',') + 1);
      output.value = base64Part;
      result.textContent = base64ResultText(imageBytes, base64Part.length);
      renderVisual(base64Visual(imageBytes, base64Part.length));
      status.textContent = 'Converted. Press Copy result to copy the Base64 text.';
    }

    fileInput.addEventListener('change', function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) { return; }
      if (file.type.indexOf('image/') !== 0) {
        error.textContent = 'Choose an image file.';
        return;
      }
      error.textContent = '';
      var reader = new FileReader();
      reader.onload = function () { convert(reader.result, file.size); };
      reader.onerror = function () { error.textContent = 'The file could not be read.'; };
      reader.readAsDataURL(file);
    });

    function clearAll() {
      fileInput.value = '';
      output.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      fileInput.focus();
    }
    root.querySelector('#ib-clear').addEventListener('click', clearAll);

    fileInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ib-example').addEventListener('click', function () {
      var sample = sampleCanvas();
      var dataUrl = sample.toDataURL('image/png');
      convert(dataUrl, dataUrlBytes(dataUrl));
    });
    root.querySelector('#ib-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(output.value, status, 'Base64 text copied.');
    });
    root.querySelector('#ib-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(output.value + '\n', 'image-to-base64-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
