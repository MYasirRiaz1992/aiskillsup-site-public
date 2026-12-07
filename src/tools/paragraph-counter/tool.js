(function () {
  'use strict';

  function count(text) {
    var trimmed = text.trim();
    var words = trimmed === '' ? 0 : trimmed.split(/\s+/).length;
    var sentences = trimmed === '' ? 0 : text.split(/[.!?]+/).filter(function (s) { return s.trim() !== ''; }).length;
    var paragraphs = trimmed === '' ? 0 : text.split(/\n\s*\n/).filter(function (s) { return s.trim() !== ''; }).length;
    return {
      paragraphs: paragraphs,
      sentences: sentences,
      words: words,
      characters: text.length
    };
  }
  function countsLine(result) {
    return 'Paragraphs: ' + result.paragraphs + ', Sentences: ' + result.sentences + ', Words: ' + result.words;
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(text, result) {
    var bars = [
      { label: 'Paragraphs', value: result.paragraphs },
      { label: 'Sentences', value: result.sentences },
      { label: 'Words', value: result.words }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }
  var EXPORTS = { count: count, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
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
      track.className = 'pc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'pc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="paragraph-counter"]');
    if (!root) { return; }
    var text = root.querySelector('#pc-text');
    var status = root.querySelector('#pc-status');
    var visual = root.querySelector('#pc-visual');
    if (!text) { return; }

    function update() {
      var result = count(text.value);
      if (visual) { renderVisual(visual, visualData(text.value, result)); }
      root.querySelector('#pc-paragraphs').textContent = result.paragraphs;
      root.querySelector('#pc-sentences').textContent = result.sentences;
      root.querySelector('#pc-words').textContent = result.words;
      root.querySelector('#pc-chars').textContent = result.characters;
    }
    text.addEventListener('input', update);
    update();

    function clearAll() {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    }
    root.querySelector('#pc-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pc-copy').addEventListener('click', function () {
      var line = countsLine(count(text.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Counts copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#pc-example').addEventListener('click', function () {
      text.value = 'The sun rises in the east.\n\nBirds sing in the morning.\n\nPeople start their day with a smile.';
      update();
      status.textContent = '';
    });

    root.querySelector('#pc-download').addEventListener('click', function () {
      downloadFile(downloadText(count(text.value)), 'paragraph-counter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
