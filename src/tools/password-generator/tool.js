(function () {
  'use strict';

  var CHARSETS = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    digits: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{};:,.<>?'
  };
  var SET_LABELS = { upper: 'upper', lower: 'lower', digits: 'digits', symbols: 'symbols' };

  function defaultRandomValues(count) {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      var bytes = new Uint8Array(count);
      crypto.getRandomValues(bytes);
      return bytes;
    }
    throw new Error('This browser does not support secure random numbers.');
  }

  function generatePassword(length, options, randomValues) {
    if (typeof length !== 'number' || isNaN(length) || Math.floor(length) !== length || length < 1 || length > 128) {
      throw new Error('Length must be a whole number from 1 to 128.');
    }
    var sets = [];
    if (options.upper) { sets.push(CHARSETS.upper); }
    if (options.lower) { sets.push(CHARSETS.lower); }
    if (options.digits) { sets.push(CHARSETS.digits); }
    if (options.symbols) { sets.push(CHARSETS.symbols); }
    if (sets.length === 0) {
      throw new Error('Choose at least one character set.');
    }
    if (length < sets.length) {
      throw new Error('Length must be at least the number of character sets chosen.');
    }
    var random = randomValues || defaultRandomValues;
    var all = sets.join('');
    var bytes = random(length * 2);
    var chars = [];
    var i;
    for (i = 0; i < sets.length; i++) {
      chars.push(sets[i][bytes[i] % sets[i].length]);
    }
    for (i = sets.length; i < length; i++) {
      chars.push(all[bytes[i] % all.length]);
    }
    for (i = chars.length - 1; i > 0; i--) {
      var j = bytes[length + i] % (i + 1);
      var temp = chars[i];
      chars[i] = chars[j];
      chars[j] = temp;
    }
    return chars.join('');
  }

  function usedSetNames(options) {
    var names = [];
    if (options.upper) { names.push(SET_LABELS.upper); }
    if (options.lower) { names.push(SET_LABELS.lower); }
    if (options.digits) { names.push(SET_LABELS.digits); }
    if (options.symbols) { names.push(SET_LABELS.symbols); }
    return names;
  }

  function passwordStrength(length, setCount) {
    var score = 0;
    if (length >= 20) { score += 50; }
    else if (length >= 16) { score += 45; }
    else if (length >= 12) { score += 35; }
    else if (length >= 8) { score += 25; }
    else { score += length * 3; }
    score += setCount * 12;
    if (score > 100) { score = 100; }
    return score;
  }

  function passwordVisual(length, options) {
    var names = usedSetNames(options);
    if (names.length === 0) { return null; }
    var score = passwordStrength(length, names.length);
    var text = 'Length ' + length + ', uses ' + names.join(', ');
    return { score: score, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CHARSETS: CHARSETS, generatePassword: generatePassword, passwordStrength: passwordStrength, passwordVisual: passwordVisual, usedSetNames: usedSetNames };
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
    var root = document.querySelector('[data-tool-shell="password-generator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#pw-length');
    var upper = root.querySelector('#pw-upper');
    var lower = root.querySelector('#pw-lower');
    var digits = root.querySelector('#pw-digits');
    var symbols = root.querySelector('#pw-symbols');
    var result = root.querySelector('#pw-result');
    var error = root.querySelector('#pw-error');
    var status = root.querySelector('#pw-status');
    var visualEmpty = root.querySelector('#pw-visual-empty');
    var visualContent = root.querySelector('#pw-visual-content');
    var visualText = root.querySelector('#pw-visual-text');
    var visualFill = root.querySelector('#pw-visual-fill');
    var visualScore = root.querySelector('#pw-visual-score');
    if (!lengthInput || !upper || !lower || !digits || !symbols || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualFill || !visualScore) { return; }

    function options() {
      return { upper: upper.checked, lower: lower.checked, digits: digits.checked, symbols: symbols.checked };
    }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      visualFill.style.width = data.score + '%';
      visualScore.textContent = 'Strength: ' + data.score + ' out of 100';
    }

    function generate() {
      error.textContent = '';
      status.textContent = '';
      var length = Number(lengthInput.value);
      if (lengthInput.value.trim() === '' || isNaN(length) || Math.floor(length) !== length || length < 4 || length > 128) {
        error.textContent = 'Length must be a whole number from 4 to 128.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var opts = options();
      if (!opts.upper && !opts.lower && !opts.digits && !opts.symbols) {
        error.textContent = 'Tick at least one character set.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var password;
      try {
        password = generatePassword(length, opts);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = password;
      renderVisual(passwordVisual(length, opts));
    }
    root.querySelector('#pw-generate').addEventListener('click', generate);

    function clearAll() {
      lengthInput.value = '16';
      upper.checked = true;
      lower.checked = true;
      digits.checked = true;
      symbols.checked = true;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      lengthInput.focus();
    }
    root.querySelector('#pw-clear').addEventListener('click', clearAll);

    lengthInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); generate(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pw-example').addEventListener('click', function () {
      lengthInput.value = '16';
      upper.checked = true;
      lower.checked = true;
      digits.checked = true;
      symbols.checked = true;
      generate();
    });
    root.querySelector('#pw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'password-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
