(function () {
  'use strict';

  var STOP_WORDS = ['the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'your', 'you', 'are', 'was', 'were', 'been', 'have', 'has', 'had', 'will', 'would', 'can', 'could', 'should', 'their', 'they', 'them', 'then', 'than', 'when', 'where', 'which', 'while', 'about', 'after', 'before', 'there', 'here', 'also', 'such', 'over', 'under', 'more', 'most', 'some', 'any', 'each', 'both', 'only', 'just', 'not', 'but', 'its', 'his', 'her', 'our', 'out', 'off', 'per'];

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

  function keywordList(sentences, limit) {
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
    var keys = Object.keys(counts);
    keys.sort(function (a, b) { return counts[b] - counts[a]; });
    return keys.slice(0, limit);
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

  function generateNotes(text, pointCount) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Paste some text to turn into notes first.');
    }
    var wanted = Number(pointCount);
    if (isNaN(wanted) || !isFinite(wanted) || wanted < 1) { wanted = 3; }
    wanted = Math.floor(wanted);
    if (wanted > 8) { wanted = 8; }
    var sentences = splitSentences(text);
    if (sentences.length === 0) {
      throw new Error('Paste some text to turn into notes first.');
    }
    var counts = wordCounts(sentences);
    var keywords = keywordList(sentences, 5);
    var scored = [];
    var i;
    for (i = 0; i < sentences.length; i = i + 1) {
      scored.push({ index: i, sentence: sentences[i], score: scoreSentence(sentences[i], counts, i, sentences.length) });
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    var picked = scored.slice(0, Math.min(wanted, sentences.length));
    picked.sort(function (a, b) { return a.index - b.index; });
    var keyPoints = [];
    for (i = 0; i < picked.length; i = i + 1) { keyPoints.push(picked[i].sentence); }
    var questions = [];
    for (i = 0; i < keywords.length; i = i + 1) {
      var kw = keywords[i];
      var cap = kw.charAt(0).toUpperCase() + kw.slice(1);
      if (i === 0) { questions.push('Why is ' + kw + ' important in this topic?'); }
      else if (i === 1) { questions.push('How does ' + kw + ' fit into the main idea of this text?'); }
      else { questions.push('Explain ' + cap + ' in your own words.'); }
    }
    var heading = 'Study notes';
    if (keywords.length > 0) {
      heading = 'Study notes: ' + keywords[0];
    }
    return { heading: heading, keywords: keywords, keyPoints: keyPoints, questions: questions, total: sentences.length };
  }

  function resultText(text, pointCount) {
    var notes = generateNotes(text, pointCount);
    var lines = [];
    lines.push(notes.heading);
    lines.push('Key points:');
    var i;
    for (i = 0; i < notes.keyPoints.length; i = i + 1) {
      lines.push((i + 1) + '. ' + notes.keyPoints[i]);
    }
    lines.push('Study questions:');
    for (i = 0; i < notes.questions.length; i = i + 1) {
      lines.push((i + 1) + '. ' + notes.questions[i]);
    }
    return lines.join('\n');
  }

  function notesVisual(text, pointCount) {
    var notes;
    try { notes = generateNotes(text, pointCount); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Sentences in the text: ' + notes.total, value: notes.total, width: 100 });
    bars.push({ label: 'Key points picked: ' + notes.keyPoints.length, value: notes.keyPoints.length, width: notes.total === 0 ? 0 : notes.keyPoints.length / notes.total * 100 });
    bars.push({ label: 'Study questions made: ' + notes.questions.length, value: notes.questions.length, width: 100 });
    return {
      bars: bars,
      text: 'Made ' + notes.keyPoints.length + ' key points and ' + notes.questions.length + ' study questions from ' + notes.total + ' sentences. Keywords: ' + notes.keywords.join(', ') + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { splitSentences: splitSentences, keywordList: keywordList, generateNotes: generateNotes, resultText: resultText, notesVisual: notesVisual };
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
    var root = document.querySelector('[data-tool-shell="ai-study-notes-generator"]');
    if (!root) { return; }
    var textInput = root.querySelector('#an-text');
    var pointsInput = root.querySelector('#an-points');
    var result = root.querySelector('#an-result');
    var error = root.querySelector('#an-error');
    var status = root.querySelector('#an-status');
    var visualEmpty = root.querySelector('#an-visual-empty');
    var visualContent = root.querySelector('#an-visual-content');
    var visualText = root.querySelector('#an-visual-text');
    var visualBars = root.querySelector('#an-visual-bars');
    if (!textInput || !pointsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'an-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'an-visual-fill');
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
        error.textContent = 'Paste some text to turn into notes first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(textInput.value, pointsInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(notesVisual(textInput.value, pointsInput.value));
    }

    function clearAll() {
      textInput.value = '';
      pointsInput.value = '3';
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
    pointsInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#an-calculate').addEventListener('click', calculateNow);
    root.querySelector('#an-clear').addEventListener('click', clearAll);
    root.querySelector('#an-example').addEventListener('click', function () {
      textInput.value = EXAMPLE_TEXT;
      pointsInput.value = '3';
      calculateNow();
    });
    root.querySelector('#an-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#an-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ai-study-notes-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
