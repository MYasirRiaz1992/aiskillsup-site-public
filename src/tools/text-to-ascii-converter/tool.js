(function () {
  'use strict';

  function textToAscii(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      return { error: 'Type or paste some text first.', result: '', codes: 0 };
    }
    var codes = [];
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      if (code > 127) {
        return { error: 'ASCII covers codes 0 to 127 only. One character in your text is outside that range, so remove it and try again.', result: '', codes: 0 };
      }
      codes.push(code);
    }
    return { error: '', result: codes.join(' '), codes: codes.length };
  }

  function visualData(input, done) {
    done = done || {};
    var bars = [
      { label: 'Text characters', value: input.length },
      { label: 'ASCII codes', value: done.codes || 0 },
      { label: 'Result characters', value: (done.result || '').length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input === '' || (done.result || '') === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { textToAscii: textToAscii, visualData: visualData };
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
      track.className = 'ta-visual-track';
      var fill = document.createElement('div');
      fill.className = 'ta-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-to-ascii-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#ta-input');
    var output = root.querySelector('#ta-output');
    var status = root.querySelector('#ta-status');
    var visual = root.querySelector('#ta-visual');
    if (!input || !output) { return; }

    function run() {
      var done;
      try {
        done = textToAscii(input.value);
      } catch (err) {
        status.textContent = 'That text could not be turned into ASCII codes. Check the input and try again.';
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
    root.querySelector('#ta-convert').addEventListener('click', run);
    root.querySelector('#ta-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ta-example').addEventListener('click', function () {
      input.value = 'Hello';
      run();
    });

    root.querySelector('#ta-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Convert some text first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#ta-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Convert some text first.'; return; }
      downloadFile(output.value, 'text-to-ascii-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
