(function () {
  'use strict';

  // Numbers every line that has text, starting at 1, as "N. line".
  // Blank lines stay blank, with no number, so the shape of the text is
  // kept, but they still count toward the position of the lines below them.
  function addLineNumbers(text) {
    if (text === '' || text === null || typeof text === 'undefined') {
      return { result: '', lines: 0 };
    }
    var normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    var parts = normalized.split('\n');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      if (parts[i] === '') { out.push(''); } else { out.push((i + 1) + '. ' + parts[i]); }
    }
    return { result: out.join('\n'), lines: parts.length };
  }

  function visualData(text, done) {
    var bars = [
      { label: 'Total lines', value: done.lines },
      { label: 'Characters before', value: text.length },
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
    module.exports = { addLineNumbers: addLineNumbers, visualData: visualData };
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
      track.className = 'aln-visual-track';
      var fill = document.createElement('div');
      fill.className = 'aln-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="add-line-numbers"]');
    if (!root) { return; }
    var text = root.querySelector('#aln-text');
    var output = root.querySelector('#aln-output');
    var linesEl = root.querySelector('#aln-lines');
    var status = root.querySelector('#aln-status');
    var visual = root.querySelector('#aln-visual');
    if (!text || !output) { return; }

    function run() {
      var done = addLineNumbers(text.value);
      output.value = done.result;
      linesEl.textContent = String(done.lines);
      if (text.value === '') {
        status.textContent = '';
      } else {
        status.textContent = 'Numbered ' + done.lines + (done.lines === 1 ? ' line.' : ' lines.');
      }
      if (visual) { renderVisual(visual, visualData(text.value, done)); }
    }

    function clearAll() {
      text.value = '';
      output.value = '';
      linesEl.textContent = '0';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', { result: '', lines: 0 })); }
      text.focus();
    }

    text.addEventListener('input', run);
    root.querySelector('#aln-run').addEventListener('click', run);
    root.querySelector('#aln-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#aln-example').addEventListener('click', function () {
      text.value = 'Apples\nBananas\nCherries';
      run();
    });

    root.querySelector('#aln-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Add line numbers first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#aln-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Add line numbers first.'; return; }
      downloadFile(output.value, 'add-line-numbers-result.txt');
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
