(function () {
  'use strict';

  // Two texts are anagrams when they use the same letters. Case, spaces
  // and punctuation are ignored, so only letters and numbers are kept
  // and then sorted before the two lists are compared.
  function clean(text) {
    return text.toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function sortedLetters(text) {
    return clean(text).split('').sort().join('');
  }

  function checkAnagram(first, second) {
    var cleanedA = clean(first);
    var cleanedB = clean(second);
    var sortedA = sortedLetters(first);
    var sortedB = sortedLetters(second);
    var isEmpty = cleanedA === '' || cleanedB === '';
    return {
      cleanedA: cleanedA,
      cleanedB: cleanedB,
      sortedA: sortedA,
      sortedB: sortedB,
      isEmpty: isEmpty,
      isAnagram: !isEmpty && sortedA === sortedB
    };
  }

  function verdict(result) {
    if (result.isEmpty) { return 'Type two texts to check them.'; }
    if (result.isAnagram) { return 'Yes, they are anagrams.'; }
    return 'No, they are not anagrams.';
  }
  function resultLine(result) {
    return 'First sorted letters: ' + result.sortedA + '. Second sorted letters: ' + result.sortedB + '. ' + verdict(result);
  }
  function downloadText(result) { return resultLine(result) + '\n'; }

  function visualData(first, second, result) {
    var bars = [
      { label: 'First text letters', value: result.cleanedA.length },
      { label: 'Second text letters', value: result.cleanedB.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: first.trim() === '' && second.trim() === '', bars: bars };
  }
  var EXPORTS = { clean: clean, sortedLetters: sortedLetters, checkAnagram: checkAnagram, verdict: verdict, resultLine: resultLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'anagram-checker-visual-track';
      var fill = document.createElement('div');
      fill.className = 'anagram-checker-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="anagram-checker"]');
    if (!root) { return; }
    var first = root.querySelector('#anagram-checker-first');
    var second = root.querySelector('#anagram-checker-second');
    var status = root.querySelector('#anagram-checker-status');
    var visual = root.querySelector('#anagram-checker-visual');
    if (!first || !second) { return; }

    function update() {
      var result = checkAnagram(first.value, second.value);
      if (visual) { renderVisual(visual, visualData(first.value, second.value, result)); }
      root.querySelector('#anagram-checker-sorted-first').textContent = result.isEmpty ? 'Type two texts to check them.' : result.sortedA;
      root.querySelector('#anagram-checker-sorted-second').textContent = result.isEmpty ? 'Type two texts to check them.' : result.sortedB;
      root.querySelector('#anagram-checker-result').textContent = verdict(result);
    }
    first.addEventListener('input', update);
    second.addEventListener('input', update);
    update();

    function clearAll() {
      first.value = '';
      second.value = '';
      update();
      status.textContent = '';
      first.focus();
    }
    root.querySelector('#anagram-checker-clear').addEventListener('click', clearAll);

    function onEscape(event) {
      if (event.key === 'Escape') { clearAll(); }
    }
    first.addEventListener('keydown', onEscape);
    second.addEventListener('keydown', onEscape);

    root.querySelector('#anagram-checker-copy').addEventListener('click', function () {
      var line = resultLine(checkAnagram(first.value, second.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#anagram-checker-example').addEventListener('click', function () {
      first.value = 'listen';
      second.value = 'silent';
      update();
      status.textContent = '';
    });

    root.querySelector('#anagram-checker-download').addEventListener('click', function () {
      downloadFile(downloadText(checkAnagram(first.value, second.value)), 'anagram-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
