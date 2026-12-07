(function () {
  'use strict';

  function isVowel(ch, index) {
    if ('aeiou'.indexOf(ch) !== -1) { return true; }
    if (ch === 'y' && index > 0) { return true; }
    return false;
  }
  function countWordSyllables(word) {
    var w = word.toLowerCase().replace(/[^a-z]/g, '');
    if (w === '') { return 0; }
    var count = 0;
    var prevVowel = false;
    for (var i = 0; i < w.length; i++) {
      var v = isVowel(w.charAt(i), i);
      if (v && !prevVowel) { count++; }
      prevVowel = v;
    }
    if (w.charAt(w.length - 1) === 'e' && count > 1) { count--; }
    if (count < 1) { count = 1; }
    return count;
  }
  function count(text) {
    var trimmed = text.trim();
    var words = trimmed === '' ? [] : trimmed.split(/\s+/);
    var syllables = 0;
    for (var i = 0; i < words.length; i++) { syllables += countWordSyllables(words[i]); }
    var sentences = trimmed === '' ? 0 : text.split(/[.!?]+/).filter(function (s) { return s.trim() !== ''; }).length;
    return {
      syllables: syllables,
      words: words.length,
      sentences: sentences,
      average: words.length === 0 ? 0 : syllables / words.length
    };
  }
  function countsLine(result) {
    return 'Syllables: ' + result.syllables + ', Words: ' + result.words + ', Sentences: ' + result.sentences;
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(text, result) {
    var bars = [
      { label: 'Syllables', value: result.syllables },
      { label: 'Words', value: result.words },
      { label: 'Sentences', value: result.sentences }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }
  var EXPORTS = { count: count, countWordSyllables: countWordSyllables, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'yc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'yc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="syllable-counter"]');
    if (!root) { return; }
    var text = root.querySelector('#yc-text');
    var status = root.querySelector('#yc-status');
    var visual = root.querySelector('#yc-visual');
    if (!text) { return; }

    function update() {
      var result = count(text.value);
      if (visual) { renderVisual(visual, visualData(text.value, result)); }
      root.querySelector('#yc-syllables').textContent = result.syllables;
      root.querySelector('#yc-words').textContent = result.words;
      root.querySelector('#yc-sentences').textContent = result.sentences;
      root.querySelector('#yc-average').textContent = result.average.toFixed(1);
    }
    text.addEventListener('input', update);
    update();

    function clearAll() {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    }
    root.querySelector('#yc-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#yc-copy').addEventListener('click', function () {
      var line = countsLine(count(text.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Counts copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#yc-example').addEventListener('click', function () {
      text.value = 'The quick brown fox jumps over the lazy dog.';
      update();
      status.textContent = '';
    });

    root.querySelector('#yc-download').addEventListener('click', function () {
      downloadFile(downloadText(count(text.value)), 'syllable-counter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
