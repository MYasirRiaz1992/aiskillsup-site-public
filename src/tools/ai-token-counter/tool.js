(function () {
  'use strict';

  var TOKEN_SCALE = 1000;

  function countTokens(text) {
    if (typeof text !== 'string') { return { words: 0, characters: 0, tokens: 0 }; }
    var characters = text.length;
    var trimmed = text.trim();
    if (trimmed === '') { return { words: 0, characters: characters, tokens: 0 }; }
    var words = trimmed.split(/\s+/).length;
    var tokens = Math.round(words * 1.3);
    return { words: words, characters: characters, tokens: tokens };
  }

  function tokenVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.tokens) || data.tokens < 0) { return null; }
    var barPercent = (data.tokens / TOKEN_SCALE) * 100;
    if (barPercent < 0) { barPercent = 0; }
    if (barPercent > 100) { barPercent = 100; }
    return {
      barPercent: barPercent,
      text: 'About ' + data.tokens + ' tokens (estimate), ' + data.words + ' words, ' + data.characters + ' characters'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countTokens: countTokens, tokenVisual: tokenVisual };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="ai-token-counter"]');
    if (!root) { return; }
    var textInput = root.querySelector('#atc-text');
    var result = root.querySelector('#atc-result');
    var error = root.querySelector('#atc-error');
    var status = root.querySelector('#atc-status');
    var visualEmpty = root.querySelector('#atc-visual-empty');
    var visualContent = root.querySelector('#atc-visual-content');
    var visualText = root.querySelector('#atc-visual-text');
    var visualBar = root.querySelector('#atc-visual-bar');
    if (!textInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBar) { return; }
    var lastData = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        visualBar.style.width = '0%';
        return;
      }
      var visual = tokenVisual(data);
      if (!visual) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = visual.text;
      visualBar.style.width = visual.barPercent + '%';
    }

    function count() {
      error.textContent = '';
      status.textContent = '';
      var data = countTokens(textInput.value);
      lastData = data;
      if (data.words === 0) {
        result.textContent = 'Your text is empty. Enter some text to count it.';
        renderVisual(data);
        return;
      }
      result.textContent = 'About ' + data.tokens + ' tokens (estimate), ' + data.words + ' words, ' + data.characters + ' characters. The token number is an estimate, not a real tokenizer count.';
      renderVisual(data);
    }
    root.querySelector('#atc-count').addEventListener('click', count);

    function clearAll() {
      textInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastData = null;
      renderVisual(null);
      textInput.focus();
    }
    root.querySelector('#atc-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Escape') { clearAll(); }
    }
    textInput.addEventListener('keydown', onKey);

    root.querySelector('#atc-example').addEventListener('click', function () {
      textInput.value = 'The quick brown fox jumps over the lazy dog.';
      count();
    });
    root.querySelector('#atc-copy').addEventListener('click', function () {
      if (!lastData) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(tokenVisual(lastData).text, status, 'Result copied.');
    });
    root.querySelector('#atc-download').addEventListener('click', function () {
      if (!lastData) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(tokenVisual(lastData).text + '\n', 'ai-token-counter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
