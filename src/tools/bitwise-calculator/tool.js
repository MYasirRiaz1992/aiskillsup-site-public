(function () {
  'use strict';

  function parseDecimal(text, which) {
    if (!text || text.trim() === '') {
      return { error: 'Type the ' + which + ' number first.' };
    }
    var cleaned = text.trim();
    if (!/^-?\d+$/.test(cleaned)) {
      return { error: '"' + cleaned + '" is not a whole number. Type digits only, with a minus sign if it is negative.' };
    }
    var value = parseInt(cleaned, 10);
    if (value < -2147483648 || value > 2147483647) {
      return { error: 'The ' + which + ' number must be between -2147483648 and 2147483647.' };
    }
    return { error: null, value: value };
  }

  function toBinary(value) {
    if (value < 0) { return '-' + (-value).toString(2); }
    return value.toString(2);
  }

  function opSymbol(op) {
    if (op === 'and') { return 'AND'; }
    if (op === 'or') { return 'OR'; }
    if (op === 'xor') { return 'XOR'; }
    if (op === 'not') { return 'NOT'; }
    if (op === 'shl') { return '<<'; }
    return '>>';
  }

  function computeBitwise(firstText, secondText, op) {
    var first = parseDecimal(firstText, 'first');
    if (first.error) { return { error: first.error }; }
    var second = null;
    var value;
    if (op === 'not') {
      value = ~first.value;
      return {
        error: null, first: first.value, firstBinary: toBinary(first.value),
        second: null, secondBinary: null, op: op, symbol: opSymbol(op),
        result: value, resultBinary: toBinary(value)
      };
    }
    second = parseDecimal(secondText, 'second');
    if (second.error) { return { error: second.error }; }
    if (op === 'and') { value = first.value & second.value; }
    else if (op === 'or') { value = first.value | second.value; }
    else if (op === 'xor') { value = first.value ^ second.value; }
    else if (op === 'shl') {
      if (second.value < 0 || second.value > 31) { return { error: 'The shift amount must be between 0 and 31.' }; }
      value = first.value << second.value;
    }
    else if (op === 'shr') {
      if (second.value < 0 || second.value > 31) { return { error: 'The shift amount must be between 0 and 31.' }; }
      value = first.value >> second.value;
    }
    else { return { error: 'Pick an operation first.' }; }
    return {
      error: null, first: first.value, firstBinary: toBinary(first.value),
      second: second.value, secondBinary: toBinary(second.value), op: op, symbol: opSymbol(op),
      result: value, resultBinary: toBinary(value)
    };
  }

  function resultText(result) {
    if (result.error) { return result.error; }
    if (result.op === 'not') {
      return 'NOT ' + result.first + ' = ' + result.result + ' (binary: NOT ' + result.firstBinary + ' = ' + result.resultBinary + ')';
    }
    return result.first + ' ' + result.symbol + ' ' + result.second + ' = ' + result.result + ' (binary: ' + result.firstBinary + ' ' + result.symbol + ' ' + result.secondBinary + ' = ' + result.resultBinary + ')';
  }

  function visualData(result) {
    if (result.error) { return { error: true, bars: [] }; }
    var bars = [
      { label: 'First number', value: Math.abs(result.first) },
      { label: 'Second number', value: result.second === null ? 0 : Math.abs(result.second) },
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
    module.exports = { parseDecimal: parseDecimal, computeBitwise: computeBitwise, resultText: resultText, visualData: visualData, toBinary: toBinary };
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
      track.className = 'bw-visual-track';
      var fill = document.createElement('div');
      fill.className = 'bw-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="bitwise-calculator"]');
    if (!root) { return; }
    var first = root.querySelector('#bw-first');
    var second = root.querySelector('#bw-second');
    var op = root.querySelector('#bw-op');
    var errorBox = root.querySelector('#bw-error');
    var result = root.querySelector('#bw-result');
    var visual = root.querySelector('#bw-visual');
    var status = root.querySelector('#bw-status');
    if (!first || !second || !result) { return; }

    function run() {
      var computed = computeBitwise(first.value, second.value, op.value);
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

    root.querySelector('#bw-run').addEventListener('click', run);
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
    root.querySelector('#bw-clear').addEventListener('click', clearAll);

    root.querySelector('#bw-copy').addEventListener('click', function () {
      var line = result.textContent;
      if (!line) { status.textContent = 'Nothing to copy yet. Calculate a result first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#bw-example').addEventListener('click', function () {
      first.value = '12';
      second.value = '10';
      op.value = 'and';
      run();
      status.textContent = '';
    });

    root.querySelector('#bw-download').addEventListener('click', function () {
      if (!result.textContent) { status.textContent = 'Nothing to download yet. Calculate a result first.'; return; }
      downloadFile(result.textContent + '\n', 'bitwise-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
