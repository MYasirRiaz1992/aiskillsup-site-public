(function () {
  'use strict';

  var EMOJI_LIST = [
    { emoji: '😀', name: 'grinning face' },
    { emoji: '😄', name: 'smiling face with smiling eyes' },
    { emoji: '😊', name: 'smiling face' },
    { emoji: '🙂', name: 'slightly smiling face' },
    { emoji: '😍', name: 'smiling face with heart eyes' },
    { emoji: '😂', name: 'face with tears of joy' },
    { emoji: '😉', name: 'winking face' },
    { emoji: '😎', name: 'smiling face with sunglasses' },
    { emoji: '🤔', name: 'thinking face' },
    { emoji: '😴', name: 'sleeping face' },
    { emoji: '😢', name: 'crying face' },
    { emoji: '😡', name: 'pouting face' },
    { emoji: '🥳', name: 'partying face' },
    { emoji: '😇', name: 'smiling face with halo' },
    { emoji: '🤗', name: 'hugging face' },
    { emoji: '😋', name: 'face savouring food' },
    { emoji: '🤩', name: 'star struck' },
    { emoji: '😜', name: 'winking face with tongue' },
    { emoji: '🤪', name: 'zany face' },
    { emoji: '😭', name: 'loudly crying face' },
    { emoji: '😅', name: 'grinning face with sweat' },
    { emoji: '🙃', name: 'upside down face' },
    { emoji: '😷', name: 'face with medical mask' },
    { emoji: '🤓', name: 'nerd face' },
    { emoji: '👍', name: 'thumbs up' },
    { emoji: '❤️', name: 'red heart' },
    { emoji: '🔥', name: 'fire' },
    { emoji: '⭐', name: 'star' },
    { emoji: '🎉', name: 'party popper' },
    { emoji: '👏', name: 'clapping hands' }
  ];

  function wordMatches(word, text) {
    if (word.indexOf(text) !== -1) { return true; }
    var stem = text;
    if (stem.length > 2 && stem.charAt(stem.length - 1) === 'e') {
      stem = stem.slice(0, stem.length - 1);
    }
    return word.indexOf(stem) === 0;
  }

  function searchEmojis(query) {
    var text = String(query === undefined || query === null ? '' : query).trim().toLowerCase();
    if (text === '') { return EMOJI_LIST.slice(); }
    var found = [];
    var i;
    var j;
    var words;
    for (i = 0; i < EMOJI_LIST.length; i++) {
      if (EMOJI_LIST[i].name.indexOf(text) !== -1) {
        found.push(EMOJI_LIST[i]);
        continue;
      }
      words = EMOJI_LIST[i].name.split(' ');
      for (j = 0; j < words.length; j++) {
        if (wordMatches(words[j], text)) {
          found.push(EMOJI_LIST[i]);
          break;
        }
      }
    }
    return found;
  }

  function pickedText(item) {
    return 'Picked emoji: ' + item.emoji + ' ' + item.name;
  }

  function searchText(found, query) {
    var lines = [];
    var i;
    var text = String(query === undefined || query === null ? '' : query).trim();
    if (text === '') {
      lines.push('All emojis: ' + found.length);
    } else {
      lines.push('Emojis matching "' + text + '": ' + found.length);
    }
    for (i = 0; i < found.length; i++) {
      lines.push(found[i].emoji + ' ' + found[i].name);
    }
    return lines.join('\n');
  }

  function chartRows(found) {
    return [{ label: 'Matching emojis', num: found.length }];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { searchEmojis: searchEmojis, pickedText: pickedText, searchText: searchText, chartRows: chartRows, EMOJI_LIST: EMOJI_LIST };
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
    var root = document.querySelector('[data-tool-shell="emoji-picker"]');
    if (!root) { return; }
    var search = root.querySelector('#ep-search');
    var result = root.querySelector('#ep-result');
    var error = root.querySelector('#ep-error');
    var status = root.querySelector('#ep-status');
    var chart = root.querySelector('#ep-chart');
    if (!result || !error || !status || !chart) { return; }

    function renderList(found) {
      var i;
      var btn;
      chart.textContent = '';
      for (i = 0; i < found.length; i++) {
        btn = document.createElement('button');
        btn.setAttribute('type', 'button');
        btn.setAttribute('class', 'ep-emoji-btn');
        btn.setAttribute('aria-label', found[i].name);
        btn.textContent = found[i].emoji + ' ' + found[i].name;
        btn.addEventListener('click', (function (item) {
          return function () {
            result.textContent = pickedText(item);
            error.textContent = '';
            copyText(item.emoji, status, 'Emoji copied: ' + item.emoji + ' ' + item.name);
          };
        })(found[i]));
        chart.appendChild(btn);
      }
    }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var found = searchEmojis(search.value);
      if (found.length === 0) {
        error.textContent = 'No emoji matches that search. Try another word.';
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = searchText(found, search.value);
      renderList(found);
      status.textContent = found.length + ' emoji found.';
    }

    function clearAll() {
      search.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderList(EMOJI_LIST);
      search.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    renderList(EMOJI_LIST);

    root.querySelector('#ep-calc').addEventListener('click', calcNow);
    root.querySelector('#ep-clear').addEventListener('click', clearAll);
    root.querySelector('#ep-example').addEventListener('click', function () {
      search.value = 'smile';
      calcNow();
    });
    root.querySelector('#ep-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ep-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'emoji-picker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
