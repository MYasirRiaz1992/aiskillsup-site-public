(function () {
  'use strict';

  function countText(text) {
    if (typeof text !== 'string') { text = ''; }
    var trimmed = text.trim();
    var words = 0;
    if (trimmed !== '') {
      words = trimmed.split(/\s+/).length;
    }
    var characters = text.length;
    var charactersNoSpaces = text.replace(/\s/g, '').length;
    var sentenceMarks = text.match(/[.!?]+/g);
    var sentences = sentenceMarks ? sentenceMarks.length : 0;
    if (words > 0 && sentences === 0) { sentences = 1; }
    var paragraphs = 0;
    if (trimmed !== '') {
      var blocks = text.split(/\n\s*\n/);
      blocks.forEach(function (block) {
        if (block.trim() !== '') { paragraphs = paragraphs + 1; }
      });
    }
    var avgWordsPerParagraph = paragraphs > 0 ? words / paragraphs : 0;
    var readingMinutes = words / 200;
    return {
      words: words,
      characters: characters,
      charactersNoSpaces: charactersNoSpaces,
      sentences: sentences,
      paragraphs: paragraphs,
      avgWordsPerParagraph: Math.round(avgWordsPerParagraph * 100) / 100,
      readingMinutes: Math.round(readingMinutes * 10) / 10
    };
  }

  function formatReading(minutes) {
    if (minutes < 1) { return 'less than 1 minute'; }
    return minutes + ' minutes';
  }

  function resultText(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Type or paste some text first.');
    }
    var counts = countText(text);
    return 'Your text has ' + counts.words + ' words, ' + counts.characters + ' characters (' + counts.charactersNoSpaces + ' without spaces), ' + counts.sentences + ' sentences and ' + counts.paragraphs + ' paragraphs. The average is ' + counts.avgWordsPerParagraph.toFixed(2) + ' words per paragraph, and the reading time is about ' + formatReading(counts.readingMinutes) + '.';
  }

  function countVisual(text) {
    var counts;
    try {
      if (typeof text !== 'string' || text.trim() === '') { return null; }
      counts = countText(text);
    } catch (e) { return null; }
    var maxCount = Math.max(counts.words, counts.sentences, counts.paragraphs, 1);
    var bars = [];
    bars.push({ label: 'Words: ' + counts.words, value: counts.words, width: counts.words / maxCount * 100 });
    bars.push({ label: 'Sentences: ' + counts.sentences, value: counts.sentences, width: counts.sentences / maxCount * 100 });
    bars.push({ label: 'Paragraphs: ' + counts.paragraphs, value: counts.paragraphs, width: counts.paragraphs / maxCount * 100 });
    bars.push({ label: 'Average words per paragraph: ' + counts.avgWordsPerParagraph.toFixed(2), value: counts.avgWordsPerParagraph, width: counts.paragraphs > 0 ? Math.min(100, counts.avgWordsPerParagraph / Math.max(counts.words, 1) * 100 * counts.paragraphs) : 0 });
    return {
      bars: bars,
      text: counts.words + ' words in ' + counts.paragraphs + ' paragraphs, about ' + formatReading(counts.readingMinutes) + ' to read.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countText: countText, resultText: resultText, countVisual: countVisual };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }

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

  function init() {
    var root = document.querySelector('[data-tool-shell="academic-word-counter"]');
    if (!root) { return; }
    var textInput = root.querySelector('#aw-text');
    var result = root.querySelector('#aw-result');
    var error = root.querySelector('#aw-error');
    var status = root.querySelector('#aw-status');
    var visualEmpty = root.querySelector('#aw-visual-empty');
    var visualContent = root.querySelector('#aw-visual-content');
    var visualText = root.querySelector('#aw-visual-text');
    var visualBars = root.querySelector('#aw-visual-bars');
    if (!textInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'aw-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'aw-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (textInput.value.trim() === '') {
        error.textContent = 'Type or paste some text first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(textInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(countVisual(textInput.value));
    }

    function clearAll() {
      textInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      textInput.focus();
    }

    textInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && event.ctrlKey) { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#aw-calculate').addEventListener('click', calculateNow);
    root.querySelector('#aw-clear').addEventListener('click', clearAll);
    root.querySelector('#aw-example').addEventListener('click', function () {
      textInput.value = 'Photosynthesis is how green plants make their own food. They use sunlight, water and air to build sugars that store energy. This process keeps nearly all life on Earth alive.\n\nPlants take in carbon dioxide from the air through tiny pores in their leaves. Water travels up from the roots to the leaves. Sunlight gives the energy that drives the change.\n\nOxygen is released as a by product of the process. Animals and people breathe in this oxygen. Food chains start with the energy that plants capture from the sun.';
      calculateNow();
    });
    root.querySelector('#aw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#aw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'academic-word-counter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
