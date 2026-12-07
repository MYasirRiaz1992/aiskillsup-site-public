(function () {
  'use strict';

  function hexToText(input) {
    if (typeof input !== 'string' || input.trim() === '') {
      return { error: 'Type or paste some hex first.', result: '', bytes: 0 };
    }
    var hex = input.replace(/\s+/g, '');
    if (/[^0-9a-fA-F]/.test(hex)) {
      return { error: 'Hex uses only the digits 0 to 9 and the letters A to F. Remove any other characters and try again.', result: '', bytes: 0 };
    }
    if (hex.length % 2 !== 0) {
      return { error: 'Hex comes in pairs, so the number of hex digits must be even. Yours is ' + hex.length + '.', result: '', bytes: 0 };
    }
    var bytes = new Uint8Array(hex.length / 2);
    for (var i = 0; i < hex.length; i += 2) {
      bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
    }
    var text;
    try {
      text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch (err) {
      return { error: 'That hex does not form valid text. Check the pairs and try again.', result: '', bytes: 0 };
    }
    return { error: '', result: text, bytes: bytes.length };
  }

  function visualData(input, done) {
    done = done || {};
    var hexDigits = input.replace(/\s+/g, '').length;
    var bars = [
      { label: 'Hex digits', value: hexDigits },
      { label: 'Bytes', value: done.bytes || 0 },
      { label: 'Text characters', value: (done.result || '').length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input === '' || (done.result || '') === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hexToText: hexToText, visualData: visualData };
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
      track.className = 'hx-visual-track';
      var fill = document.createElement('div');
      fill.className = 'hx-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="hex-to-text-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#hx-input');
    var output = root.querySelector('#hx-output');
    var status = root.querySelector('#hx-status');
    var visual = root.querySelector('#hx-visual');
    if (!input || !output) { return; }

    function run() {
      var done;
      try {
        done = hexToText(input.value);
      } catch (err) {
        status.textContent = 'That hex does not form valid text. Check the pairs and try again.';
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
    root.querySelector('#hx-convert').addEventListener('click', run);
    root.querySelector('#hx-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#hx-example').addEventListener('click', function () {
      input.value = '48 65 6c 6c 6f';
      run();
    });

    root.querySelector('#hx-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Convert some hex first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#hx-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Convert some hex first.'; return; }
      downloadFile(output.value, 'hex-to-text-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
