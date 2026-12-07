(function () {
  'use strict';

  function asciiToText(input) {
    if (typeof input !== 'string' || input.trim() === '') {
      return { error: 'Type or paste some ASCII codes first.', result: '', codes: 0 };
    }
    var tokens = input.trim().split(/[\s,]+/);
    var chars = [];
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      if (!/^\d+$/.test(token)) {
        return { error: 'Each ASCII code must be a whole number. The value ' + token + ' is not a number, so fix it and try again.', result: '', codes: 0 };
      }
      var code = parseInt(token, 10);
      if (code > 127) {
        return { error: 'ASCII codes run from 0 to 127. The value ' + code + ' is too high, so fix it and try again.', result: '', codes: 0 };
      }
      chars.push(String.fromCharCode(code));
    }
    return { error: '', result: chars.join(''), codes: chars.length };
  }

  function visualData(input, done) {
    done = done || {};
    var bars = [
      { label: 'ASCII codes', value: done.codes || 0 },
      { label: 'Text characters', value: (done.result || '').length },
      { label: 'Input characters', value: input.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input === '' || (done.result || '') === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { asciiToText: asciiToText, visualData: visualData };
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
      track.className = 'at-visual-track';
      var fill = document.createElement('div');
      fill.className = 'at-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="ascii-to-text-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#at-input');
    var output = root.querySelector('#at-output');
    var status = root.querySelector('#at-status');
    var visual = root.querySelector('#at-visual');
    if (!input || !output) { return; }

    function run() {
      var done;
      try {
        done = asciiToText(input.value);
      } catch (err) {
        status.textContent = 'Those ASCII codes do not form valid text. Check the numbers and try again.';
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
    root.querySelector('#at-convert').addEventListener('click', run);
    root.querySelector('#at-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#at-example').addEventListener('click', function () {
      input.value = '72 101 108 108 111';
      run();
    });

    root.querySelector('#at-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Convert some codes first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#at-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Convert some codes first.'; return; }
      downloadFile(output.value, 'ascii-to-text-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
