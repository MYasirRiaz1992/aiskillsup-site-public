(function () {
  'use strict';

  var SAMPLE_PARAGRAPHS = [
    'Hello from a Word file.',
    'This text was read out of a .docx file in the browser.',
    'Each paragraph becomes one line of plain text.'
  ];

  function sampleParagraphs() {
    return SAMPLE_PARAGRAPHS.slice();
  }

  // CRC32 and a stored ZIP writer. The same writer builds the sample file
  // for Try an example, so the example runs through the reader.
  var CRC_TABLE = null;

  function crcTable() {
    if (CRC_TABLE) { return CRC_TABLE; }
    var table = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[n] = c >>> 0;
    }
    CRC_TABLE = table;
    return table;
  }

  function crc32(bytes) {
    var table = crcTable();
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) {
      crc = table[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function textBytes(text) {
    return new TextEncoder().encode(text);
  }

  function buildZip(entries) {
    var localParts = [];
    var centralParts = [];
    var offset = 0;
    for (var i = 0; i < entries.length; i++) {
      var nameBytes = textBytes(entries[i].name);
      var data = entries[i].data;
      var crc = crc32(data);
      var local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true);
      local.setUint16(4, 20, true);
      local.setUint16(6, 0, true);
      local.setUint16(8, 0, true);
      local.setUint16(10, 0, true);
      local.setUint16(12, 0x0021, true);
      local.setUint32(14, crc, true);
      local.setUint32(18, data.length, true);
      local.setUint32(22, data.length, true);
      local.setUint16(26, nameBytes.length, true);
      local.setUint16(28, 0, true);
      localParts.push(new Uint8Array(local.buffer));
      localParts.push(nameBytes);
      localParts.push(data);
      var central = new DataView(new ArrayBuffer(46));
      central.setUint32(0, 0x02014b50, true);
      central.setUint16(4, 20, true);
      central.setUint16(6, 20, true);
      central.setUint16(8, 0, true);
      central.setUint16(10, 0, true);
      central.setUint16(12, 0, true);
      central.setUint16(14, 0x0021, true);
      central.setUint32(16, crc, true);
      central.setUint32(20, data.length, true);
      central.setUint32(24, data.length, true);
      central.setUint16(28, nameBytes.length, true);
      central.setUint16(30, 0, true);
      central.setUint16(32, 0, true);
      central.setUint16(34, 0, true);
      central.setUint16(36, 0, true);
      central.setUint32(38, 0, true);
      central.setUint32(42, offset, true);
      centralParts.push(new Uint8Array(central.buffer));
      centralParts.push(nameBytes);
      offset += 30 + nameBytes.length + data.length;
    }
    var centralStart = offset;
    var centralSize = 0;
    for (var j = 0; j < centralParts.length; j++) { centralSize += centralParts[j].length; }
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(4, 0, true);
    end.setUint16(6, 0, true);
    end.setUint16(8, entries.length, true);
    end.setUint16(10, entries.length, true);
    end.setUint32(12, centralSize, true);
    end.setUint32(16, centralStart, true);
    end.setUint16(20, 0, true);
    var all = localParts.concat(centralParts);
    all.push(new Uint8Array(end.buffer));
    var total = 0;
    for (var m = 0; m < all.length; m++) { total += all[m].length; }
    var out = new Uint8Array(total);
    var pos = 0;
    for (var n = 0; n < all.length; n++) { out.set(all[n], pos); pos += all[n].length; }
    return out;
  }

  function xmlEscape(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function docxXml(paragraphs) {
    var xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>';
    for (var i = 0; i < paragraphs.length; i++) {
      xml += '<w:p><w:r><w:t xml:space="preserve">' + xmlEscape(paragraphs[i]) + '</w:t></w:r></w:p>';
    }
    xml += '</w:body></w:document>';
    return xml;
  }

  function buildDocx(paragraphs) {
    var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
    return buildZip([
      { name: '[Content_Types].xml', data: textBytes(contentTypes) },
      { name: '_rels/.rels', data: textBytes(rels) },
      { name: 'word/document.xml', data: textBytes(docxXml(paragraphs)) }
    ]);
  }

  // Reader: parse the ZIP central directory, then read document.xml.
  function readU16(bytes, off) {
    return bytes[off] | (bytes[off + 1] << 8);
  }

  function readU32(bytes, off) {
    return (bytes[off] | (bytes[off + 1] << 8) | (bytes[off + 2] << 16) | (bytes[off + 3] << 24)) >>> 0;
  }

  function findEocd(bytes) {
    for (var i = bytes.length - 22; i >= 0; i--) {
      if (bytes[i] === 0x50 && bytes[i + 1] === 0x4b && bytes[i + 2] === 0x05 && bytes[i + 3] === 0x06) { return i; }
    }
    return -1;
  }

  function invalidFile() {
    return new Error('Not a valid Word file. Pick a real .docx file.');
  }

  function inflateRaw(data) {
    if (typeof DecompressionStream === 'undefined') {
      return Promise.reject(new Error('This file uses compressed entries, which need a browser to open.'));
    }
    var stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Response(stream).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }

  function unzipEntries(bytes) {
    if (!bytes || bytes.length < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
      return Promise.reject(invalidFile());
    }
    var eocd = findEocd(bytes);
    if (eocd < 0) { return Promise.reject(invalidFile()); }
    var count = readU16(bytes, eocd + 10);
    var cdOffset = readU32(bytes, eocd + 16);
    var entries = {};
    var pos = cdOffset;
    var chain = Promise.resolve();
    for (var i = 0; i < count; i++) {
      (function (entryPos) {
        chain = chain.then(function () {
          if (readU32(bytes, entryPos) !== 0x02014b50) { throw invalidFile(); }
          var method = readU16(bytes, entryPos + 10);
          var compSize = readU32(bytes, entryPos + 20);
          var nameLen = readU16(bytes, entryPos + 28);
          var extraLen = readU16(bytes, entryPos + 30);
          var commentLen = readU16(bytes, entryPos + 32);
          var localOff = readU32(bytes, entryPos + 42);
          var name = new TextDecoder().decode(bytes.subarray(entryPos + 46, entryPos + 46 + nameLen));
          var localNameLen = readU16(bytes, localOff + 26);
          var localExtraLen = readU16(bytes, localOff + 28);
          var dataStart = localOff + 30 + localNameLen + localExtraLen;
          var comp = bytes.subarray(dataStart, dataStart + compSize);
          var dataPromise;
          if (method === 0) { dataPromise = Promise.resolve(new Uint8Array(comp)); }
          else if (method === 8) { dataPromise = inflateRaw(comp); }
          else { return Promise.reject(new Error('Not a valid Word file. This entry uses an unsupported compression method.')); }
          return dataPromise.then(function (data) { entries[name] = data; });
        });
      })(pos);
      pos += 46 + readU16(bytes, pos + 28) + readU16(bytes, pos + 30) + readU16(bytes, pos + 32);
    }
    return chain.then(function () { return entries; });
  }

  function decodeXmlEntities(text) {
    return text.replace(/&#(\d+);/g, function (m, code) { return String.fromCharCode(parseInt(code, 10)); })
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  }

  function extractDocxText(xml) {
    if (typeof xml !== 'string' || !xml) { return ''; }
    var paragraphs = [];
    var pRe = /<w:p\b[^>]*>([\s\S]*?)<\/w:p>/g;
    var m;
    while ((m = pRe.exec(xml)) !== null) {
      var body = m[1].replace(/<w:tab\s*\/>/g, '\t').replace(/<w:br\s*\/>/g, '\n');
      var text = '';
      var tRe = /<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g;
      var t;
      while ((t = tRe.exec(body)) !== null) { text += decodeXmlEntities(t[1]); }
      paragraphs.push(text);
    }
    if (paragraphs.length === 0) {
      var all = '';
      var tRe2 = /<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g;
      var t2;
      while ((t2 = tRe2.exec(xml)) !== null) { all += decodeXmlEntities(t2[1]); }
      return all;
    }
    return paragraphs.join('\n');
  }

  function parseDocx(bytes) {
    return unzipEntries(bytes).then(function (entries) {
      var docData = entries['word/document.xml'];
      if (!docData) { throw invalidFile(); }
      var xml = new TextDecoder().decode(docData);
      return extractDocxText(xml);
    });
  }

  function docxStats(text) {
    if (typeof text !== 'string' || text === '') {
      return { paragraphs: 0, words: 0, characters: 0 };
    }
    var paragraphs = text.split('\n').length;
    var trimmed = text.replace(/^\s+|\s+$/g, '');
    var words = trimmed === '' ? 0 : trimmed.split(/\s+/).length;
    return { paragraphs: paragraphs, words: words, characters: text.length };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sampleParagraphs: sampleParagraphs, crc32: crc32, buildZip: buildZip, docxXml: docxXml, buildDocx: buildDocx, unzipEntries: unzipEntries, decodeXmlEntities: decodeXmlEntities, extractDocxText: extractDocxText, parseDocx: parseDocx, docxStats: docxStats };
  }

  if (typeof document === 'undefined') { return; }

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

  function init() {
    var root = document.querySelector('[data-tool-shell="docx-to-text-converter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#docx-to-text-converter-file');
    var result = root.querySelector('#docx-to-text-converter-result');
    var status = root.querySelector('#docx-to-text-converter-status');
    var visual = root.querySelector('#docx-to-text-converter-visual');
    var currentText = '';

    function renderVisual(text) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var stats = docxStats(text);
      if (!text) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a file to see the text counts.';
        visual.appendChild(emptyLine);
        return;
      }
      var counts = [
        'Paragraphs: ' + stats.paragraphs,
        'Words: ' + stats.words,
        'Characters: ' + stats.characters
      ];
      for (var i = 0; i < counts.length; i++) {
        var line = document.createElement('p');
        line.textContent = counts[i];
        visual.appendChild(line);
      }
    }

    function show(text) {
      currentText = text;
      if (result) { result.textContent = text; }
      if (visual) { renderVisual(text); }
    }

    function showError(message) {
      currentText = '';
      if (result) { result.textContent = message; }
      if (visual) { renderVisual(''); }
      if (status) { status.textContent = message; }
    }

    function clearAll() {
      currentText = '';
      if (fileInput) { fileInput.value = ''; }
      if (result) { result.textContent = 'Pick a .docx file to read its text.'; }
      if (visual) { renderVisual(''); }
      if (status) { status.textContent = ''; }
    }

    function readFile(file) {
      if (!file) { showError('Pick a .docx file first.'); return; }
      file.arrayBuffer().then(function (buf) {
        return parseDocx(new Uint8Array(buf));
      }).then(function (text) {
        if (!text) { showError('The file has no readable text.'); return; }
        show(text);
        if (status) { status.textContent = 'Text read from the Word file.'; }
      }).catch(function (err) {
        showError(err && err.message ? err.message : 'Not a valid Word file. Pick a real .docx file.');
      });
    }

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        if (fileInput.files && fileInput.files.length > 0) { readFile(fileInput.files[0]); }
      });
    }

    root.querySelector('#docx-to-text-converter-example').addEventListener('click', function () {
      var bytes = buildDocx(sampleParagraphs());
      parseDocx(bytes).then(function (text) {
        show(text);
        if (status) { status.textContent = 'Example file converted.'; }
      }).catch(function (err) {
        showError(err && err.message ? err.message : 'Not a valid Word file. Pick a real .docx file.');
      });
    });

    root.querySelector('#docx-to-text-converter-copy').addEventListener('click', function () {
      var line = currentText || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#docx-to-text-converter-download').addEventListener('click', function () {
      if (!currentText) { showError('Pick a .docx file first.'); return; }
      downloadFile(currentText + '\n', 'docx-to-text-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#docx-to-text-converter-clear').addEventListener('click', clearAll);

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
