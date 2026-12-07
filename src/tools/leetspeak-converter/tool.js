(function () {
  'use strict';

  var MAP = { a: '4', A: '4', e: '3', E: '3', i: '1', I: '1', o: '0', O: '0', s: '5', S: '5', t: '7', T: '7' };

  function isLetter(ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z');
  }

  function leetText(text) {
    if (typeof text !== 'string') { throw new Error('Enter some text first.'); }
    var out = '';
    var i;
    var ch;
    for (i = 0; i < text.length; i = i + 1) {
      ch = text[i];
      if (MAP[ch]) { out += MAP[ch]; }
      else if ((ch === 'l' || ch === 'L') && (i === 0 || !isLetter(text[i - 1]))) { out += '1'; }
      else { out += ch; }
    }
    return out;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { leetText: leetText };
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
    var root = document.querySelector('[data-tool-shell="leetspeak-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#le-input');
    var result = root.querySelector('#le-result');
    var error = root.querySelector('#le-error');
    var status = root.querySelector('#le-status');
    if (!input || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Type some text first.';
        result.textContent = '';
        return;
      }
      result.textContent = leetText(input.value);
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

    root.querySelector('#le-convert').addEventListener('click', convertNow);
    root.querySelector('#le-clear').addEventListener('click', clearAll);
    root.querySelector('#le-example').addEventListener('click', function () {
      input.value = 'Hello';
      convertNow();
    });
    root.querySelector('#le-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#le-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'leetspeak-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
