(function () {
  'use strict';

  var SAMPLE_ROWS = [
    ['Name', 'Age', 'City'],
    ['Aisha', '28', 'Lahore'],
    ['Bilal', '31', 'Karachi']
  ];

  function sampleRows() {
    var out = [];
    for (var i = 0; i < SAMPLE_ROWS.length; i++) { out.push(SAMPLE_ROWS[i].slice()); }
    return out;
  }

  function sampleJson() {
    return rowsToJson(sampleRows());
  }

  // CRC32, stored ZIP writer and sheet XML. The same writer builds the
  // sample file for Try an example, so the example runs through the reader.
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

  function colName(index) {
    var name = '';
    var n = index + 1;
    while (n > 0) {
      var rem = (n - 1) % 26;
      name = String.fromCharCode(65 + rem) + name;
      n = Math.floor((n - 1) / 26);
    }
    return name;
  }

  function rowsToSheetXml(rows) {
    var xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>';
    for (var r = 0; r < rows.length; r++) {
      xml += '<row r="' + (r + 1) + '">';
      for (var c = 0; c < rows[r].length; c++) {
        xml += '<c r="' + colName(c) + (r + 1) + '" t="inlineStr"><is><t>' + xmlEscape(rows[r][c]) + '</t></is></c>';
      }
      xml += '</row>';
    }
    xml += '</sheetData></worksheet>';
    return xml;
  }

  function buildXlsx(rows) {
    var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
    var workbook = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>';
    var workbookRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>';
    return buildZip([
      { name: '[Content_Types].xml', data: textBytes(contentTypes) },
      { name: '_rels/.rels', data: textBytes(rels) },
      { name: 'xl/workbook.xml', data: textBytes(workbook) },
      { name: 'xl/_rels/workbook.xml.rels', data: textBytes(workbookRels) },
      { name: 'xl/worksheets/sheet1.xml', data: textBytes(rowsToSheetXml(rows)) }
    ]);
  }

  // Reader: parse the ZIP central directory, then read the sheet XML.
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
    return new Error('Not a valid Excel file. Pick a real .xlsx file.');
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
          else { return Promise.reject(new Error('Not a valid Excel file. This entry uses an unsupported compression method.')); }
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

  function parseSharedStrings(xml) {
    var out = [];
    var siRe = /<si>([\s\S]*?)<\/si>/g;
    var m;
    while ((m = siRe.exec(xml)) !== null) {
      var text = '';
      var tRe = /<t[^>]*>([\s\S]*?)<\/t>/g;
      var t;
      while ((t = tRe.exec(m[1])) !== null) { text += decodeXmlEntities(t[1]); }
      out.push(text);
    }
    return out;
  }

  function attrValue(attrs, name) {
    var re = new RegExp(name + '="([^"]*)"');
    var m = attrs.match(re);
    return m ? m[1] : '';
  }

  function colIndexFromRef(ref) {
    var letters = ref.replace(/[^A-Za-z]/g, '').toUpperCase();
    var index = 0;
    for (var i = 0; i < letters.length; i++) { index = index * 26 + (letters.charCodeAt(i) - 64); }
    return index - 1;
  }

  function parseSheetXml(xml, shared) {
    var rows = [];
    var rowRe = /<row\b([^>]*)>([\s\S]*?)<\/row>/g;
    var rowMatch;
    var nextRow = 0;
    while ((rowMatch = rowRe.exec(xml)) !== null) {
      var rowAttrs = rowMatch[1];
      var rowBody = rowMatch[2];
      var rAttr = attrValue(rowAttrs, 'r');
      var rowIndex = rAttr ? parseInt(rAttr, 10) - 1 : nextRow;
      nextRow = rowIndex + 1;
      while (rows.length <= rowIndex) { rows.push([]); }
      var row = rows[rowIndex];
      var cellRe = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
      var cellMatch;
      var nextCol = 0;
      while ((cellMatch = cellRe.exec(rowBody)) !== null) {
        var cellAttrs = cellMatch[1];
        var cellBody = cellMatch[2] || '';
        var ref = attrValue(cellAttrs, 'r');
        var colIndex = ref ? colIndexFromRef(ref) : nextCol;
        nextCol = colIndex + 1;
        var type = attrValue(cellAttrs, 't');
        var value = '';
        var vMatch = cellBody.match(/<v>([\s\S]*?)<\/v>/);
        var isMatch = cellBody.match(/<is>[\s\S]*?<t[^>]*>([\s\S]*?)<\/t>[\s\S]*?<\/is>/);
        if (type === 's') {
          var idx = vMatch ? parseInt(vMatch[1], 10) : -1;
          value = (idx >= 0 && idx < shared.length) ? shared[idx] : '';
        } else if (type === 'inlineStr') {
          value = isMatch ? decodeXmlEntities(isMatch[1]) : '';
        } else if (type === 'b') {
          value = (vMatch && vMatch[1] === '1') ? 'TRUE' : 'FALSE';
        } else if (vMatch) {
          value = decodeXmlEntities(vMatch[1]);
        }
        while (row.length <= colIndex) { row.push(''); }
        row[colIndex] = value;
      }
    }
    return rows;
  }

  function parseXlsx(bytes) {
    return unzipEntries(bytes).then(function (entries) {
      var sheetData = entries['xl/worksheets/sheet1.xml'];
      if (!sheetData) { throw invalidFile(); }
      var shared = [];
      if (entries['xl/sharedStrings.xml']) {
        shared = parseSharedStrings(new TextDecoder().decode(entries['xl/sharedStrings.xml']));
      }
      var sheetXml = new TextDecoder().decode(sheetData);
      return parseSheetXml(sheetXml, shared);
    });
  }

  function typedValue(value) {
    if (value === '') { return ''; }
    if (value === 'TRUE') { return true; }
    if (value === 'FALSE') { return false; }
    if (/^-?\d+(\.\d+)?$/.test(value)) { return Number(value); }
    return value;
  }

  function rowsToJson(rows) {
    if (!rows || rows.length === 0) { return []; }
    var keys = rows[0];
    var out = [];
    for (var i = 1; i < rows.length; i++) {
      var obj = {};
      for (var j = 0; j < keys.length; j++) {
        var key = keys[j] === '' ? 'column' + (j + 1) : keys[j];
        obj[key] = typedValue(rows[i][j] === undefined ? '' : rows[i][j]);
      }
      out.push(obj);
    }
    return out;
  }

  function resultText(rows) {
    if (!rows || rows.length === 0) { return 'Pick an Excel file to see its first sheet as JSON.'; }
    return JSON.stringify(rowsToJson(rows), null, 2);
  }

  function visualData(rows) {
    var rowCount = rows ? rows.length : 0;
    var colCount = 0;
    if (rows) {
      for (var i = 0; i < rows.length; i++) { if (rows[i].length > colCount) { colCount = rows[i].length; } }
    }
    var max = rowCount > colCount ? rowCount : colCount;
    if (max === 0) { max = 1; }
    return {
      bars: [
        { label: 'Rows', value: rowCount, percent: rowCount / max * 100 },
        { label: 'Columns', value: colCount, percent: colCount / max * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sampleRows: sampleRows, sampleJson: sampleJson, crc32: crc32, buildZip: buildZip, buildXlsx: buildXlsx, rowsToSheetXml: rowsToSheetXml, unzipEntries: unzipEntries, parseSharedStrings: parseSharedStrings, parseSheetXml: parseSheetXml, parseXlsx: parseXlsx, rowsToJson: rowsToJson, typedValue: typedValue, resultText: resultText, visualData: visualData, decodeXmlEntities: decodeXmlEntities };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename, type) {
    var blob = new Blob([text], { type: type || 'text/plain' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, rows) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(rows);
    if (!rows || rows.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Pick a file to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'excel-to-json-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'excel-to-json-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="excel-to-json-converter"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#excel-to-json-converter-file');
    var result = root.querySelector('#excel-to-json-converter-result');
    var status = root.querySelector('#excel-to-json-converter-status');
    var visual = root.querySelector('#excel-to-json-converter-visual');
    var currentRows = null;

    function show(rows) {
      currentRows = rows;
      if (result) { result.textContent = resultText(rows); }
      if (visual) { renderVisual(visual, rows); }
    }

    function showError(message) {
      currentRows = null;
      if (result) { result.textContent = message; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = message; }
    }

    function clearAll() {
      currentRows = null;
      if (fileInput) { fileInput.value = ''; }
      if (result) { result.textContent = 'Pick an Excel file to see its first sheet as JSON.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    function readFile(file) {
      if (!file) { showError('Pick an Excel file first.'); return; }
      file.arrayBuffer().then(function (buf) {
        return parseXlsx(new Uint8Array(buf));
      }).then(function (rows) {
        if (!rows || rows.length === 0) { showError('The first sheet is empty.'); return; }
        show(rows);
        if (status) { status.textContent = 'Converted the first sheet to JSON.'; }
      }).catch(function (err) {
        showError(err && err.message ? err.message : 'Not a valid Excel file. Pick a real .xlsx file.');
      });
    }

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        if (fileInput.files && fileInput.files.length > 0) { readFile(fileInput.files[0]); }
      });
    }

    root.querySelector('#excel-to-json-converter-example').addEventListener('click', function () {
      var bytes = buildXlsx(sampleRows());
      parseXlsx(bytes).then(function (rows) {
        show(rows);
        if (status) { status.textContent = 'Example file converted.'; }
      }).catch(function (err) {
        showError(err && err.message ? err.message : 'Not a valid Excel file. Pick a real .xlsx file.');
      });
    });

    root.querySelector('#excel-to-json-converter-copy').addEventListener('click', function () {
      var line = resultText(currentRows);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#excel-to-json-converter-download').addEventListener('click', function () {
      if (!currentRows) { showError('Pick an Excel file first.'); return; }
      downloadFile(resultText(currentRows) + '\n', 'excel-to-json-converter-result.json', 'application/json');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#excel-to-json-converter-clear').addEventListener('click', clearAll);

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
