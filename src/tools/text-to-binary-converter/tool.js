(function () {
  'use strict';

  function byteToBinary(byte) {
    var bits = byte.toString(2);
    while (bits.length < 8) { bits = '0' + bits; }
    return bits;
  }

  function textToBinary(text) {
    if (text === '' || text === null || typeof text === 'undefined') {
      return { error: 'Type or paste some text first.', result: '', bytes: 0 };
    }
    var bytes = new TextEncoder().encode(text);
    var parts = [];
    for (var i = 0; i < bytes.length; i++) { parts.push(byteToBinary(bytes[i])); }
    return { error: '', result: parts.join(' '), bytes: bytes.length };
  }

  function visualData(text, result, bytes) {
    var bars = [
      { label: 'Characters', value: text.length },
      { label: 'Bytes', value: bytes },
      { label: 'Binary length', value: result.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text === '' || result === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { textToBinary: textToBinary, byteToBinary: byteToBinary, visualData: visualData };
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
      track.className = 'tb-visual-track';
      var fill = document.createElement('div');
      fill.className = 'tb-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-to-binary-converter"]');
    if (!root) { return; }
    var text = root.querySelector('#tb-text');
    var output = root.querySelector('#tb-output');
    var status = root.querySelector('#tb-status');
    var visual = root.querySelector('#tb-visual');
    if (!text || !output) { return; }

    function run() {
      var done = textToBinary(text.value);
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

    root.querySelector('#tb-run').addEventListener('click', run);
    root.querySelector('#tb-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tb-example').addEventListener('click', function () {
      text.value = 'Hi';
      run();
    });

    root.querySelector('#tb-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Convert some text first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#tb-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Convert some text first.'; return; }
      downloadFile(output.value, 'text-to-binary-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
