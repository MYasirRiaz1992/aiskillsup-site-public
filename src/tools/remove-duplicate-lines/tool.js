(function () {
  'use strict';

  function dedupeLines(text, ignoreCase) {
    if (text === '') { return { output: '', removed: 0 }; }
    var lines = text.split(/\r?\n/);
    var seen = {};
    var kept = [];
    var removed = 0;
    for (var i = 0; i < lines.length; i++) {
      var key = ignoreCase ? lines[i].toLowerCase() : lines[i];
      if (seen[key]) { removed++; } else { seen[key] = true; kept.push(lines[i]); }
    }
    return { output: kept.join('\n'), removed: removed };
  }

  function visualData(text, result) {
    var original = text === '' ? 0 : text.split(/\r?\n/).length;
    var unique = original - result.removed;
    var bars = [
      { label: 'Original lines', value: original },
      { label: 'Unique lines', value: unique }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = original === 0 ? 0 : bars[i].value / original * 100;
    }
    return { empty: text === '', bars: bars, removed: result.removed };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dedupeLines: dedupeLines, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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
      track.className = 'rdl-visual-track';
      var fill = document.createElement('div');
      fill.className = 'rdl-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
    var note = document.createElement('p');
    note.textContent = 'Removed ' + data.removed + (data.removed === 1 ? ' duplicate line.' : ' duplicate lines.');
    container.appendChild(note);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="remove-duplicate-lines"]');
    if (!root) { return; }
    var input = root.querySelector('#rdl-input');
    var output = root.querySelector('#rdl-output');
    var box = root.querySelector('#rdl-ignore-case');
    var status = root.querySelector('#rdl-status');
    if (!input || !output) { return; }
    var visual = root.querySelector('#rdl-visual');
    if (visual) { renderVisual(visual, visualData('', { removed: 0 })); }

    root.querySelector('#rdl-remove').addEventListener('click', function () {
      var result = dedupeLines(input.value, box.checked);
      output.value = result.output;
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      if (input.value === '') { status.textContent = 'Paste some lines first.'; return; }
      status.textContent = result.removed === 0 ? 'No duplicate lines found.' : 'Removed ' + result.removed + (result.removed === 1 ? ' duplicate line.' : ' duplicate lines.');
    });

    root.querySelector('#rdl-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Remove duplicates first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Result copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();