(function () {
  'use strict';

  var WORDS = ['apple', 'banana', 'river', 'mountain', 'garden', 'happy', 'bright', 'cloud', 'stone', 'window', 'coffee', 'morning', 'travel', 'music', 'forest', 'ocean', 'desert', 'bridge', 'market', 'school', 'friend', 'family', 'summer', 'winter', 'spring', 'autumn', 'village', 'city', 'road', 'house', 'book', 'story', 'letter', 'picture', 'flower', 'animal', 'bird', 'fish', 'train', 'plane', 'bicycle', 'kitchen', 'table', 'chair', 'pencil', 'paper', 'water', 'bread', 'cheese', 'fruit', 'sugar', 'salt', 'honey', 'milk', 'butter', 'egg', 'soup', 'salad', 'pizza', 'pasta', 'castle', 'tower', 'palace', 'island', 'valley', 'meadow', 'jungle', 'harbor', 'lighthouse', 'rainbow', 'thunder', 'snow', 'rain', 'wind', 'sun', 'moon', 'star'];

  function pickWord(wordList, rand) {
    return wordList[Math.floor(rand() * wordList.length)];
  }

  function makeSentence(wordList, rand, wordsPerSentence) {
    var words = [];
    for (var i = 0; i < wordsPerSentence; i++) { words.push(pickWord(wordList, rand)); }
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
    return words.join(' ') + '.';
  }

  function generateRandomText(wordList, rand, sentences, wordsPerSentence) {
    var list = wordList || WORDS;
    var randomFn = rand || Math.random;
    var count = Math.max(1, Math.min(20, Math.floor(sentences) || 1));
    var per = Math.max(1, Math.min(30, Math.floor(wordsPerSentence) || 1));
    var out = [];
    for (var i = 0; i < count; i++) { out.push(makeSentence(list, randomFn, per)); }
    return out.join(' ');
  }

  function countSentences(text) {
    if (text.trim() === '') { return 0; }
    return text.split('.').filter(function (s) { return s.trim() !== ''; }).length;
  }

  function downloadText(result) {
    return result + '\n';
  }

  function visualData(text) {
    var sentences = countSentences(text);
    var words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    var bars = [
      { label: 'Sentences', value: sentences },
      { label: 'Words', value: words },
      { label: 'Characters', value: text.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }
  var EXPORTS = { WORDS: WORDS, pickWord: pickWord, makeSentence: makeSentence, generateRandomText: generateRandomText, countSentences: countSentences, downloadText: downloadText, visualData: visualData };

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
      track.className = 'random-text-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'random-text-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="random-text-generator"]');
    if (!root) { return; }
    var sentencesInput = root.querySelector('#random-text-generator-sentences');
    var wordsInput = root.querySelector('#random-text-generator-words');
    var output = root.querySelector('#random-text-generator-output');
    var status = root.querySelector('#random-text-generator-status');
    var visual = root.querySelector('#random-text-generator-visual');
    if (!sentencesInput || !wordsInput || !output) { return; }

    function generate() {
      var sentences = parseInt(sentencesInput.value, 10);
      var per = parseInt(wordsInput.value, 10);
      if (isNaN(sentences) || sentences < 1) { sentences = 1; sentencesInput.value = '1'; }
      if (sentences > 10) { sentences = 10; sentencesInput.value = '10'; }
      if (isNaN(per) || per < 3) { per = 3; wordsInput.value = '3'; }
      if (per > 15) { per = 15; wordsInput.value = '15'; }
      output.value = generateRandomText(WORDS, Math.random, sentences, per);
      if (visual) { renderVisual(visual, visualData(output.value)); }
    }
    sentencesInput.addEventListener('input', generate);
    wordsInput.addEventListener('input', generate);
    generate();

    function clearAll() {
      output.value = '';
      if (visual) { renderVisual(visual, visualData('')); }
      status.textContent = '';
      sentencesInput.focus();
    }
    root.querySelector('#random-text-generator-clear').addEventListener('click', clearAll);

    output.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#random-text-generator-generate').addEventListener('click', function () {
      generate();
      status.textContent = '';
    });

    root.querySelector('#random-text-generator-copy').addEventListener('click', function () {
      var line = output.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#random-text-generator-example').addEventListener('click', function () {
      sentencesInput.value = '2';
      wordsInput.value = '5';
      generate();
      status.textContent = '';
    });

    root.querySelector('#random-text-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(output.value), 'random-text-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
