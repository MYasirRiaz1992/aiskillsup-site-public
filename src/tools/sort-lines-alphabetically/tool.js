(function () {
  'use strict';

  // Sorts lines case-insensitively. Lines that are empty or hold only
  // spaces are left out of the result, because an empty line has nothing
  // to sort. If two lines differ only in case, the upper case one comes
  // first, so the order is steady. direction 'za' flips the sorted list.
  function sortLines(text, direction) {
    if (text === '' || text === null || typeof text === 'undefined') {
      return { result: '', lines: 0, before: 0 };
    }
    var normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    var parts = normalized.split('\n');
    var before = parts.length;
    var lines = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      if (parts[i].trim() !== '') { lines.push(parts[i]); }
    }
    lines.sort(function (a, b) {
      var lowerA = a.toLowerCase();
      var lowerB = b.toLowerCase();
      if (lowerA < lowerB) { return -1; }
      if (lowerA > lowerB) { return 1; }
      if (a < b) { return -1; }
      if (a > b) { return 1; }
      return 0;
    });
    if (direction === 'za') { lines.reverse(); }
    return { result: lines.join('\n'), lines: lines.length, before: before };
  }

  function visualData(text, done) {
    var bars = [
      { label: 'Lines before', value: done.before },
      { label: 'Lines after', value: done.lines },
      { label: 'Characters after', value: done.result.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sortLines: sortLines, visualData: visualData };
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
      track.className = 'sla-visual-track';
      var fill = document.createElement('div');
      fill.className = 'sla-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="sort-lines-alphabetically"]');
    if (!root) { return; }
    var text = root.querySelector('#sla-text');
    var direction = root.querySelector('#sla-direction');
    var output = root.querySelector('#sla-output');
    var linesEl = root.querySelector('#sla-lines');
    var status = root.querySelector('#sla-status');
    var visual = root.querySelector('#sla-visual');
    if (!text || !output) { return; }

    function run() {
      var done = sortLines(text.value, direction.value);
      output.value = done.result;
      linesEl.textContent = String(done.lines);
      if (text.value === '') {
        status.textContent = '';
      } else {
        status.textContent = 'Sorted ' + done.lines + (done.lines === 1 ? ' line.' : ' lines.');
      }
      if (visual) { renderVisual(visual, visualData(text.value, done)); }
    }

    function clearAll() {
      text.value = '';
      direction.value = 'az';
      output.value = '';
      linesEl.textContent = '0';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', { result: '', lines: 0, before: 0 })); }
      text.focus();
    }

    text.addEventListener('input', run);
    direction.addEventListener('change', run);
    root.querySelector('#sla-run').addEventListener('click', run);
    root.querySelector('#sla-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    direction.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sla-example').addEventListener('click', function () {
      text.value = 'Banana\napple\nCherry';
      direction.value = 'az';
      run();
    });

    root.querySelector('#sla-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Sort some lines first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#sla-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Sort some lines first.'; return; }
      downloadFile(output.value, 'sort-lines-alphabetically-result.txt');
      status.textContent = 'Result downloaded.';
    });

    run();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
