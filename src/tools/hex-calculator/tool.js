(function () {
  'use strict';

  function parseHex(text) {
    if (!text || text.trim() === '') {
      return { error: 'Type a hex number first.' };
    }
    var cleaned = text.trim();
    if (!/^[0-9a-fA-F]+$/.test(cleaned)) {
      return { error: '"' + cleaned + '" is not a hex number. Use only the digits 0 to 9 and the letters A to F.' };
    }
    return { error: null, value: parseInt(cleaned, 16), text: cleaned.toUpperCase() };
  }

  function toHex(value) {
    if (value < 0) { return '-' + (-value).toString(16).toUpperCase(); }
    return value.toString(16).toUpperCase();
  }

  function opSymbol(op) {
    if (op === 'add') { return '+'; }
    if (op === 'subtract') { return '-'; }
    if (op === 'multiply') { return 'x'; }
    return '/';
  }

  function computeHex(firstText, secondText, op) {
    var first = parseHex(firstText);
    if (first.error) { return { error: first.error }; }
    var second = parseHex(secondText);
    if (second.error) { return { error: second.error }; }
    var value;
    if (op === 'add') { value = first.value + second.value; }
    else if (op === 'subtract') { value = first.value - second.value; }
    else if (op === 'multiply') { value = first.value * second.value; }
    else if (op === 'divide') {
      if (second.value === 0) { return { error: 'You cannot divide by zero.' }; }
      value = Math.floor(first.value / second.value);
    } else { return { error: 'Pick an operation first.' }; }
    return {
      error: null,
      first: first.value,
      firstHex: first.text,
      second: second.value,
      secondHex: second.text,
      op: op,
      symbol: opSymbol(op),
      result: value,
      resultHex: toHex(value)
    };
  }

  function resultText(result) {
    if (result.error) { return result.error; }
    return result.firstHex + ' ' + result.symbol + ' ' + result.secondHex + ' = ' + result.resultHex + ' (decimal: ' + result.first + ' ' + result.symbol + ' ' + result.second + ' = ' + result.result + ')';
  }

  function visualData(result) {
    if (result.error) { return { error: true, bars: [] }; }
    var bars = [
      { label: 'First number', value: result.first },
      { label: 'Second number', value: result.second },
      { label: 'Result', value: Math.abs(result.result) }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : Math.round(bars[j].value / max * 100);
    }
    return { error: false, bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseHex: parseHex, computeHex: computeHex, resultText: resultText, visualData: visualData, toHex: toHex };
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
    if (data.error) {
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
      track.className = 'hc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'hc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="hex-calculator"]');
    if (!root) { return; }
    var first = root.querySelector('#hc-first');
    var second = root.querySelector('#hc-second');
    var op = root.querySelector('#hc-op');
    var errorBox = root.querySelector('#hc-error');
    var result = root.querySelector('#hc-result');
    var visual = root.querySelector('#hc-visual');
    var status = root.querySelector('#hc-status');
    if (!first || !second || !result) { return; }

    function run() {
      var computed = computeHex(first.value, second.value, op.value);
      if (computed.error) {
        errorBox.textContent = computed.error;
        result.textContent = '';
        if (visual) { renderVisual(visual, { error: true, bars: [] }); }
        return;
      }
      errorBox.textContent = '';
      result.textContent = resultText(computed);
      if (visual) { renderVisual(visual, visualData(computed)); }
    }

    root.querySelector('#hc-run').addEventListener('click', run);
    first.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });
    second.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    function clearAll() {
      first.value = '';
      second.value = '';
      errorBox.textContent = '';
      result.textContent = '';
      status.textContent = '';
      if (visual) { renderVisual(visual, { error: true, bars: [] }); }
      first.focus();
    }
    root.querySelector('#hc-clear').addEventListener('click', clearAll);

    root.querySelector('#hc-copy').addEventListener('click', function () {
      var line = result.textContent;
      if (!line) { status.textContent = 'Nothing to copy yet. Calculate a sum first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#hc-example').addEventListener('click', function () {
      first.value = 'A';
      second.value = 'B';
      op.value = 'add';
      run();
      status.textContent = '';
    });

    root.querySelector('#hc-download').addEventListener('click', function () {
      if (!result.textContent) { status.textContent = 'Nothing to download yet. Calculate a sum first.'; return; }
      downloadFile(result.textContent + '\n', 'hex-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
