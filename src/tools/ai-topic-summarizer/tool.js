(function () {
  'use strict';

  var STOP_WORDS = ['the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'your', 'you', 'are', 'was', 'were', 'been', 'have', 'has', 'had', 'will', 'would', 'can', 'could', 'should', 'their', 'they', 'them', 'then', 'than', 'when', 'where', 'which', 'while', 'about', 'after', 'before', 'there', 'here', 'also', 'such', 'into', 'over', 'under', 'more', 'most', 'some', 'any', 'each', 'both', 'only', 'just', 'not', 'but', 'its', 'his', 'her', 'our', 'out', 'off', 'per'];

  function splitSentences(text) {
    var cleaned = String(text).replace(/\s+/g, ' ').trim();
    if (cleaned === '') { return []; }
    var parts = cleaned.split(/(?<=[.!?])\s+/);
    var out = [];
    var i;
    for (i = 0; i < parts.length; i = i + 1) {
      var s = parts[i].trim();
      if (s !== '') { out.push(s); }
    }
    return out;
  }

  function wordCounts(sentences) {
    var counts = {};
    var i;
    var j;
    for (i = 0; i < sentences.length; i = i + 1) {
      var words = sentences[i].toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/);
      for (j = 0; j < words.length; j = j + 1) {
        var w = words[j];
        if (w.length > 3 && STOP_WORDS.indexOf(w) === -1) {
          counts[w] = (counts[w] || 0) + 1;
        }
      }
    }
    return counts;
  }

  function scoreSentence(sentence, counts, position, total) {
    var words = sentence.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/);
    var score = 0;
    var i;
    for (i = 0; i < words.length; i = i + 1) {
      var w = words[i];
      if (counts[w]) { score = score + counts[w]; }
    }
    var positionBonus = total > 1 ? (total - position) / total : 1;
    return score + positionBonus;
  }

  function summarizeText(text, count) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Paste some text to summarize first.');
    }
    var wanted = Number(count);
    if (isNaN(wanted) || !isFinite(wanted) || wanted < 1) { wanted = 2; }
    wanted = Math.floor(wanted);
    if (wanted > 5) { wanted = 5; }
    var sentences = splitSentences(text);
    if (sentences.length === 0) {
      throw new Error('Paste some text to summarize first.');
    }
    if (sentences.length <= wanted) {
      return { summary: sentences.join(' '), picked: sentences, total: sentences.length };
    }
    var counts = wordCounts(sentences);
    var scored = [];
    var i;
    for (i = 0; i < sentences.length; i = i + 1) {
      scored.push({ index: i, sentence: sentences[i], score: scoreSentence(sentences[i], counts, i, sentences.length) });
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    var picked = scored.slice(0, wanted);
    picked.sort(function (a, b) { return a.index - b.index; });
    var chosen = [];
    for (i = 0; i < picked.length; i = i + 1) { chosen.push(picked[i].sentence); }
    return { summary: chosen.join(' '), picked: chosen, total: sentences.length };
  }

  function resultText(text, count) {
    var out = summarizeText(text, count);
    return 'Summary (' + out.picked.length + ' of ' + out.total + ' sentences): ' + out.summary;
  }

  function summarizeVisual(text, count) {
    var out;
    try { out = summarizeText(text, count); } catch (e) { return null; }
    var bars = [];
    var i;
    for (i = 0; i < out.picked.length; i = i + 1) {
      bars.push({ label: 'Key sentence ' + (i + 1) + ': ' + out.picked[i], value: out.picked[i].length, width: 100 });
    }
    return {
      bars: bars,
      text: 'Picked ' + out.picked.length + ' key sentences out of ' + out.total + ' sentences in the text.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { splitSentences: splitSentences, summarizeText: summarizeText, resultText: resultText, summarizeVisual: summarizeVisual };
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

  var EXAMPLE_TEXT = 'Photosynthesis is the process by which green plants make their own food. Plants use sunlight, water and carbon dioxide to make glucose and oxygen. Chlorophyll in the leaves traps the sunlight that powers the process. The glucose gives the plant energy to grow, and the oxygen is released into the air. Without photosynthesis, plants could not grow and animals would have no oxygen to breathe.';

  function init() {
    var root = document.querySelector('[data-tool-shell="ai-topic-summarizer"]');
    if (!root) { return; }
    var textInput = root.querySelector('#as-text');
    var countInput = root.querySelector('#as-count');
    var result = root.querySelector('#as-result');
    var error = root.querySelector('#as-error');
    var status = root.querySelector('#as-status');
    var visualEmpty = root.querySelector('#as-visual-empty');
    var visualContent = root.querySelector('#as-visual-content');
    var visualText = root.querySelector('#as-visual-text');
    var visualBars = root.querySelector('#as-visual-bars');
    if (!textInput || !countInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'as-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'as-visual-fill');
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
        error.textContent = 'Paste some text to summarize first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(textInput.value, countInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(summarizeVisual(textInput.value, countInput.value));
    }

    function clearAll() {
      textInput.value = '';
      countInput.value = '2';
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
    countInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#as-calculate').addEventListener('click', calculateNow);
    root.querySelector('#as-clear').addEventListener('click', clearAll);
    root.querySelector('#as-example').addEventListener('click', function () {
      textInput.value = EXAMPLE_TEXT;
      countInput.value = '2';
      calculateNow();
    });
    root.querySelector('#as-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#as-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ai-topic-summarizer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
