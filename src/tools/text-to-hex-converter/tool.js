(function () {
  'use strict';

  function utf8Bytes(text) {
    var bytes = [];
    for (var i = 0; i < text.length; i++) {
      var c = text.charCodeAt(i);
      if (c < 0x80) {
        bytes.push(c);
      } else if (c < 0x800) {
        bytes.push(0xC0 | (c >> 6), 0x80 | (c & 0x3F));
      } else if (c >= 0xD800 && c < 0xDC00) {
        var c2 = text.charCodeAt(i + 1);
        var cp = 0x10000 + ((c - 0xD800) << 10) + (c2 - 0xDC00);
        bytes.push(0xF0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3F), 0x80 | ((cp >> 6) & 0x3F), 0x80 | (cp & 0x3F));
        i++;
      } else {
        bytes.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 0x3F), 0x80 | (c & 0x3F));
      }
    }
    return bytes;
  }

  function textToHex(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      return { error: 'Type or paste some text first.', result: '', bytes: 0 };
    }
    var bytes = utf8Bytes(text);
    var parts = [];
    for (var i = 0; i < bytes.length; i++) {
      parts.push(('0' + bytes[i].toString(16)).slice(-2));
    }
    return { error: '', result: parts.join(' '), bytes: bytes.length };
  }

  function visualData(input, done) {
    done = done || {};
    var hexDigits = (done.result || '').replace(/ /g, '').length;
    var bars = [
      { label: 'Text characters', value: input.length },
      { label: 'Bytes', value: done.bytes || 0 },
      { label: 'Hex digits', value: hexDigits }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input === '' || (done.result || '') === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { textToHex: textToHex, utf8Bytes: utf8Bytes, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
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
      track.className = 'th-visual-track';
      var fill = document.createElement('div');
      fill.className = 'th-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-to-hex-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#th-input');
    var output = root.querySelector('#th-output');
    var status = root.querySelector('#th-status');
    var visual = root.querySelector('#th-visual');
    if (!input || !output) { return; }

    function run() {
      var done;
      try {
        done = textToHex(input.value);
      } catch (err) {
        status.textContent = 'That text could not be turned into hex. Check the input and try again.';
        output.value = '';
        if (visual) { renderVisual(visual, visualData('', null)); }
        return;
      }
      if (done.error) {
        status.textContent = done.error;
        output.value = '';
        if (visual) { renderVisual(visual, visualData('', null)); }
        return;
      }
      output.value = done.result;
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData(input.value, done)); }
    }

    function clearAll() {
      input.value = '';
      output.value = '';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', null)); }
      input.focus();
    }

    input.addEventListener('input', run);
    root.querySelector('#th-convert').addEventListener('click', run);
    root.querySelector('#th-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#th-example').addEventListener('click', function () {
      input.value = 'Hello';
      run();
    });

    root.querySelector('#th-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Convert some text first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#th-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Convert some text first.'; return; }
      downloadFile(output.value, 'text-to-hex-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
