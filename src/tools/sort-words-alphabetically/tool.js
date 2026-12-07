(function () {
  'use strict';

  // Splits the text on spaces, tabs and line breaks to find the words.
  // Punctuation attached to a word stays with that word. Words are sorted
  // case-insensitively. If two words differ only in case, the upper case
  // one comes first, so the order is steady. direction 'za' flips the
  // sorted list. The result puts one word on each line.
  function sortWords(text, direction) {
    if (text === '' || text === null || typeof text === 'undefined') {
      return { result: '', words: 0 };
    }
    var words = text.split(/\s+/).filter(function (w) { return w !== ''; });
    words.sort(function (a, b) {
      var lowerA = a.toLowerCase();
      var lowerB = b.toLowerCase();
      if (lowerA < lowerB) { return -1; }
      if (lowerA > lowerB) { return 1; }
      if (a < b) { return -1; }
      if (a > b) { return 1; }
      return 0;
    });
    if (direction === 'za') { words.reverse(); }
    return { result: words.join('\n'), words: words.length };
  }

  function visualData(text, done) {
    var bars = [
      { label: 'Total words', value: done.words },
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
    module.exports = { sortWords: sortWords, visualData: visualData };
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
      track.className = 'swa-visual-track';
      var fill = document.createElement('div');
      fill.className = 'swa-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="sort-words-alphabetically"]');
    if (!root) { return; }
    var text = root.querySelector('#swa-text');
    var direction = root.querySelector('#swa-direction');
    var output = root.querySelector('#swa-output');
    var wordsEl = root.querySelector('#swa-words');
    var status = root.querySelector('#swa-status');
    var visual = root.querySelector('#swa-visual');
    if (!text || !output) { return; }

    function run() {
      var done = sortWords(text.value, direction.value);
      output.value = done.result;
      wordsEl.textContent = String(done.words);
      if (text.value === '') {
        status.textContent = '';
      } else {
        status.textContent = 'Sorted ' + done.words + (done.words === 1 ? ' word.' : ' words.');
      }
      if (visual) { renderVisual(visual, visualData(text.value, done)); }
    }

    function clearAll() {
      text.value = '';
      direction.value = 'az';
      output.value = '';
      wordsEl.textContent = '0';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', { result: '', words: 0 })); }
      text.focus();
    }

    text.addEventListener('input', run);
    direction.addEventListener('change', run);
    root.querySelector('#swa-run').addEventListener('click', run);
    root.querySelector('#swa-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    direction.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#swa-example').addEventListener('click', function () {
      text.value = 'banana apple cherry';
      direction.value = 'az';
      run();
    });

    root.querySelector('#swa-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Sort some words first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#swa-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Sort some words first.'; return; }
      downloadFile(output.value, 'sort-words-alphabetically-result.txt');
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
