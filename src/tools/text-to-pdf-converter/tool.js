(function () {
  'use strict';

  var MAX_CHARS_PER_LINE = 90;
  var MAX_LINES_PER_PAGE = 45;

  function trimText(input) {
    if (typeof input !== 'string') { return ''; }
    return input.replace(/^\s+|\s+$/g, '');
  }

  // Makes text safe for a PDF string: escapes backslash and round brackets,
  // and swaps any character outside plain ASCII for a question mark.
  function escapePdfText(text) {
    var out = '';
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      var ch = text.charAt(i);
      if (ch === '\\') { out += '\\\\'; }
      else if (ch === '(') { out += '\\('; }
      else if (ch === ')') { out += '\\)'; }
      else if (code < 32 || code > 126) { out += '?'; }
      else { out += ch; }
    }
    return out;
  }

  function wrapOneLine(line, maxChars) {
    var out = [];
    var words = line.split(' ');
    var current = '';
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      while (word.length > maxChars) {
        if (current) { out.push(current); current = ''; }
        out.push(word.slice(0, maxChars));
        word = word.slice(maxChars);
      }
      if (!current) { current = word; }
      else if (current.length + 1 + word.length <= maxChars) { current += ' ' + word; }
      else { out.push(current); current = word; }
    }
    if (current || out.length === 0) { out.push(current); }
    return out;
  }

  // Splits text into lines of about 90 characters, keeping blank lines as empty lines.
  function wrapPdfLines(text, maxChars) {
    var limit = maxChars || MAX_CHARS_PER_LINE;
    var out = [];
    var rawLines = String(text).split('\n');
    for (var i = 0; i < rawLines.length; i++) {
      var pieces = wrapOneLine(rawLines[i], limit);
      for (var j = 0; j < pieces.length; j++) { out.push(pieces[j]); }
    }
    return out;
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

  function chunkLines(lines, size) {
    var pages = [];
    for (var i = 0; i < lines.length; i += size) {
      pages.push(lines.slice(i, i + size));
    }
    return pages;
  }

  // Builds a real PDF by hand: catalog, pages, a Helvetica font object,
  // one page object and one content stream per page, then the xref table.
  function buildTextPdf(text) {
    if (!trimText(text)) { throw new Error('Type or paste some text first.'); }
    var lines = wrapPdfLines(text, MAX_CHARS_PER_LINE);
    var pages = chunkLines(lines, MAX_LINES_PER_PAGE);
    var pageCount = pages.length;
    var parts = [];
    var offsets = [];
    var pos = 0;
    function add(bytes) { parts.push(bytes); pos += bytes.length; }
    function addObj(n, body) {
      offsets[n] = pos;
      add(asciiBytes(n + ' 0 obj\n' + body + '\nendobj\n'));
    }
    var pageObjNums = [];
    var contentObjNums = [];
    for (var p = 0; p < pageCount; p++) {
      pageObjNums.push(4 + p * 2);
      contentObjNums.push(5 + p * 2);
    }
    var totalObjects = 3 + pageCount * 2;
    add(asciiBytes('%PDF-1.4\n'));
    addObj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    var kids = '';
    for (var k = 0; k < pageObjNums.length; k++) {
      kids += pageObjNums[k] + ' 0 R ';
    }
    addObj(2, '<< /Type /Pages /Kids [' + kids + '] /Count ' + pageCount + ' >>');
    addObj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    for (var q = 0; q < pageCount; q++) {
      var stream = 'BT /F1 12 Tf 14 TL 50 750 Td';
      var pageLines = pages[q];
      for (var l = 0; l < pageLines.length; l++) {
        stream += ' (' + escapePdfText(pageLines[l]) + ') Tj T*';
      }
      stream += ' ET\n';
      addObj(pageObjNums[q], '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents ' + contentObjNums[q] + ' 0 R >>');
      addObj(contentObjNums[q], '<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream');
    }
    var xrefPos = pos;
    var xref = 'xref\n0 ' + (totalObjects + 1) + '\n0000000000 65535 f \n';
    for (var i = 1; i <= totalObjects; i++) {
      xref += pad10(offsets[i]) + ' 00000 n \n';
    }
    xref += 'trailer\n<< /Size ' + (totalObjects + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF\n';
    add(asciiBytes(xref));
    var out = new Uint8Array(pos);
    var at = 0;
    for (var j = 0; j < parts.length; j++) { out.set(parts[j], at); at += parts[j].length; }
    return out;
  }

  function pdfPageCount(text) {
    if (!trimText(text)) { return 0; }
    return chunkLines(wrapPdfLines(text, MAX_CHARS_PER_LINE), MAX_LINES_PER_PAGE).length;
  }

  function pdfLineCount(text) {
    if (!trimText(text)) { return 0; }
    return wrapPdfLines(text, MAX_CHARS_PER_LINE).length;
  }

  function formatKb(bytes) {
    return (Math.round(bytes / 102.4) / 10).toFixed(1);
  }

  function pdfResultText(text, pdfBytes) {
    var pages = pdfPageCount(text);
    var lines = pdfLineCount(text);
    return 'PDF created, ' + pages + ' page' + (pages === 1 ? '' : 's') + ', ' + lines + ' line' + (lines === 1 ? '' : 's') + ', ' + formatKb(pdfBytes.length) + ' KB. The PDF was made in your browser, and your text never left it.';
  }

  function pdfVisual(text, pdfBytes) {
    if (!pdfBytes || pdfBytes.length === 0 || !trimText(text)) { return null; }
    return {
      pages: pdfPageCount(text),
      lines: pdfLineCount(text),
      kb: formatKb(pdfBytes.length),
      text: pdfResultText(text, pdfBytes)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { escapePdfText: escapePdfText, wrapPdfLines: wrapPdfLines, buildTextPdf: buildTextPdf, pdfPageCount: pdfPageCount, pdfLineCount: pdfLineCount, pdfResultText: pdfResultText, pdfVisual: pdfVisual, formatKb: formatKb };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-to-pdf-converter"]');
    if (!root) { return; }
    var textField = root.querySelector('#text-to-pdf-converter-text');
    var result = root.querySelector('#text-to-pdf-converter-result');
    var status = root.querySelector('#text-to-pdf-converter-status');
    var visual = root.querySelector('#text-to-pdf-converter-visual');
    if (!textField || !result) { return; }

    var currentPdf = null;
    var lastSummary = '';

    function renderVisual(data) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var line = document.createElement('p');
      if (!data) {
        line.textContent = 'Your PDF details will appear here after you convert.';
      } else {
        line.textContent = data.text;
      }
      visual.appendChild(line);
    }

    function convert() {
      if (!trimText(textField.value)) {
        result.textContent = 'Type or paste some text first.';
        lastSummary = '';
        currentPdf = null;
        renderVisual(null);
        return;
      }
      var pdf;
      try {
        pdf = buildTextPdf(textField.value);
      } catch (e) {
        result.textContent = e.message;
        lastSummary = '';
        currentPdf = null;
        renderVisual(null);
        return;
      }
      currentPdf = pdf;
      lastSummary = pdfResultText(textField.value, pdf);
      result.textContent = lastSummary;
      renderVisual(pdfVisual(textField.value, pdf));
    }

    root.querySelector('#text-to-pdf-converter-convert').addEventListener('click', convert);

    root.querySelector('#text-to-pdf-converter-example').addEventListener('click', function () {
      textField.value = 'My first PDF\n\nThis is a short note made with the Text to PDF Converter. The tool turns plain text into a real PDF file in the browser, and the text never leaves this device.';
      convert();
      if (status) { status.textContent = 'Example loaded and converted.'; }
    });

    root.querySelector('#text-to-pdf-converter-copy').addEventListener('click', function () {
      if (!lastSummary) { if (status) { status.textContent = 'Nothing to copy yet. Convert some text first.'; } return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastSummary).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastSummary;
      }
    });

    root.querySelector('#text-to-pdf-converter-download').addEventListener('click', function () {
      if (!currentPdf) { if (status) { status.textContent = 'Nothing to download yet. Convert some text first.'; } return; }
      var blob = new Blob([currentPdf], { type: 'application/pdf' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'text-to-pdf-converter-result.pdf');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'PDF downloaded.'; }
    });

    function clearAll() {
      textField.value = '';
      currentPdf = null;
      lastSummary = '';
      result.textContent = 'Paste plain text, then press Convert to PDF.';
      if (status) { status.textContent = ''; }
      renderVisual(null);
    }

    root.querySelector('#text-to-pdf-converter-clear').addEventListener('click', clearAll);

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
