(function () {
  'use strict';

  function binaryToText(input) {
    if (input === '' || input === null || typeof input === 'undefined') {
      return { error: 'Paste or type some binary first.', result: '', bytes: 0 };
    }
    var bits = input.replace(/\s+/g, '');
    if (bits === '') {
      return { error: 'Paste or type some binary first.', result: '', bytes: 0 };
    }
    if (/[^01]/.test(bits)) {
      return { error: 'Binary uses only 0 and 1. Remove any other characters and try again.', result: '', bytes: 0 };
    }
    if (bits.length % 8 !== 0) {
      return { error: 'Binary comes in groups of 8 bits. The length must be a multiple of 8, but yours is ' + bits.length + ' bits.', result: '', bytes: 0 };
    }
    var bytes = new Uint8Array(bits.length / 8);
    for (var i = 0; i < bits.length; i += 8) {
      bytes[i / 8] = parseInt(bits.slice(i, i + 8), 2);
    }
    var text;
    try {
      text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch (err) {
      return { error: 'That binary does not form valid text. Check the groups and try again.', result: '', bytes: 0 };
    }
    return { error: '', result: text, bytes: bytes.length };
  }

  function visualData(input, result, bytes) {
    var bars = [
      { label: 'Binary length', value: input.replace(/\s+/g, '').length },
      { label: 'Bytes', value: bytes },
      { label: 'Characters', value: result.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input === '' || result === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { binaryToText: binaryToText, visualData: visualData };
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
      track.className = 'bt-visual-track';
      var fill = document.createElement('div');
      fill.className = 'bt-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="binary-to-text-converter"]');
    if (!root) { return; }
    var text = root.querySelector('#bt-text');
    var output = root.querySelector('#bt-output');
    var status = root.querySelector('#bt-status');
    var visual = root.querySelector('#bt-visual');
    if (!text || !output) { return; }

    function run() {
      var done;
      try {
        done = binaryToText(text.value);
      } catch (err) {
        status.textContent = 'That binary does not form valid text. Check the groups and try again.';
        output.value = '';
        if (visual) { renderVisual(visual, visualData('', '', 0)); }
        return;
      }
      if (done.error) {
        status.textContent = done.error;
        output.value = '';
        if (visual) { renderVisual(visual, visualData('', '', 0)); }
        return;
      }
      output.value = done.result;
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData(text.value, done.result, done.bytes)); }
    }

    function clearAll() {
      text.value = '';
      output.value = '';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', '', 0)); }
      text.focus();
    }

    root.querySelector('#bt-run').addEventListener('click', run);
    root.querySelector('#bt-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bt-example').addEventListener('click', function () {
      text.value = '01001000 01101001';
      run();
    });

    root.querySelector('#bt-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Convert some binary first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#bt-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Convert some binary first.'; return; }
      downloadFile(output.value, 'binary-to-text-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
