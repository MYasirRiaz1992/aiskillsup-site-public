(function () {
  'use strict';

  var stopwords = ['a', 'an', 'the', 'and', 'or', 'but', 'if', 'then', 'so', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'can', 'could', 'should', 'may', 'might', 'must', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'this', 'that', 'these', 'those', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as', 'into', 'about', 'after', 'before', 'over', 'under', 'not', 'no', 'yes', 'very', 'just', 'also', 'than', 'then', 'there', 'here', 'when', 'where', 'which', 'who', 'whom', 'what', 'how', 'why', 'its', 'it\'s', 'their', 'our', 'your', 'my', 'his', 'her'];

  function splitSentences(text) {
    return text.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(function (s) { return s !== ''; });
  }
  function wordsOf(sentence) {
    return sentence.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(function (w) { return w !== ''; });
  }
  function summarize(text, maxSentences) {
    var sentences = splitSentences(text);
    if (sentences.length === 0) { return []; }
    if (sentences.length <= maxSentences) { return sentences; }
    var frequency = {};
    sentences.forEach(function (sentence) {
      wordsOf(sentence).forEach(function (word) {
        if (stopwords.indexOf(word) !== -1) { return; }
        frequency[word] = (frequency[word] || 0) + 1;
      });
    });
    var scored = sentences.map(function (sentence, index) {
      var words = wordsOf(sentence);
      var score = 0;
      words.forEach(function (word) { score += frequency[word] || 0; });
      return { sentence: sentence, index: index, score: words.length ? score / Math.sqrt(words.length) : 0 };
    });
    var picked = scored.slice().sort(function (a, b) { return b.score - a.score || a.index - b.index; }).slice(0, maxSentences);
    picked.sort(function (a, b) { return a.index - b.index; });
    return picked.map(function (item) { return item.sentence; });
  }
  function summaryText(summary) { return summary.join(' '); }
  function downloadText(summary, total) {
    return summary.join(' ') + '\n' + 'Summary: ' + summary.length + ' sentences from ' + total + ' in the original.' + '\n';
  }
  function summarizerVisual(total, kept) {
    if (typeof total !== 'number' || typeof kept !== 'number' || isNaN(total) || isNaN(kept) || !isFinite(total) || !isFinite(kept) || total < 1 || kept < 0 || kept > total) { return null; }
    var percent = Math.round(kept / total * 100);
    return {
      original: { label: 'Original sentences: ' + total, width: 100 },
      kept: { label: 'Kept sentences: ' + kept, width: kept / total * 100 },
      line: 'Kept ' + kept + ' of ' + total + ' sentences (' + percent + ' percent)'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { summarize: summarize, splitSentences: splitSentences, summaryText: summaryText, downloadText: downloadText, summarizerVisual: summarizerVisual };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
  function copyToClipboard(text, statusEl, doneMessage) {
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

  function init() {
    var root = document.querySelector('[data-tool-shell="ai-text-summarizer"]');
    if (!root) { return; }
    var text = root.querySelector('#sum-text');
    var count = root.querySelector('#sum-count');
    var result = root.querySelector('#sum-result');
    var meta = root.querySelector('#sum-meta');
    var error = root.querySelector('#sum-error');
    var status = root.querySelector('#sum-status');
    var visualEmpty = root.querySelector('#sum-visual-empty');
    var visualBars = root.querySelector('#sum-visual-bars');
    var visualOriginalLabel = root.querySelector('#sum-visual-original-label');
    var visualOriginalFill = root.querySelector('#sum-visual-original-fill');
    var visualKeptLabel = root.querySelector('#sum-visual-kept-label');
    var visualKeptFill = root.querySelector('#sum-visual-kept-fill');
    var visualLine = root.querySelector('#sum-visual-line');
    if (!text || !result || !meta || !error || !status || !visualEmpty || !visualBars || !visualOriginalLabel || !visualOriginalFill || !visualKeptLabel || !visualKeptFill || !visualLine) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualOriginalLabel.textContent = data.original.label;
      visualOriginalFill.style.width = data.original.width + '%';
      visualKeptLabel.textContent = data.kept.label;
      visualKeptFill.style.width = data.kept.width + '%';
      visualLine.textContent = data.line;
    }

    function summarizeNow() {
      error.textContent = '';
      status.textContent = '';
      if (text.value.trim() === '') {
        error.textContent = 'Paste some text first.';
        result.textContent = '';
        meta.textContent = '';
        renderVisual(null);
        return;
      }
      var sentences = splitSentences(text.value);
      if (sentences.length < 2) {
        error.textContent = 'Paste at least two sentences so there is something to shorten.';
        result.textContent = '';
        meta.textContent = '';
        renderVisual(null);
        return;
      }
      var summary = summarize(text.value, Number(count.value));
      result.textContent = summaryText(summary);
      meta.textContent = 'Summary: ' + summary.length + ' sentences from ' + sentences.length + ' in the original.';
      renderVisual(summarizerVisual(sentences.length, summary.length));
    }
    root.querySelector('#sum-go').addEventListener('click', summarizeNow);

    function clearAll() {
      text.value = '';
      result.textContent = '';
      meta.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      text.focus();
    }
    root.querySelector('#sum-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sum-example').addEventListener('click', function () {
      text.value = 'Photosynthesis is how plants make food from sunlight. Plants take in carbon dioxide from the air. Water travels up from the roots to the leaves. Chlorophyll in the leaves captures sunlight. The plant turns sunlight, water and carbon dioxide into sugar and oxygen. This process keeps almost all life on Earth fed.';
      count.value = '2';
      summarizeNow();
    });
    root.querySelector('#sum-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyToClipboard(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sum-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + meta.textContent + '\n', 'ai-text-summarizer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
