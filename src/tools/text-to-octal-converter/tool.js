(function () {
  'use strict';

  function textToOctal(plainText) {
    if (typeof plainText !== 'string' || plainText === '') {
      throw new Error('Enter some text first.');
    }
    var parts = [];
    var i;
    for (i = 0; i < plainText.length; i = i + 1) {
      parts.push(plainText.charCodeAt(i).toString(8));
    }
    return parts.join(' ');
  }

  function resultText(plainText) {
    var octalText = textToOctal(plainText);
    return 'Text ' + plainText + ' = octal ' + octalText + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { textToOctal: textToOctal, resultText: resultText };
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
    var root = document.querySelector('[data-tool-shell="text-to-octal-converter"]');
    if (!root) { return; }
    var inputText = root.querySelector('#to-input');
    var result = root.querySelector('#to-result');
    var error = root.querySelector('#to-error');
    var status = root.querySelector('#to-status');
    if (!inputText || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (inputText.value.trim() === '') {
        error.textContent = 'Enter some text first.';
        result.textContent = '';
        return;
      }
      var text = inputText.value;
      try { text = resultText(text); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = text;
    }

    function clearAll() {
      inputText.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      inputText.focus();
    }

    inputText.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#to-convert').addEventListener('click', convertNow);
    root.querySelector('#to-clear').addEventListener('click', clearAll);
    root.querySelector('#to-example').addEventListener('click', function () {
      inputText.value = 'A';
      convertNow();
    });
    root.querySelector('#to-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#to-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'text-to-octal-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
