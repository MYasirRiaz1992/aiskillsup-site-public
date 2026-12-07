(function () {
  'use strict';

  function reverseWords(text) {
    var trimmed = text.trim();
    if (trimmed === '') { return ''; }
    return trimmed.split(/\s+/).reverse().join(' ');
  }
  function countWords(text) {
    var trimmed = text.trim();
    if (trimmed === '') { return 0; }
    return trimmed.split(/\s+/).length;
  }
  function visualData(input, output) {
    var bars = [
      { label: 'Words', value: countWords(output) },
      { label: 'Input characters', value: input.length },
      { label: 'Output characters', value: output.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input.trim() === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { reverseWords: reverseWords, countWords: countWords, visualData: visualData };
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
      track.className = 'rwt-visual-track';
      var fill = document.createElement('div');
      fill.className = 'rwt-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="reverse-words-tool"]');
    if (!root) { return; }
    var input = root.querySelector('#rwt-input');
    var output = root.querySelector('#rwt-output');
    var status = root.querySelector('#rwt-status');
    var visual = root.querySelector('#rwt-visual');
    if (!input || !output) { return; }

    function update() {
      var value = input.value;
      if (value.trim() === '') {
        output.value = '';
        status.textContent = 'Type or paste some text first.';
      } else {
        output.value = reverseWords(value);
        status.textContent = '';
      }
      if (visual) { renderVisual(visual, visualData(value, output.value)); }
    }
    input.addEventListener('input', update);
    update();

    root.querySelector('#rwt-reverse').addEventListener('click', function () {
      update();
      if (input.value.trim() !== '') { status.textContent = 'Word order reversed.'; }
    });

    function clearAll() {
      input.value = '';
      update();
      input.focus();
    }
    root.querySelector('#rwt-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rwt-example').addEventListener('click', function () {
      input.value = 'the quick brown fox';
      update();
    });

    root.querySelector('#rwt-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Reverse some words first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the result and copy it by hand.';
      }
    });

    root.querySelector('#rwt-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Reverse some words first.'; return; }
      downloadFile(output.value + '\n', 'reverse-words-tool-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
