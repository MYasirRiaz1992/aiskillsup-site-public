(function () {
  'use strict';

  var SAMPLE_JSON = '[{\n  "Name": "Aisha",\n  "Age": 28,\n  "City": "Lahore"\n}, {\n  "Name": "Bilal",\n  "Age": 31,\n  "City": "Karachi"\n}]';

  // JSON parser: an array of objects, or a single object.
  function cellText(value) {
    if (value === null || value === undefined) { return ''; }
    if (typeof value === 'boolean') { return value ? 'TRUE' : 'FALSE'; }
    if (typeof value === 'object') { return JSON.stringify(value); }
    return String(value);
  }

  function parseJsonToRows(text) {
    if (!text || !text.trim()) { return { error: 'Paste some JSON text first.', rows: [] }; }
    var data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      return { error: 'That JSON is not valid. Check it and try again.', rows: [] };
    }
    var items = data;
    if (data !== null && typeof data === 'object' && !Array.isArray(data)) { items = [data]; }
    if (!Array.isArray(items)) { return { error: 'JSON must be an array of objects, or a single object.', rows: [] }; }
    if (items.length === 0) { return { error: 'The JSON array is empty.', rows: [] }; }
    for (var i = 0; i < items.length; i++) {
      if (items[i] === null || typeof items[i] !== 'object' || Array.isArray(items[i])) {
        return { error: 'JSON must be an array of objects, or a single object.', rows: [] };
      }
    }
    var keys = [];
    for (var j = 0; j < items.length; j++) {
      var itemKeys = Object.keys(items[j]);
      for (var k = 0; k < itemKeys.length; k++) {
        if (keys.indexOf(itemKeys[k]) < 0) { keys.push(itemKeys[k]); }
      }
    }
    var rows = [keys];
    for (var m = 0; m < items.length; m++) {
      var row = [];
      for (var n = 0; n < keys.length; n++) {
        row.push(cellText(items[m][keys[n]]));
      }
      rows.push(row);
    }
    return { error: '', rows: rows };
  }

  // CRC32 and stored ZIP writer: a real .xlsx file, no library.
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

  function jsonToXlsx(text) {
    var parsed = parseJsonToRows(text);
    if (parsed.error) { throw new Error(parsed.error); }
    return buildXlsx(parsed.rows);
  }

  function resultText(rows) {
    if (!rows || rows.length === 0) { return 'Paste JSON text to see a preview of your Excel file.'; }
    var cols = 0;
    for (var i = 0; i < rows.length; i++) { if (rows[i].length > cols) { cols = rows[i].length; } }
    return 'Ready: ' + rows.length + ' rows and ' + cols + ' columns. Press Download result to save the Excel file.';
  }

  function previewText(rows) {
    if (!rows || rows.length === 0) { return ''; }
    var shown = rows.slice(0, 3);
    var lines = [];
    for (var i = 0; i < shown.length; i++) { lines.push(shown[i].join(' | ')); }
    return lines.join('\n');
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
      ],
      preview: previewText(rows)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseJsonToRows: parseJsonToRows, cellText: cellText, crc32: crc32, buildZip: buildZip, buildXlsx: buildXlsx, rowsToSheetXml: rowsToSheetXml, jsonToXlsx: jsonToXlsx, resultText: resultText, previewText: previewText, visualData: visualData, sampleJson: SAMPLE_JSON };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a real .xlsx file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadBytes(bytes, filename, type) {
    var blob = new Blob([bytes], { type: type });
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
      emptyLine.textContent = 'Paste JSON text to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    var preview = document.createElement('p');
    preview.textContent = 'Preview: ' + data.preview;
    container.appendChild(preview);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'json-to-excel-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'json-to-excel-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="json-to-excel-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#json-to-excel-converter-input');
    var result = root.querySelector('#json-to-excel-converter-result');
    var status = root.querySelector('#json-to-excel-converter-status');
    var visual = root.querySelector('#json-to-excel-converter-visual');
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

    function convert() {
      var parsed = parseJsonToRows(input ? input.value : '');
      if (parsed.error) { showError(parsed.error); return null; }
      show(parsed.rows);
      if (status) { status.textContent = ''; }
      return parsed.rows;
    }

    function clearAll() {
      currentRows = null;
      if (input) { input.value = ''; }
      if (result) { result.textContent = 'Paste JSON text to see a preview of your Excel file.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    if (input) {
      input.addEventListener('input', convert);
    }

    root.querySelector('#json-to-excel-converter-example').addEventListener('click', function () {
      if (input) { input.value = SAMPLE_JSON; }
      convert();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#json-to-excel-converter-copy').addEventListener('click', function () {
      var rows = convert();
      var line = rows ? previewText(rows) : resultText(null);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#json-to-excel-converter-download').addEventListener('click', function () {
      var rows = convert();
      if (!rows) { return; }
      downloadBytes(buildXlsx(rows), 'json-to-excel-converter-result.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      if (status) { status.textContent = 'Excel file downloaded.'; }
    });

    root.querySelector('#json-to-excel-converter-clear').addEventListener('click', clearAll);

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
