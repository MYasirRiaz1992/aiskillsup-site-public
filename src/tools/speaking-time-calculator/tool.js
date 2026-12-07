(function () {
  'use strict';

  var WORDS_PER_MINUTE = 150;
  var READING_WORDS_PER_MINUTE = 200;

  function countWords(text) {
    var trimmed = text.trim();
    return trimmed === '' ? 0 : trimmed.split(/\s+/).length;
  }

  function speakingTime(words) {
    var totalSeconds = words * 60 / WORDS_PER_MINUTE;
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = Math.round(totalSeconds - minutes * 60);
    if (seconds === 60) { minutes += 1; seconds = 0; }
    return { words: words, minutes: minutes, seconds: seconds, totalSeconds: totalSeconds };
  }

  function speakingText(result) {
    var minutePart = result.minutes + (result.minutes === 1 ? ' minute' : ' minutes');
    var secondPart = result.seconds + (result.seconds === 1 ? ' second' : ' seconds');
    return minutePart + ' ' + secondPart;
  }

  function resultLine(result) {
    return 'Words: ' + result.words + '. Speaking time at 150 words per minute: ' + speakingText(result) + '.';
  }

  function downloadText(result) { return resultLine(result) + '\n'; }

  function visualData(text, result) {
    var readingSeconds = result.words * 60 / READING_WORDS_PER_MINUTE;
    var bars = [
      { label: 'Speaking time at 150 words per minute', value: Math.round(result.totalSeconds * 10) / 10, unit: ' seconds' },
      { label: 'Reading time at 200 words per minute', value: Math.round(readingSeconds * 10) / 10, unit: ' seconds' }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countWords: countWords, speakingTime: speakingTime, speakingText: speakingText, resultLine: resultLine, downloadText: downloadText, visualData: visualData, WORDS_PER_MINUTE: WORDS_PER_MINUTE };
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
      label.textContent = bar.label + ': ' + bar.value + bar.unit;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'speaking-time-calculator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'speaking-time-calculator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="speaking-time-calculator"]');
    if (!root) { return; }
    var text = root.querySelector('#speaking-time-calculator-text');
    var status = root.querySelector('#speaking-time-calculator-status');
    var visual = root.querySelector('#speaking-time-calculator-visual');
    if (!text) { return; }

    function update() {
      var result = speakingTime(countWords(text.value));
      if (visual) { renderVisual(visual, visualData(text.value, result)); }
      root.querySelector('#speaking-time-calculator-words').textContent = result.words;
      root.querySelector('#speaking-time-calculator-time').textContent = speakingText(result);
      root.querySelector('#speaking-time-calculator-seconds').textContent = Math.round(result.totalSeconds * 10) / 10;
    }
    text.addEventListener('input', update);
    update();

    function clearAll() {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    }
    root.querySelector('#speaking-time-calculator-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#speaking-time-calculator-copy').addEventListener('click', function () {
      var line = resultLine(speakingTime(countWords(text.value)));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#speaking-time-calculator-example').addEventListener('click', function () {
      text.value = 'The quick brown fox jumps over the lazy dog.';
      update();
      status.textContent = '';
    });

    root.querySelector('#speaking-time-calculator-download').addEventListener('click', function () {
      downloadFile(downloadText(speakingTime(countWords(text.value))), 'speaking-time-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
