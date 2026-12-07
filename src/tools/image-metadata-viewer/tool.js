(function () {
  'use strict';

  function readU16(bytes, offset, littleEndian) {
    if (littleEndian) { return bytes[offset] | (bytes[offset + 1] << 8); }
    return (bytes[offset] << 8) | bytes[offset + 1];
  }

  function readU32(bytes, offset, littleEndian) {
    if (littleEndian) { return bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16) | (bytes[offset + 3] * 16777216); }
    return (bytes[offset] * 16777216) | (bytes[offset + 1] << 16) | (bytes[offset + 2] << 8) | bytes[offset + 3];
  }

  function readAscii(bytes, start, count) {
    var text = '';
    for (var i = 0; i < count; i++) {
      var code = bytes[start + i];
      if (code === 0) { break; }
      text += String.fromCharCode(code);
    }
    return text;
  }

  function parseExif(bytes) {
    var empty = { hasExif: false, make: '', model: '', date: '', width: 0, height: 0, orientation: 0 };
    if (!bytes || bytes.length < 4) { return empty; }
    if (bytes[0] !== 0xFF || bytes[1] !== 0xD8) { return empty; }
    var pos = 2;
    var tiffStart = -1;
    while (pos + 3 < bytes.length) {
      if (bytes[pos] !== 0xFF) { pos++; continue; }
      var marker = bytes[pos + 1];
      if (marker === 0xDA || marker === 0xD9) { break; }
      if (marker === 0xD8 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) { pos += 2; continue; }
      var length = (bytes[pos + 2] << 8) | bytes[pos + 3];
      if (length < 2 || pos + 2 + length > bytes.length + 2) { break; }
      if (marker === 0xE1 && length >= 8) {
        var dataStart = pos + 4;
        if (bytes[dataStart] === 0x45 && bytes[dataStart + 1] === 0x78 && bytes[dataStart + 2] === 0x69 && bytes[dataStart + 3] === 0x66 && bytes[dataStart + 4] === 0 && bytes[dataStart + 5] === 0) {
          tiffStart = dataStart + 6;
          break;
        }
      }
      pos += 2 + length;
    }
    if (tiffStart === -1) { return empty; }
    var littleEndian;
    if (bytes[tiffStart] === 0x49 && bytes[tiffStart + 1] === 0x49) { littleEndian = true; }
    else if (bytes[tiffStart] === 0x4D && bytes[tiffStart + 1] === 0x4D) { littleEndian = false; }
    else { return empty; }
    if (readU16(bytes, tiffStart + 2, littleEndian) !== 42) { return empty; }
    var ifdOffset = readU32(bytes, tiffStart + 4, littleEndian);
    var ifdPos = tiffStart + ifdOffset;
    if (ifdPos + 2 > bytes.length) { return empty; }
    var count = readU16(bytes, ifdPos, littleEndian);
    var result = { hasExif: true, make: '', model: '', date: '', width: 0, height: 0, orientation: 0 };
    var typeSize = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
    for (var i = 0; i < count; i++) {
      var entry = ifdPos + 2 + i * 12;
      if (entry + 12 > bytes.length) { break; }
      var tag = readU16(bytes, entry, littleEndian);
      var type = readU16(bytes, entry + 2, littleEndian);
      var valueCount = readU32(bytes, entry + 4, littleEndian);
      var unit = typeSize[type] || 1;
      var totalSize = unit * valueCount;
      var valuePos;
      if (totalSize <= 4) { valuePos = entry + 8; } else { valuePos = tiffStart + readU32(bytes, entry + 8, littleEndian); }
      if (tag === 0x010F && type === 2) { result.make = readAscii(bytes, valuePos, valueCount); }
      if (tag === 0x0110 && type === 2) { result.model = readAscii(bytes, valuePos, valueCount); }
      if (tag === 0x0132 && type === 2) { result.date = readAscii(bytes, valuePos, valueCount); }
      if (tag === 0x0100 && (type === 4 || type === 3)) { result.width = type === 4 ? readU32(bytes, valuePos, littleEndian) : readU16(bytes, valuePos, littleEndian); }
      if (tag === 0x0101 && (type === 4 || type === 3)) { result.height = type === 4 ? readU32(bytes, valuePos, littleEndian) : readU16(bytes, valuePos, littleEndian); }
      if (tag === 0x0112 && type === 3) { result.orientation = readU16(bytes, valuePos, littleEndian); }
    }
    return result;
  }

  function formatExifSummary(parsed) {
    if (!parsed || !parsed.hasExif) { return 'This JPEG file has no EXIF data.'; }
    var lines = ['EXIF data found.'];
    lines.push('Camera make: ' + (parsed.make || 'not recorded'));
    lines.push('Camera model: ' + (parsed.model || 'not recorded'));
    lines.push('Date taken: ' + (parsed.date || 'not recorded'));
    lines.push('Width: ' + (parsed.width || 'not recorded') + ' pixels');
    lines.push('Height: ' + (parsed.height || 'not recorded') + ' pixels');
    lines.push('Orientation: ' + (parsed.orientation || 'not recorded'));
    lines.push('This tool reads only the metadata, not the picture itself.');
    return lines.join('\n');
  }

  function writeU16(bytes, offset, value, littleEndian) {
    if (littleEndian) { bytes[offset] = value & 255; bytes[offset + 1] = (value >> 8) & 255; }
    else { bytes[offset] = (value >> 8) & 255; bytes[offset + 1] = value & 255; }
  }

  function writeU32(bytes, offset, value, littleEndian) {
    if (littleEndian) { bytes[offset] = value & 255; bytes[offset + 1] = (value >> 8) & 255; bytes[offset + 2] = (value >> 16) & 255; bytes[offset + 3] = (value >> 24) & 255; }
    else { bytes[offset] = (value >> 24) & 255; bytes[offset + 1] = (value >> 16) & 255; bytes[offset + 2] = (value >> 8) & 255; bytes[offset + 3] = value & 255; }
  }

  function buildSampleJpegBytes(littleEndian) {
    var le = littleEndian !== false;
    var tiffLength = 116;
    var total = 2 + 2 + 2 + 6 + tiffLength + 2;
    var bytes = new Uint8Array(total);
    bytes[0] = 0xFF; bytes[1] = 0xD8;
    bytes[2] = 0xFF; bytes[3] = 0xE1;
    writeU16(bytes, 4, 124, false);
    bytes[6] = 0x45; bytes[7] = 0x78; bytes[8] = 0x69; bytes[9] = 0x66; bytes[10] = 0; bytes[11] = 0;
    var tiff = 12;
    bytes[tiff] = le ? 0x49 : 0x4D; bytes[tiff + 1] = le ? 0x49 : 0x4D;
    writeU16(bytes, tiff + 2, 42, le);
    writeU32(bytes, tiff + 4, 8, le);
    writeU16(bytes, tiff + 8, 6, le);
    var entries = [
      { tag: 0x010F, type: 2, count: 6, offsetValue: 86 },
      { tag: 0x0110, type: 2, count: 4, offsetValue: 92, inlineText: 'EOS' },
      { tag: 0x0112, type: 3, count: 1, plainValue: 1 },
      { tag: 0x0100, type: 4, count: 1, plainValue: 200 },
      { tag: 0x0101, type: 4, count: 1, plainValue: 100 },
      { tag: 0x0132, type: 2, count: 20, offsetValue: 96 }
    ];
    for (var i = 0; i < entries.length; i++) {
      var entryPos = tiff + 10 + i * 12;
      var entry = entries[i];
      writeU16(bytes, entryPos, entry.tag, le);
      writeU16(bytes, entryPos + 2, entry.type, le);
      writeU32(bytes, entryPos + 4, entry.count, le);
      if (entry.inlineText) { for (var k = 0; k < entry.inlineText.length; k++) { bytes[entryPos + 8 + k] = entry.inlineText.charCodeAt(k); } bytes[entryPos + 8 + entry.inlineText.length] = 0; }
      else if (entry.type === 2) { writeU32(bytes, entryPos + 8, entry.offsetValue, le); }
      else if (entry.type === 3) { writeU16(bytes, entryPos + 8, entry.plainValue, le); writeU16(bytes, entryPos + 10, 0, le); }
      else { writeU32(bytes, entryPos + 8, entry.plainValue, le); }
    }
    writeU32(bytes, tiff + 10 + 72, 0, le);
    var strings = [
      { offset: 86, text: 'Canon' },
      { offset: 92, text: 'EOS' },
      { offset: 96, text: '2026:01:02 03:04:05' }
    ];
    for (var s = 0; s < strings.length; s++) {
      var item = strings[s];
      for (var c = 0; c < item.text.length; c++) { bytes[tiff + item.offset + c] = item.text.charCodeAt(c); }
      bytes[tiff + item.offset + item.text.length] = 0;
    }
    bytes[total - 2] = 0xFF; bytes[total - 1] = 0xD9;
    return bytes;
  }

  function drawSamplePicture(ctx, width, height) {
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 0, Math.floor(width / 2), height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.floor(width * 0.6), Math.floor(height * 0.2), Math.floor(width * 0.3), Math.floor(height * 0.6));
    ctx.fillStyle = '#111111';
    ctx.font = '20px sans-serif';
    ctx.fillText('Sample', 10, Math.floor(height / 2));
  }

  function visualData(width, height, orientation) {
    var biggest = Math.max(width, height, 1);
    return {
      bars: [
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 },
        { label: 'Orientation', value: orientation, percent: Math.min(orientation / 8 * 100, 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseExif: parseExif, formatExifSummary: formatExifSummary, buildSampleJpegBytes: buildSampleJpegBytes, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-metadata-viewer"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#image-metadata-viewer-file');
    var result = root.querySelector('#image-metadata-viewer-result');
    var status = root.querySelector('#image-metadata-viewer-status');
    var visual = root.querySelector('#image-metadata-viewer-visual');
    var preview = root.querySelector('#image-metadata-viewer-preview');
    if (!fileInput || !result) { return; }

    var currentParsed = null;
    var currentName = 'image';
    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!currentParsed || !currentParsed.hasExif) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = currentParsed ? 'This JPEG file has no EXIF data.' : 'Pick a JPEG file to see its size.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(currentParsed.width, currentParsed.height, currentParsed.orientation);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-metadata-viewer-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-metadata-viewer-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function showBytes(bytes, fileName) {
      currentName = fileName || 'image';
      currentParsed = parseExif(bytes);
      lastSummary = formatExifSummary(currentParsed);
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadFile(file) {
      if (!file) { return; }
      if (file.type && file.type !== 'image/jpeg') {
        result.textContent = 'That file is not a JPEG file. Pick a JPEG file to read its details.';
        if (status) { status.textContent = ''; }
        return;
      }
      var reader = new FileReader();
      reader.addEventListener('load', function () {
        var bytes = new Uint8Array(reader.result);
        showBytes(bytes, file.name);
        var dataReader = new FileReader();
        dataReader.addEventListener('load', function () { preview.setAttribute('src', dataReader.result); });
        dataReader.readAsDataURL(file);
      });
      reader.addEventListener('error', function () {
        result.textContent = 'That file could not be read. Pick another JPEG file.';
      });
      reader.readAsArrayBuffer(file);
    }

    function loadSample() {
      var sample = document.createElement('canvas');
      sample.width = 200;
      sample.height = 100;
      var ctx = sample.getContext('2d');
      drawSamplePicture(ctx, 200, 100);
      preview.setAttribute('src', sample.toDataURL('image/jpeg'));
      showBytes(buildSampleJpegBytes(true), 'sample.jpg');
      if (status) { status.textContent = 'Sample JPEG loaded. Camera make Canon, model EOS, date 2026:01:02 03:04:05.'; }
    }

    function clearAll() {
      fileInput.value = '';
      currentParsed = null;
      currentName = 'image';
      lastSummary = '';
      preview.removeAttribute('src');
      result.textContent = 'Pick a JPEG file to read its details.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    root.querySelector('#image-metadata-viewer-example').addEventListener('click', loadSample);

    root.querySelector('#image-metadata-viewer-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-metadata-viewer-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Pick a JPEG file first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'image-details.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#image-metadata-viewer-clear').addEventListener('click', clearAll);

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
