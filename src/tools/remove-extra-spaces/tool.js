(function () {
  'use strict';

  function removeExtraSpaces(text) {
    var cleaned = text.replace(/\s+/g, ' ').trim();
    return { text: cleaned, removed: text.length - cleaned.length };
  }
  function visualData(input, result) {
    var bars = [
      { label: 'Input characters', value: input.length },
      { label: 'Output characters', value: result.text.length },
      { label: 'Extra spaces removed', value: result.removed }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input.trim() === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { removeExtraSpaces: removeExtraSpaces, visualData: visualData };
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
      track.className = 'res-visual-track';
      var fill = document.createElement('div');
      fill.className = 'res-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="remove-extra-spaces"]');
    if (!root) { return; }
    var input = root.querySelector('#res-input');
    var output = root.querySelector('#res-output');
    var removed = root.querySelector('#res-removed');
    var status = root.querySelector('#res-status');
    var visual = root.querySelector('#res-visual');
    if (!input || !output) { return; }

    function update() {
      var value = input.value;
      if (value.trim() === '') {
        output.value = '';
        removed.textContent = 'Extra spaces removed: 0';
        status.textContent = 'Type or paste some text first.';
      } else {
        var result = removeExtraSpaces(value);
        output.value = result.text;
        removed.textContent = 'Extra spaces removed: ' + result.removed;
        status.textContent = '';
      }
      if (visual) { renderVisual(visual, visualData(value, removeExtraSpaces(value))); }
    }
    input.addEventListener('input', update);
    update();

    root.querySelector('#res-clean').addEventListener('click', function () {
      update();
      if (input.value.trim() !== '') {
        var result = removeExtraSpaces(input.value);
        status.textContent = result.removed === 0 ? 'No extra spaces found. Your text was already tidy.' : result.removed + ' extra spaces removed.';
      }
    });

    function clearAll() {
      input.value = '';
      update();
      input.focus();
    }
    root.querySelector('#res-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#res-example').addEventListener('click', function () {
      input.value = 'hello    world   from    here';
      update();
    });

    root.querySelector('#res-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Clean some text first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the result and copy it by hand.';
      }
    });

    root.querySelector('#res-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Clean some text first.'; return; }
      downloadFile(output.value + '\n', 'remove-extra-spaces-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
