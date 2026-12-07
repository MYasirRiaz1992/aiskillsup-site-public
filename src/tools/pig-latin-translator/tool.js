(function () {
  'use strict';

  var VOWELS = 'aeiou';

  function isVowel(ch) {
    return VOWELS.indexOf(ch) !== -1;
  }

  function pigLatinWord(word) {
    if (typeof word !== 'string' || word === '') { return word; }
    var capital = word[0] >= 'A' && word[0] <= 'Z';
    var lower = word.toLowerCase();
    var out;
    var cut;
    var i;
    if (isVowel(lower[0])) {
      out = lower + 'way';
    } else {
      cut = -1;
      for (i = 0; i < lower.length; i = i + 1) {
        if (isVowel(lower[i])) { cut = i; break; }
      }
      if (cut === -1) {
        out = lower + 'ay';
      } else {
        if (cut > 0 && lower[cut - 1] === 'q' && lower[cut] === 'u') { cut = cut + 1; }
        out = lower.slice(cut) + lower.slice(0, cut) + 'ay';
      }
    }
    if (capital) { out = out[0].toUpperCase() + out.slice(1); }
    return out;
  }

  function pigLatinText(text) {
    if (typeof text !== 'string') { throw new Error('Enter some text first.'); }
    return text.replace(/[A-Za-z]+/g, function (word) { return pigLatinWord(word); });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { pigLatinWord: pigLatinWord, pigLatinText: pigLatinText };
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
    var root = document.querySelector('[data-tool-shell="pig-latin-translator"]');
    if (!root) { return; }
    var input = root.querySelector('#pi-input');
    var result = root.querySelector('#pi-result');
    var error = root.querySelector('#pi-error');
    var status = root.querySelector('#pi-status');
    if (!input || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Type some text first.';
        result.textContent = '';
        return;
      }
      result.textContent = pigLatinText(input.value);
    }

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pi-convert').addEventListener('click', convertNow);
    root.querySelector('#pi-clear').addEventListener('click', clearAll);
    root.querySelector('#pi-example').addEventListener('click', function () {
      input.value = 'hello';
      convertNow();
    });
    root.querySelector('#pi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pig-latin-translator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
