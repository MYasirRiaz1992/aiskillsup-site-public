(function () {
  'use strict';

  var WORDS = [
    'bat', 'cat', 'chat', 'fat', 'flat', 'hat', 'mat', 'pat', 'rat', 'sat',
    'ball', 'call', 'fall', 'hall', 'small', 'tall', 'wall',
    'day', 'play', 'say', 'stay', 'way',
    'dog', 'fog', 'log',
    'light', 'night', 'right', 'bright', 'flight',
    'book', 'cook', 'look', 'took',
    'cake', 'lake', 'make', 'take', 'snake',
    'rain', 'pain', 'train', 'again',
    'star', 'car', 'far', 'bar',
    'sun', 'fun', 'run',
    'tree', 'free', 'see', 'bee', 'three',
    'moon', 'soon', 'noon',
    'blue', 'true', 'glue',
    'red', 'bed', 'said',
    'sing', 'ring', 'king', 'thing',
    'love', 'dove', 'above',
    'time', 'rhyme', 'climb',
    'sea', 'tea', 'key',
    'home', 'roam', 'foam',
    'fast', 'last', 'past',
    'green', 'seen', 'queen',
    'cold', 'gold', 'old', 'bold',
    'fire', 'higher', 'tire',
    'smile', 'while', 'file',
    'jump', 'bump', 'pump',
    'song', 'long', 'strong'
  ];

  function rhymeKey(word) {
    var vowels = 'aeiou';
    var i;
    for (i = word.length - 1; i >= 0; i = i - 1) {
      if (vowels.indexOf(word[i]) !== -1) {
        return word.slice(i);
      }
    }
    if (word.length >= 2) { return word.slice(word.length - 2); }
    return word;
  }

  function findRhymes(word) {
    if (typeof word !== 'string' || word.trim() === '') {
      throw new Error('Type a word first.');
    }
    var clean = word.trim().toLowerCase();
    if (/[^a-z]/.test(clean)) {
      throw new Error('Type one word with letters only.');
    }
    var key = rhymeKey(clean);
    var out = [];
    var i;
    for (i = 0; i < WORDS.length; i = i + 1) {
      if (WORDS[i] !== clean && rhymeKey(WORDS[i]) === key) {
        out.push(WORDS[i]);
      }
    }
    out.sort();
    return out;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { findRhymes: findRhymes, rhymeKey: rhymeKey, wordList: WORDS };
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
    var root = document.querySelector('[data-tool-shell="rhyme-finder"]');
    if (!root) { return; }
    var input = root.querySelector('#rf-input');
    var result = root.querySelector('#rf-result');
    var error = root.querySelector('#rf-error');
    var status = root.querySelector('#rf-status');
    if (!input || !result || !error || !status) { return; }

    function findNow() {
      error.textContent = '';
      status.textContent = '';
      var clean = input.value.trim();
      if (clean === '') {
        error.textContent = 'Type a word first.';
        result.textContent = '';
        return;
      }
      var rhymes;
      try {
        rhymes = findRhymes(clean);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      if (rhymes.length === 0) {
        result.textContent = 'No rhymes found for "' + clean.toLowerCase() + '" in the built in list. Try a common word like cat or day.';
        return;
      }
      result.textContent = 'Words that rhyme with "' + clean.toLowerCase() + '": ' + rhymes.join(', ') + '.';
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

    root.querySelector('#rf-find').addEventListener('click', findNow);
    root.querySelector('#rf-clear').addEventListener('click', clearAll);
    root.querySelector('#rf-example').addEventListener('click', function () {
      input.value = 'cat';
      findNow();
    });
    root.querySelector('#rf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'rhyme-finder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
