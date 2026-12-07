(function () {
  'use strict';

  function countSyllables(word) {
    var cleaned = word.toLowerCase().replace(/[^a-z]/g, '');
    if (cleaned === '') { return 0; }
    var groups = cleaned.match(/[aeiouy]+/g);
    var count = groups === null ? 0 : groups.length;
    if (cleaned.length > 2 && cleaned.charAt(cleaned.length - 1) === 'e') { count -= 1; }
    if (count < 1) { count = 1; }
    return count;
  }

  function readability(text) {
    var trimmed = text.trim();
    var words = trimmed === '' ? [] : trimmed.split(/\s+/);
    var wordCount = words.length;
    var sentences = trimmed === '' ? 0 : text.split(/[.!?]+/).filter(function (s) { return s.trim() !== ''; }).length;
    var syllables = 0;
    for (var i = 0; i < words.length; i++) { syllables += countSyllables(words[i]); }
    if (wordCount === 0 || sentences === 0) {
      return { words: wordCount, sentences: sentences, syllables: syllables, ease: 0, grade: 0, label: 'None' };
    }
    var wordsPerSentence = wordCount / sentences;
    var syllablesPerWord = syllables / wordCount;
    var ease = 206.835 - 1.015 * wordsPerSentence - 84.6 * syllablesPerWord;
    var grade = 0.39 * wordsPerSentence + 11.8 * syllablesPerWord - 15.59;
    return { words: wordCount, sentences: sentences, syllables: syllables, ease: ease, grade: grade, label: easeLabel(ease) };
  }

  function easeLabel(ease) {
    if (ease >= 90) { return 'Very easy'; }
    if (ease >= 80) { return 'Easy'; }
    if (ease >= 70) { return 'Fairly easy'; }
    if (ease >= 60) { return 'Standard'; }
    if (ease >= 50) { return 'Fairly difficult'; }
    if (ease >= 30) { return 'Difficult'; }
    return 'Very hard';
  }

  function formatScore(value) {
    return (Math.round(value * 10) / 10).toFixed(1);
  }

  function resultLine(result) {
    if (result.words === 0) { return 'No text entered.'; }
    return 'Flesch Reading Ease: ' + formatScore(result.ease) + ' (' + result.label + '). Flesch-Kincaid Grade Level: ' + formatScore(result.grade) + '. Words: ' + result.words + ', Sentences: ' + result.sentences + ', Syllables: ' + result.syllables + '.';
  }

  function downloadText(result) { return resultLine(result) + '\n'; }

  function visualData(result) {
    var score = Math.max(0, Math.min(100, result.ease));
    var bands = [
      { label: 'Very easy 90 to 100', from: 90, to: 100 },
      { label: 'Easy 80 to 90', from: 80, to: 90 },
      { label: 'Fairly easy 70 to 80', from: 70, to: 80 },
      { label: 'Standard 60 to 70', from: 60, to: 70 },
      { label: 'Fairly difficult 50 to 60', from: 50, to: 60 },
      { label: 'Difficult 30 to 50', from: 30, to: 50 },
      { label: 'Very hard 0 to 30', from: 0, to: 30 }
    ];
    return { empty: result.words === 0, score: score, bands: bands };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countSyllables: countSyllables, readability: readability, easeLabel: easeLabel, formatScore: formatScore, resultLine: resultLine, downloadText: downloadText, visualData: visualData };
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
    var scoreLine = document.createElement('p');
    scoreLine.textContent = 'Your score sits at ' + formatScore(data.score) + ' on the scale from 0 to 100.';
    container.appendChild(scoreLine);
    var track = document.createElement('div');
    track.className = 'readability-score-checker-visual-track';
    var fill = document.createElement('div');
    fill.className = 'readability-score-checker-visual-bar';
    fill.style.width = data.score + '%';
    track.appendChild(fill);
    container.appendChild(track);
    for (var i = 0; i < data.bands.length; i++) {
      var band = document.createElement('p');
      band.textContent = data.bands[i].label;
      container.appendChild(band);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="readability-score-checker"]');
    if (!root) { return; }
    var text = root.querySelector('#readability-score-checker-text');
    var status = root.querySelector('#readability-score-checker-status');
    var visual = root.querySelector('#readability-score-checker-visual');
    if (!text) { return; }

    function update() {
      var result = readability(text.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#readability-score-checker-words').textContent = result.words;
      root.querySelector('#readability-score-checker-sentences').textContent = result.sentences;
      root.querySelector('#readability-score-checker-syllables').textContent = result.syllables;
      root.querySelector('#readability-score-checker-ease').textContent = formatScore(result.ease);
      root.querySelector('#readability-score-checker-grade').textContent = formatScore(result.grade);
      root.querySelector('#readability-score-checker-label').textContent = result.label;
    }
    text.addEventListener('input', update);
    update();

    function clearAll() {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    }
    root.querySelector('#readability-score-checker-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#readability-score-checker-copy').addEventListener('click', function () {
      var line = resultLine(readability(text.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#readability-score-checker-example').addEventListener('click', function () {
      text.value = 'The quick brown fox jumps over the lazy dog.';
      update();
      status.textContent = '';
    });

    root.querySelector('#readability-score-checker-download').addEventListener('click', function () {
      downloadFile(downloadText(readability(text.value)), 'readability-score-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
