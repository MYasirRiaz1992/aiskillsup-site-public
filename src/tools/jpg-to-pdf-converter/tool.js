(function () {
  'use strict';

  // Reads the width and height of a JPEG from its SOF marker segment.
  function parseJpegSize(bytes) {
    if (!bytes || bytes.length < 4 || bytes[0] !== 0xFF || bytes[1] !== 0xD8) {
      throw new Error('This file does not look like a JPEG image.');
    }
    var i = 2;
    while (i + 1 < bytes.length) {
      if (bytes[i] !== 0xFF) { i++; continue; }
      var marker = bytes[i + 1];
      if (marker === 0xD8 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) { i += 2; continue; }
      if (marker === 0xD9) { break; }
      if (i + 3 >= bytes.length) { break; }
      var len = (bytes[i + 2] << 8) | bytes[i + 3];
      if (len < 2) { throw new Error('This JPEG file could not be read.'); }
      if (marker >= 0xC0 && marker <= 0xCF && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC) {
        if (i + 9 >= bytes.length) { throw new Error('This JPEG file could not be read.'); }
        var height = (bytes[i + 5] << 8) | bytes[i + 6];
        var width = (bytes[i + 7] << 8) | bytes[i + 8];
        if (!width || !height) { throw new Error('This JPEG file has no size.'); }
        return { width: width, height: height };
      }
      i += 2 + len;
    }
    throw new Error('This JPEG file has no size information.');
  }

  function asciiBytes(text) {
    var bytes = new Uint8Array(text.length);
    for (var i = 0; i < text.length; i++) { bytes[i] = text.charCodeAt(i) & 0xFF; }
    return bytes;
  }

  function pad10(n) {
    var s = String(n);
    while (s.length < 10) { s = '0' + s; }
    return s;
  }

  // Builds a one page PDF that embeds the JPEG directly as an image
  // object with DCTDecode, so the picture is not re-encoded.
  function buildPdf(jpeg) {
    var size = parseJpegSize(jpeg);
    var width = size.width;
    var height = size.height;
    var content = 'q ' + width + ' 0 0 ' + height + ' 0 0 cm /Im0 Do Q\n';
    var parts = [];
    var offsets = [];
    var pos = 0;
    function add(bytes) { parts.push(bytes); pos += bytes.length; }
    function addObj(n, body) {
      offsets[n] = pos;
      add(asciiBytes(n + ' 0 obj\n' + body + '\nendobj\n'));
    }
    add(asciiBytes('%PDF-1.4\n'));
    addObj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    addObj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    addObj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + width + ' ' + height + '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
    offsets[4] = pos;
    add(asciiBytes('4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + width + ' /Height ' + height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.length + ' >>\nstream\n'));
    add(jpeg);
    add(asciiBytes('\nendstream\nendobj\n'));
    offsets[5] = pos;
    add(asciiBytes('5 0 obj\n<< /Length ' + content.length + ' >>\nstream\n' + content + 'endstream\nendobj\n'));
    var xrefPos = pos;
    var xref = 'xref\n0 6\n0000000000 65535 f \n';
    for (var i = 1; i <= 5; i++) { xref += pad10(offsets[i]) + ' 00000 n \n'; }
    xref += 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF\n';
    add(asciiBytes(xref));
    var out = new Uint8Array(pos);
    var at = 0;
    for (var j = 0; j < parts.length; j++) { out.set(parts[j], at); at += parts[j].length; }
    return out;
  }

  function formatKb(bytes) {
    return (Math.round(bytes / 102.4) / 10).toFixed(1);
  }

  function pdfResultText(width, height, pdfBytes) {
    return 'PDF created, 1 page, ' + formatKb(pdfBytes.length) + ' KB. Image ' + width + ' by ' + height + '.';
  }

  function pdfVisual(width, height, pdfBytes) {
    if (!pdfBytes || pdfBytes.length === 0 || !width || !height) { return null; }
    return {
      pages: 1,
      kb: formatKb(pdfBytes.length),
      width: width,
      height: height,
      text: pdfResultText(width, height, pdfBytes)
    };
  }

  // Turns a data URL back into bytes.
  function dataUrlToBytes(dataUrl) {
    var comma = dataUrl.indexOf(',');
    if (comma < 0) { throw new Error('This file could not be read.'); }
    var raw = atob(dataUrl.slice(comma + 1));
    var bytes = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) { bytes[i] = raw.charCodeAt(i); }
    return bytes;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseJpegSize: parseJpegSize, buildPdf: buildPdf, formatKb: formatKb, pdfResultText: pdfResultText, pdfVisual: pdfVisual, dataUrlToBytes: dataUrlToBytes };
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
    var root = document.querySelector('[data-tool-shell="jpg-to-pdf-converter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#jtp-file');
    var result = root.querySelector('#jtp-result');
    var error = root.querySelector('#jtp-error');
    var status = root.querySelector('#jtp-status');
    var visualEmpty = root.querySelector('#jtp-visual-empty');
    var visualContent = root.querySelector('#jtp-visual-content');
    var visualText = root.querySelector('#jtp-visual-text');
    var preview = root.querySelector('#jtp-preview');
    if (!fileInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !preview) { return; }

    var currentJpeg = null;
    var currentPdf = null;
    var currentSize = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
    }

    function convert() {
      error.textContent = '';
      status.textContent = '';
      if (!currentJpeg || !currentSize) {
        error.textContent = 'Choose a JPG file first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var pdf;
      try {
        pdf = buildPdf(currentJpeg);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      currentPdf = pdf;
      result.textContent = pdfResultText(currentSize.width, currentSize.height, pdf);
      renderVisual(pdfVisual(currentSize.width, currentSize.height, pdf));
    }
    root.querySelector('#jtp-convert').addEventListener('click', convert);

    function loadJpeg(dataUrl) {
      error.textContent = '';
      status.textContent = '';
      var bytes;
      try {
        bytes = dataUrlToBytes(dataUrl);
        currentSize = parseJpegSize(bytes);
      } catch (e) {
        error.textContent = e.message;
        currentJpeg = null;
        currentSize = null;
        currentPdf = null;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      currentJpeg = bytes;
      currentPdf = null;
      preview.setAttribute('src', dataUrl);
      status.textContent = 'JPG loaded, ' + currentSize.width + ' by ' + currentSize.height + '. Press Convert to PDF.';
    }

    fileInput.addEventListener('change', function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) { return; }
      var name = (file.name || '').toLowerCase();
      if (file.type !== 'image/jpeg' && name.indexOf('.jpg') < 0 && name.indexOf('.jpeg') < 0) {
        error.textContent = 'Choose a JPG file.';
        return;
      }
      var reader = new FileReader();
      reader.onload = function () { loadJpeg(reader.result); };
      reader.onerror = function () { error.textContent = 'The file could not be read.'; };
      reader.readAsDataURL(file);
    });

    function clearAll() {
      fileInput.value = '';
      currentJpeg = null;
      currentPdf = null;
      currentSize = null;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      preview.removeAttribute('src');
      renderVisual(null);
    }
    root.querySelector('#jtp-clear').addEventListener('click', clearAll);

    fileInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convert(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#jtp-example').addEventListener('click', function () {
      var sample = sampleCanvas();
      var dataUrl = sample.toDataURL('image/jpeg', 0.9);
      loadJpeg(dataUrl);
      if (currentJpeg) { convert(); }
    });
    root.querySelector('#jtp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#jtp-download').addEventListener('click', function () {
      if (!currentPdf) { status.textContent = 'Nothing to download yet.'; return; }
      var blob = new Blob([currentPdf], { type: 'application/pdf' });
      downloadBlob(blob, 'jpg-to-pdf-converter-result.pdf');
      status.textContent = 'PDF downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
