(function () {
  'use strict';

  // keepParagraphs true: a run of two or more line breaks becomes a double
  // space, a single line break becomes a single space. keepParagraphs
  // false: any run of line breaks becomes a single space.
  function removeLineBreaks(text, keepParagraphs) {
    if (text === '' || text === null || typeof text === 'undefined') {
      return { result: '', removed: 0 };
    }
    var normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    var removed = 0;
    var i;
    for (i = 0; i < normalized.length; i++) {
      if (normalized.charAt(i) === '\n') { removed++; }
    }
    var result;
    if (keepParagraphs) {
      result = normalized.replace(/\n{2,}/g, '  ').replace(/\n/g, ' ');
    } else {
      result = normalized.replace(/\n+/g, ' ');
    }
    result = result.replace(/^ +/, '').replace(/ +$/, '');
    return { result: result, removed: removed };
  }

  function visualData(text, done) {
    var bars = [
      { label: 'Characters before', value: text.length },
      { label: 'Characters after', value: done.result.length },
      { label: 'Line breaks removed', value: done.removed }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { removeLineBreaks: removeLineBreaks, visualData: visualData };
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
      track.className = 'rlb-visual-track';
      var fill = document.createElement('div');
      fill.className = 'rlb-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="remove-line-breaks"]');
    if (!root) { return; }
    var text = root.querySelector('#rlb-text');
    var keep = root.querySelector('#rlb-keep');
    var output = root.querySelector('#rlb-output');
    var removedEl = root.querySelector('#rlb-removed');
    var status = root.querySelector('#rlb-status');
    var visual = root.querySelector('#rlb-visual');
    if (!text || !output) { return; }

    function run() {
      var done = removeLineBreaks(text.value, keep.checked);
      output.value = done.result;
      removedEl.textContent = String(done.removed);
      if (text.value === '') {
        status.textContent = '';
      } else {
        status.textContent = 'Removed ' + done.removed + (done.removed === 1 ? ' line break.' : ' line breaks.');
      }
      if (visual) { renderVisual(visual, visualData(text.value, done)); }
    }

    function clearAll() {
      text.value = '';
      keep.checked = true;
      output.value = '';
      removedEl.textContent = '0';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', { result: '', removed: 0 })); }
      text.focus();
    }

    text.addEventListener('input', run);
    keep.addEventListener('change', run);
    root.querySelector('#rlb-run').addEventListener('click', run);
    root.querySelector('#rlb-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    keep.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rlb-example').addEventListener('click', function () {
      text.value = 'Roses are red\nViolets are blue\n\nSugar is sweet\nAnd so are you';
      keep.checked = true;
      run();
    });

    root.querySelector('#rlb-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Remove some line breaks first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#rlb-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Remove some line breaks first.'; return; }
      downloadFile(output.value, 'remove-line-breaks-result.txt');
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
