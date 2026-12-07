(function () {
  'use strict';

  function isExifApp1(bytes, dataStart) {
    return bytes[dataStart] === 0x45 && bytes[dataStart + 1] === 0x78 && bytes[dataStart + 2] === 0x69 && bytes[dataStart + 3] === 0x66 && bytes[dataStart + 4] === 0 && bytes[dataStart + 5] === 0;
  }

  function hasExifApp1(bytes) {
    if (!bytes || bytes.length < 4) { return false; }
    if (bytes[0] !== 0xFF || bytes[1] !== 0xD8) { return false; }
    var pos = 2;
    while (pos + 3 < bytes.length) {
      if (bytes[pos] !== 0xFF) { pos++; continue; }
      var marker = bytes[pos + 1];
      if (marker === 0xDA || marker === 0xD9) { break; }
      if (marker === 0xD8 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) { pos += 2; continue; }
      var length = (bytes[pos + 2] << 8) | bytes[pos + 3];
      if (length < 2 || pos + 2 + length > bytes.length + 2) { break; }
      if (marker === 0xE1 && length >= 8 && isExifApp1(bytes, pos + 4)) { return true; }
      pos += 2 + length;
    }
    return false;
  }

  function stripExif(bytes) {
    var input = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (input.length < 4 || input[0] !== 0xFF || input[1] !== 0xD8) { return new Uint8Array(input); }
    var parts = [];
    var total = 0;
    function pushPart(start, end) {
      var part = input.slice(start, end);
      parts.push(part);
      total += part.length;
    }
    pushPart(0, 2);
    var pos = 2;
    var removed = false;
    while (pos + 1 < input.length) {
      if (input[pos] !== 0xFF) { pushPart(pos, input.length); break; }
      var marker = input[pos + 1];
      if (marker === 0xDA || marker === 0xD9) { pushPart(pos, input.length); break; }
      if (marker === 0xD8 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) { pushPart(pos, pos + 2); pos += 2; continue; }
      if (pos + 3 >= input.length) { pushPart(pos, input.length); break; }
      var length = (input[pos + 2] << 8) | input[pos + 3];
      if (length < 2 || pos + 2 + length > input.length) { pushPart(pos, input.length); break; }
      var end = pos + 2 + length;
      if (marker === 0xE1 && length >= 8 && isExifApp1(input, pos + 4)) { removed = true; }
      else { pushPart(pos, end); }
      pos = end;
    }
    if (!removed) { return new Uint8Array(input); }
    var output = new Uint8Array(total);
    var at = 0;
    for (var i = 0; i < parts.length; i++) {
      output.set(parts[i], at);
      at += parts[i].length;
    }
    return output;
  }

  function outputFileName(inputName) {
    var base = (inputName || 'image').replace(/\.[^.]*$/, '');
    if (!base) { base = 'image'; }
    return base + '-no-exif.jpg';
  }

  function formatSize(bytes) {
    var size = Number(bytes) || 0;
    if (size < 1024) { return size + ' B'; }
    if (size < 1048576) { return (size / 1024).toFixed(1) + ' KB'; }
    return (size / 1048576).toFixed(1) + ' MB';
  }

  function resultSummary(inputName, beforeBytes, afterBytes, hadExif) {
    var removed = beforeBytes - afterBytes;
    if (!hadExif) { return 'No EXIF data was found in ' + (inputName || 'image') + ', so the file is unchanged. Size: ' + formatSize(beforeBytes) + '.'; }
    return 'Removed the EXIF data from ' + (inputName || 'image') + '. The picture itself is unchanged and only the metadata is removed. Removed ' + formatSize(removed) + '. New size: ' + formatSize(afterBytes) + '. Output file: ' + outputFileName(inputName) + '.'; 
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

  function visualData(beforeBytes, afterBytes) {
    var biggest = Math.max(beforeBytes, afterBytes, 1);
    return {
      bars: [
        { label: 'Size before in bytes', value: beforeBytes, percent: beforeBytes / biggest * 100 },
        { label: 'Size after in bytes', value: afterBytes, percent: afterBytes / biggest * 100 },
        { label: 'Bytes removed', value: beforeBytes - afterBytes, percent: (beforeBytes - afterBytes) / biggest * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hasExifApp1: hasExifApp1, stripExif: stripExif, outputFileName: outputFileName, formatSize: formatSize, resultSummary: resultSummary, buildSampleJpegBytes: buildSampleJpegBytes, drawSamplePicture: drawSamplePicture, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="exif-data-remover"]');
    if (!root) { return; }
    var fileInput = root.querySelector('#exif-data-remover-file');
    var result = root.querySelector('#exif-data-remover-result');
    var status = root.querySelector('#exif-data-remover-status');
    var visual = root.querySelector('#exif-data-remover-visual');
    var preview = root.querySelector('#exif-data-remover-preview');
    if (!fileInput || !result) { return; }

    var lastBlob = null;
    var lastSummary = '';
    var currentName = 'image';
    var beforeBytes = 0;
    var afterBytes = 0;

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!lastBlob && !beforeBytes) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a JPEG file to see the sizes.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(beforeBytes, afterBytes);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'exif-data-remover-visual-track';
        var fill = document.createElement('div');
        fill.className = 'exif-data-remover-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function processBytes(bytes, fileName) {
      currentName = fileName || 'image';
      beforeBytes = bytes.length;
      var hadExif = hasExifApp1(bytes);
      var cleaned = stripExif(bytes);
      afterBytes = cleaned.length;
      lastBlob = new Blob([cleaned], { type: 'image/jpeg' });
      lastSummary = resultSummary(currentName, beforeBytes, afterBytes, hadExif);
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadFile(file) {
      if (!file) { return; }
      if (file.type && file.type !== 'image/jpeg') {
        result.textContent = 'That file is not a JPEG file. Pick a JPEG file to clean it.';
        if (status) { status.textContent = ''; }
        return;
      }
      var reader = new FileReader();
      reader.addEventListener('load', function () {
        var bytes = new Uint8Array(reader.result);
        processBytes(bytes, file.name);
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
      processBytes(buildSampleJpegBytes(true), 'sample.jpg');
      if (status) { status.textContent = 'Sample JPEG loaded. Its EXIF data was removed.'; }
    }

    function clearAll() {
      fileInput.value = '';
      lastBlob = null;
      lastSummary = '';
      currentName = 'image';
      beforeBytes = 0;
      afterBytes = 0;
      preview.removeAttribute('src');
      result.textContent = 'Pick a JPEG file to remove its EXIF data.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    fileInput.addEventListener('change', function () {
      loadFile(fileInput.files && fileInput.files[0]);
    });

    root.querySelector('#exif-data-remover-example').addEventListener('click', loadSample);

    root.querySelector('#exif-data-remover-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#exif-data-remover-download').addEventListener('click', function () {
      if (!lastBlob) {
        if (status) { status.textContent = 'Pick a JPEG file first, then download the result.'; }
        return;
      }
      var url = URL.createObjectURL(lastBlob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', outputFileName(currentName));
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#exif-data-remover-clear').addEventListener('click', clearAll);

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
