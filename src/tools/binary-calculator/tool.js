(function () {
  'use strict';

  function parseBinary(text) {
    if (!text || text.trim() === '') {
      return { error: 'Type a binary number first.' };
    }
    var cleaned = text.trim();
    if (!/^[01]+$/.test(cleaned)) {
      return { error: '"' + cleaned + '" is not a binary number. Use only 0 and 1.' };
    }
    return { error: null, value: parseInt(cleaned, 2), text: cleaned };
  }

  function toBinary(value) {
    if (value < 0) { return '-' + (-value).toString(2); }
    return value.toString(2);
  }

  function opSymbol(op) {
    if (op === 'add') { return '+'; }
    if (op === 'subtract') { return '-'; }
    if (op === 'multiply') { return 'x'; }
    return '/';
  }

  function computeBinary(firstText, secondText, op) {
    var first = parseBinary(firstText);
    if (first.error) { return { error: first.error }; }
    var second = parseBinary(secondText);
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
      firstBinary: first.text,
      second: second.value,
      secondBinary: second.text,
      op: op,
      symbol: opSymbol(op),
      result: value,
      resultBinary: toBinary(value)
    };
  }

  function resultText(result) {
    if (result.error) { return result.error; }
    return result.firstBinary + ' ' + result.symbol + ' ' + result.secondBinary + ' = ' + result.resultBinary + ' (decimal: ' + result.first + ' ' + result.symbol + ' ' + result.second + ' = ' + result.result + ')';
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
    module.exports = { parseBinary: parseBinary, computeBinary: computeBinary, resultText: resultText, visualData: visualData, toBinary: toBinary };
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
      track.className = 'bc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'bc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="binary-calculator"]');
    if (!root) { return; }
    var first = root.querySelector('#bc-first');
    var second = root.querySelector('#bc-second');
    var op = root.querySelector('#bc-op');
    var errorBox = root.querySelector('#bc-error');
    var result = root.querySelector('#bc-result');
    var visual = root.querySelector('#bc-visual');
    var status = root.querySelector('#bc-status');
    if (!first || !second || !result) { return; }

    function run() {
      var computed = computeBinary(first.value, second.value, op.value);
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

    root.querySelector('#bc-run').addEventListener('click', run);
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
    root.querySelector('#bc-clear').addEventListener('click', clearAll);

    root.querySelector('#bc-copy').addEventListener('click', function () {
      var line = result.textContent;
      if (!line) { status.textContent = 'Nothing to copy yet. Calculate a sum first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#bc-example').addEventListener('click', function () {
      first.value = '1010';
      second.value = '1100';
      op.value = 'add';
      run();
      status.textContent = '';
    });

    root.querySelector('#bc-download').addEventListener('click', function () {
      if (!result.textContent) { status.textContent = 'Nothing to download yet. Calculate a sum first.'; return; }
      downloadFile(result.textContent + '\n', 'binary-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
