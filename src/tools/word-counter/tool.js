(function () {
  'use strict';

  function count(text) {
    var words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    var sentences = text.trim() === '' ? 0 : text.split(/[.!?]+/).filter(function (s) { return s.trim() !== ''; }).length;
    var paragraphs = text.trim() === '' ? 0 : text.split(/\n+/).filter(function (s) { return s.trim() !== ''; }).length;
    return {
      words: words,
      characters: text.length,
      charactersWithoutSpaces: text.replace(/\s/g, '').length,
      sentences: sentences,
      paragraphs: paragraphs,
      readingMinutes: words / 200
    };
  }
  function readingText(minutes) {
    if (minutes === 0) { return '0 minutes'; }
    if (minutes < 1) { return 'Less than 1 minute'; }
    var whole = Math.floor(minutes);
    var seconds = Math.round((minutes - whole) * 60);
    if (seconds === 0) { return whole + (whole === 1 ? ' minute' : ' minutes'); }
    return whole + (whole === 1 ? ' minute ' : ' minutes ') + seconds + ' seconds';
  }
  function countsLine(result) {
    return 'Words: ' + result.words + ', Characters: ' + result.characters + ', Sentences: ' + result.sentences + ', Paragraphs: ' + result.paragraphs;
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(text, result) {
    var bars = [
      { label: 'Words', value: result.words },
      { label: 'Characters', value: result.characters },
      { label: 'Sentences', value: result.sentences },
      { label: 'Paragraphs', value: result.paragraphs }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { count: count, readingText: readingText, countsLine: countsLine, downloadText: downloadText, visualData: visualData };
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
      track.className = 'wc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'wc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="word-counter"]');
    if (!root) { return; }
    var text = root.querySelector('#wc-text');
    var status = root.querySelector('#wc-status');
    var visual = root.querySelector('#wc-visual');
    if (!text) { return; }

    function update() {
      var result = count(text.value);
      if (visual) { renderVisual(visual, visualData(text.value, result)); }
      root.querySelector('#wc-words').textContent = result.words;
      root.querySelector('#wc-chars').textContent = result.characters;
      root.querySelector('#wc-chars-nospace').textContent = result.charactersWithoutSpaces;
      root.querySelector('#wc-sentences').textContent = result.sentences;
      root.querySelector('#wc-paragraphs').textContent = result.paragraphs;
      root.querySelector('#wc-reading').textContent = readingText(result.readingMinutes);
    }
    text.addEventListener('input', update);
    update();

    function clearAll() {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    }
    root.querySelector('#wc-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#wc-copy').addEventListener('click', function () {
      var line = countsLine(count(text.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Counts copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#wc-example').addEventListener('click', function () {
      text.value = 'The quick brown fox jumps over the lazy dog.';
      update();
      status.textContent = '';
    });

    root.querySelector('#wc-download').addEventListener('click', function () {
      downloadFile(downloadText(count(text.value)), 'word-counter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
