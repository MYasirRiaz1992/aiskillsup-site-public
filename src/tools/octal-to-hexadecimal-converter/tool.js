(function () {
  'use strict';

  function octalToHex(octalText) {
    if (typeof octalText !== 'string' || !/^[0-7]+$/.test(octalText.trim())) {
      throw new Error('Enter an octal number using only the digits 0 to 7.');
    }
    return parseInt(octalText.trim(), 8).toString(16).toUpperCase();
  }

  function resultText(octalText) {
    var hexText = octalToHex(octalText);
    return 'Octal ' + octalText.trim() + ' = hex ' + hexText + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { octalToHex: octalToHex, resultText: resultText };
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
    var root = document.querySelector('[data-tool-shell="octal-to-hexadecimal-converter"]');
    if (!root) { return; }
    var inputText = root.querySelector('#oh-input');
    var result = root.querySelector('#oh-result');
    var error = root.querySelector('#oh-error');
    var status = root.querySelector('#oh-status');
    if (!inputText || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (inputText.value.trim() === '') {
        error.textContent = 'Enter an octal number first.';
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

    root.querySelector('#oh-convert').addEventListener('click', convertNow);
    root.querySelector('#oh-clear').addEventListener('click', clearAll);
    root.querySelector('#oh-example').addEventListener('click', function () {
      inputText.value = '777';
      convertNow();
    });
    root.querySelector('#oh-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#oh-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'octal-to-hexadecimal-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
