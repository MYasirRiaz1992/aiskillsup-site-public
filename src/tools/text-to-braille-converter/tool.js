(function () {
  'use strict';

  var LETTERS = {
    a: '⠁', b: '⠃', c: '⠉', d: '⠙', e: '⠑', f: '⠋', g: '⠛', h: '⠓',
    i: '⠊', j: '⠚', k: '⠅', l: '⠇', m: '⠍', n: '⠝', o: '⠕', p: '⠏',
    q: '⠟', r: '⠗', s: '⠎', t: '⠞', u: '⠥', v: '⠧', w: '⠺', x: '⠭',
    y: '⠽', z: '⠵'
  };

  var DIGITS = {
    '1': '⠁', '2': '⠃', '3': '⠉', '4': '⠙', '5': '⠑',
    '6': '⠋', '7': '⠛', '8': '⠓', '9': '⠊', '0': '⠚'
  };

  var MARKS = {
    '.': '⠲', ',': '⠂', '?': '⠦', '!': '⠖', "'": '⠄',
    '-': '⠤', ':': '⠒', ';': '⠆'
  };

  var CAPITAL_SIGN = '⠠';
  var NUMBER_SIGN = '⠼';

  function textToBraille(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Type some text first.');
    }
    var out = '';
    var inNumber = false;
    var i;
    var ch;
    var lower;
    for (i = 0; i < text.length; i = i + 1) {
      ch = text[i];
      if (ch >= '0' && ch <= '9') {
        if (!inNumber) {
          out += NUMBER_SIGN;
          inNumber = true;
        }
        out += DIGITS[ch];
        continue;
      }
      inNumber = false;
      lower = ch.toLowerCase();
      if (LETTERS[lower]) {
        if (ch !== lower) {
          out += CAPITAL_SIGN;
        }
        out += LETTERS[lower];
        continue;
      }
      if (MARKS[ch]) {
        out += MARKS[ch];
        continue;
      }
      out += ch;
    }
    return out;
  }

  function resultText(text) {
    return textToBraille(text);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { textToBraille: textToBraille, resultText: resultText };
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
    var root = document.querySelector('[data-tool-shell="text-to-braille-converter"]');
    if (!root) { return; }
    var textInput = root.querySelector('#br-text');
    var result = root.querySelector('#br-result');
    var error = root.querySelector('#br-error');
    var status = root.querySelector('#br-status');
    if (!textInput || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (textInput.value.trim() === '') {
        error.textContent = 'Type some text first.';
        result.textContent = '';
        return;
      }
      var text;
      try { text = resultText(textInput.value); } catch (e) {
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

    root.querySelector('#br-convert').addEventListener('click', convertNow);
    root.querySelector('#br-clear').addEventListener('click', clearAll);
    root.querySelector('#br-example').addEventListener('click', function () {
      textInput.value = 'Hello';
      convertNow();
    });
    root.querySelector('#br-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#br-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'text-to-braille-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
