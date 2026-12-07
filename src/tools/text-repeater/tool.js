(function () {
  'use strict';

  var MAX_OUTPUT = 100000;

  function separatorFor(choice) {
    if (choice === 'space') { return ' '; }
    if (choice === 'line') { return '\n'; }
    return '';
  }

  function repeatText(text, count, separatorChoice) {
    if (text === '' || text === null || typeof text === 'undefined') {
      return { error: 'Type or paste some text first.', result: '', count: 0 };
    }
    var n = Number(count);
    if (count === '' || count === null || isNaN(n) || n < 1 || n > 100 || Math.floor(n) !== n) {
      return { error: 'Repeat count must be a whole number from 1 to 100.', result: '', count: 0 };
    }
    var sep = separatorFor(separatorChoice);
    var total = text.length * n + sep.length * (n - 1);
    if (total > MAX_OUTPUT) {
      return { error: 'That would make a very long result. Use fewer repeats or shorter text.', result: '', count: 0 };
    }
    var parts = [];
    for (var i = 0; i < n; i++) { parts.push(text); }
    return { error: '', result: parts.join(sep), count: n };
  }

  function visualData(text, result, count) {
    var bars = [
      { label: 'Input length', value: text.length },
      { label: 'Output length', value: result.length },
      { label: 'Repeats', value: count }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text === '' || result === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { repeatText: repeatText, visualData: visualData, MAX_OUTPUT: MAX_OUTPUT };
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
      track.className = 'tr-visual-track';
      var fill = document.createElement('div');
      fill.className = 'tr-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-repeater"]');
    if (!root) { return; }
    var text = root.querySelector('#tr-text');
    var countInput = root.querySelector('#tr-count');
    var separator = root.querySelector('#tr-separator');
    var output = root.querySelector('#tr-output');
    var status = root.querySelector('#tr-status');
    var visual = root.querySelector('#tr-visual');
    if (!text || !output) { return; }

    function run() {
      var done = repeatText(text.value, countInput.value, separator.value);
      if (done.error) {
        status.textContent = done.error;
        output.value = '';
        if (visual) { renderVisual(visual, visualData('', '', 0)); }
        return;
      }
      output.value = done.result;
      status.textContent = 'Repeated ' + done.count + ' times.';
      if (visual) { renderVisual(visual, visualData(text.value, done.result, done.count)); }
    }

    function clearAll() {
      text.value = '';
      countInput.value = '3';
      separator.value = 'none';
      output.value = '';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', '', 0)); }
      text.focus();
    }

    root.querySelector('#tr-run').addEventListener('click', run);
    root.querySelector('#tr-clear').addEventListener('click', clearAll);

    countInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });
    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tr-example').addEventListener('click', function () {
      text.value = 'Hello';
      countInput.value = '3';
      separator.value = 'space';
      run();
    });

    root.querySelector('#tr-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Repeat some text first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#tr-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Repeat some text first.'; return; }
      downloadFile(output.value, 'text-repeater-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
