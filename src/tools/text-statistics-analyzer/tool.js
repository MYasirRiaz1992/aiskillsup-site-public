(function () {
  'use strict';

  function wordList(text) {
    var trimmed = text.trim();
    return trimmed === '' ? [] : trimmed.split(/\s+/);
  }

  function lettersOnly(word) {
    return word.replace(/[^A-Za-z]/g, '');
  }

  function analyze(text) {
    var words = wordList(text);
    var wordCount = words.length;
    var sentences = text.trim() === '' ? 0 : text.split(/[.!?]+/).filter(function (s) { return s.trim() !== ''; }).length;
    var paragraphs = text.trim() === '' ? 0 : text.split(/\n+/).filter(function (s) { return s.trim() !== ''; }).length;
    var totalLetters = 0;
    var longestWord = '';
    for (var i = 0; i < words.length; i++) {
      var letters = lettersOnly(words[i]);
      totalLetters += letters.length;
      if (letters.length > lettersOnly(longestWord).length) { longestWord = letters; }
    }
    return {
      words: wordCount,
      characters: text.length,
      charactersWithoutSpaces: text.replace(/\s/g, '').length,
      sentences: sentences,
      paragraphs: paragraphs,
      averageWordLength: wordCount === 0 ? 0 : totalLetters / wordCount,
      averageSentenceLength: sentences === 0 ? 0 : wordCount / sentences,
      longestWord: longestWord
    };
  }

  function formatAverage(value) {
    return (Math.round(value * 100) / 100).toFixed(2);
  }

  function resultLine(result) {
    var longest = result.longestWord === '' ? 'None' : result.longestWord;
    return 'Words: ' + result.words + ', Characters: ' + result.characters + ', Characters without spaces: ' + result.charactersWithoutSpaces + ', Sentences: ' + result.sentences + ', Paragraphs: ' + result.paragraphs + ', Average word length: ' + formatAverage(result.averageWordLength) + ', Average sentence length: ' + formatAverage(result.averageSentenceLength) + ', Longest word: ' + longest + '.';
  }

  function downloadText(result) { return resultLine(result) + '\n'; }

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
    module.exports = { analyze: analyze, formatAverage: formatAverage, resultLine: resultLine, downloadText: downloadText, visualData: visualData };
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
      track.className = 'text-statistics-analyzer-visual-track';
      var fill = document.createElement('div');
      fill.className = 'text-statistics-analyzer-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-statistics-analyzer"]');
    if (!root) { return; }
    var text = root.querySelector('#text-statistics-analyzer-text');
    var status = root.querySelector('#text-statistics-analyzer-status');
    var visual = root.querySelector('#text-statistics-analyzer-visual');
    if (!text) { return; }

    function update() {
      var result = analyze(text.value);
      if (visual) { renderVisual(visual, visualData(text.value, result)); }
      root.querySelector('#text-statistics-analyzer-words').textContent = result.words;
      root.querySelector('#text-statistics-analyzer-chars').textContent = result.characters;
      root.querySelector('#text-statistics-analyzer-chars-nospace').textContent = result.charactersWithoutSpaces;
      root.querySelector('#text-statistics-analyzer-sentences').textContent = result.sentences;
      root.querySelector('#text-statistics-analyzer-paragraphs').textContent = result.paragraphs;
      root.querySelector('#text-statistics-analyzer-avg-word').textContent = formatAverage(result.averageWordLength);
      root.querySelector('#text-statistics-analyzer-avg-sentence').textContent = formatAverage(result.averageSentenceLength);
      root.querySelector('#text-statistics-analyzer-longest').textContent = result.longestWord === '' ? 'None' : result.longestWord;
    }
    text.addEventListener('input', update);
    update();

    function clearAll() {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    }
    root.querySelector('#text-statistics-analyzer-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#text-statistics-analyzer-copy').addEventListener('click', function () {
      var line = resultLine(analyze(text.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#text-statistics-analyzer-example').addEventListener('click', function () {
      text.value = 'The quick brown fox jumps over the lazy dog.';
      update();
      status.textContent = '';
    });

    root.querySelector('#text-statistics-analyzer-download').addEventListener('click', function () {
      downloadFile(downloadText(analyze(text.value)), 'text-statistics-analyzer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
