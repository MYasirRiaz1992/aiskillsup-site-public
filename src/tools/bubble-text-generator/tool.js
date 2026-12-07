(function () {
  'use strict';

  var UPPER = 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ';
  var LOWER = 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ';
  var DIGITS = '⓪①②③④⑤⑥⑦⑧⑨';

  function bubbleText(text) {
    if (typeof text !== 'string') { throw new Error('Enter some text first.'); }
    var out = '';
    var i;
    var ch;
    var code;
    for (i = 0; i < text.length; i = i + 1) {
      ch = text[i];
      code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) { out += UPPER[code - 65]; }
      else if (code >= 97 && code <= 122) { out += LOWER[code - 97]; }
      else if (code >= 48 && code <= 57) { out += DIGITS[code - 48]; }
      else { out += ch; }
    }
    return out;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { bubbleText: bubbleText };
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
    var root = document.querySelector('[data-tool-shell="bubble-text-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#bu-input');
    var result = root.querySelector('#bu-result');
    var error = root.querySelector('#bu-error');
    var status = root.querySelector('#bu-status');
    if (!input || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Type some text first.';
        result.textContent = '';
        return;
      }
      result.textContent = bubbleText(input.value);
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

    root.querySelector('#bu-convert').addEventListener('click', convertNow);
    root.querySelector('#bu-clear').addEventListener('click', clearAll);
    root.querySelector('#bu-example').addEventListener('click', function () {
      input.value = 'Hi';
      convertNow();
    });
    root.querySelector('#bu-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bu-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bubble-text-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
