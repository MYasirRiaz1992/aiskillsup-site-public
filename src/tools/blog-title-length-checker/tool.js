(function () {
  'use strict';

  var GOOD_MIN = 50;
  var GOOD_MAX = 60;
  var PIXELS_PER_CHAR = 8;

  function countWords(title) {
    if (title === null || title === undefined) {
      return 0;
    }
    var trimmed = String(title).trim();
    if (trimmed === '') {
      return 0;
    }
    return trimmed.split(/\s+/).length;
  }

  // Check a blog title against the recommended 50 to 60 character range.
  // "How to Learn Python in 30 Days" is 30 characters long, which is under
  // the range, and it has 7 words.
  function titleStats(title) {
    if (title === null || title === undefined || String(title).trim() === '') {
      throw new Error('Enter a blog title to check.');
    }
    var text = String(title);
    var characters = text.length;
    var words = countWords(text);
    var pixelEstimate = characters * PIXELS_PER_CHAR;
    var verdict;
    if (characters < GOOD_MIN) {
      verdict = 'under';
    } else if (characters > GOOD_MAX) {
      verdict = 'over';
    } else {
      verdict = 'good';
    }
    return { characters: characters, words: words, pixelEstimate: pixelEstimate, verdict: verdict };
  }

  function titleCheckText(title) {
    var stats = titleStats(title);
    var text = 'Your title is ' + stats.characters + ' characters long and has ' + stats.words + ' words. ';
    text = text + 'The estimated width is about ' + stats.pixelEstimate + ' pixels, at about ' + PIXELS_PER_CHAR + ' pixels per character on average. ';
    if (stats.verdict === 'under') {
      text = text + 'That is under the recommended 50 to 60 character range. Add a useful word or two, like a clear benefit or a number, so the title says more in search results.';
    } else if (stats.verdict === 'over') {
      text = text + 'That is over the recommended 50 to 60 character range. Shorten it by cutting filler words so the full title shows in search results.';
    } else {
      text = text + 'That is inside the recommended 50 to 60 character range. The full title should show in search results.';
    }
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countWords: countWords, titleStats: titleStats, titleCheckText: titleCheckText };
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
    var root = document.querySelector('[data-tool-shell="blog-title-length-checker"]');
    if (!root) { return; }
    var titleInput = root.querySelector('#btlc-title');
    var result = root.querySelector('#btlc-result');
    var error = root.querySelector('#btlc-error');
    var status = root.querySelector('#btlc-status');
    var visualEmpty = root.querySelector('#btlc-visual-empty');
    var visualContent = root.querySelector('#btlc-visual-content');
    var visualText = root.querySelector('#btlc-visual-text');
    var visualBar = root.querySelector('#btlc-visual-bar');
    if (!titleInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBar) { return; }

    function renderVisual(stats) {
      if (!stats) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      var pct = Math.round((stats.characters / GOOD_MAX) * 100);
      if (pct > 100) { pct = 100; }
      var verdictWords = stats.verdict === 'good' ? 'inside the recommended range' : stats.verdict + ' the recommended range';
      visualText.textContent = stats.characters + ' characters out of a recommended 50 to 60. That is ' + verdictWords + '. Estimated width about ' + stats.pixelEstimate + ' pixels.';
      visualBar.style.width = pct + '%';
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var stats;
      try {
        stats = titleStats(titleInput.value);
        text = titleCheckText(titleInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(stats);
    }

    function clearAll() {
      titleInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      titleInput.focus();
    }

    titleInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#btlc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#btlc-clear').addEventListener('click', clearAll);
    root.querySelector('#btlc-example').addEventListener('click', function () {
      titleInput.value = 'How to Learn Python in 30 Days';
      calculateNow();
    });
    root.querySelector('#btlc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#btlc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'blog-title-length-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
