(function () {
  'use strict';

  var ABOVE = [
    '̀', '́', '̂', '̃', '̄', '̅', '̆', '̇', '̈', '̉', '̊', '̋', '̌', '̍', '̎', '̏',
    '̐', '̑', '̒', '̓', '̔', '̕', '̽', '͏', '͐', '͑', '͒', '͓', '͔', '͕',
    '͖', '͗', '͘', '͙', '͚', '͛', '͜', '͝', '͞', '͟', '͠', '͡', '͢', 'ͣ',
    'ͤ', 'ͥ', 'ͦ', 'ͧ', 'ͨ', 'ͩ', 'ͪ', 'ͫ', 'ͬ', 'ͭ', 'ͮ', 'ͯ'
  ];

  var BELOW = [
    '̖', '̗', '̘', '̙', '̚', '̛', '̜', '̝', '̞', '̟', '̠', '̡', '̢', '̣',
    '̤', '̥', '̦', '̧', '̨', '̩', '̪', '̫', '̬', '̭', '̮', '̯', '̰', '̱',
    '̲', '̳', 'ͅ'
  ];

  var THROUGH = ['̴', '̵', '̶', '̷', '̸', '̻'];

  var LEVELS = {
    light: { above: 1, below: 0, through: 0 },
    medium: { above: 2, below: 1, through: 1 },
    heavy: { above: 3, below: 2, through: 1 }
  };

  function seededRandom(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pickMarks(rng, marks, count) {
    var out = '';
    var i;
    for (i = 0; i < count; i = i + 1) {
      out += marks[Math.floor(rng() * marks.length)];
    }
    return out;
  }

  function zalgoText(text, seed, level) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Type some text first.');
    }
    var cleanSeed = typeof seed === 'number' && isFinite(seed) ? Math.floor(seed) : 7;
    var counts = LEVELS[level] || LEVELS.medium;
    var rng = seededRandom(cleanSeed);
    var out = '';
    var i;
    var ch;
    for (i = 0; i < text.length; i = i + 1) {
      ch = text[i];
      out += ch;
      if (ch === ' ' || ch === '\n' || ch === '\t') { continue; }
      out += pickMarks(rng, ABOVE, counts.above);
      out += pickMarks(rng, BELOW, counts.below);
      out += pickMarks(rng, THROUGH, counts.through);
    }
    return out;
  }

  function resultText(text, seed, level) {
    return zalgoText(text, seed, level);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { zalgoText: zalgoText, resultText: resultText };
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
    var root = document.querySelector('[data-tool-shell="zalgo-text-generator"]');
    if (!root) { return; }
    var textInput = root.querySelector('#zg-text');
    var levelSelect = root.querySelector('#zg-level');
    var seedInput = root.querySelector('#zg-seed');
    var result = root.querySelector('#zg-result');
    var error = root.querySelector('#zg-error');
    var status = root.querySelector('#zg-status');
    if (!textInput || !levelSelect || !seedInput || !result || !error || !status) { return; }

    function generateNow() {
      error.textContent = '';
      status.textContent = '';
      if (textInput.value.trim() === '') {
        error.textContent = 'Type some text first.';
        result.textContent = '';
        return;
      }
      var seed = seedInput.value.trim() === '' ? 7 : Number(seedInput.value);
      var text;
      try { text = resultText(textInput.value, seed, levelSelect.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = text;
    }

    function clearAll() {
      textInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      textInput.focus();
    }

    textInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#zg-generate').addEventListener('click', generateNow);
    root.querySelector('#zg-clear').addEventListener('click', clearAll);
    root.querySelector('#zg-example').addEventListener('click', function () {
      textInput.value = 'Hi';
      levelSelect.value = 'medium';
      seedInput.value = '7';
      generateNow();
    });
    root.querySelector('#zg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#zg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'zalgo-text-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
