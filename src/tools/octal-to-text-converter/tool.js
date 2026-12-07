(function () {
  'use strict';

  function octalToText(octalText) {
    if (typeof octalText !== 'string' || octalText.trim() === '') {
      throw new Error('Enter octal codes separated by spaces first.');
    }
    var codes = octalText.trim().split(/\s+/);
    var chars = [];
    var i;
    for (i = 0; i < codes.length; i = i + 1) {
      if (!/^[0-7]+$/.test(codes[i])) {
        throw new Error('Each octal code must use only the digits 0 to 7.');
      }
      chars.push(String.fromCharCode(parseInt(codes[i], 8)));
    }
    return chars.join('');
  }

  function resultText(octalText) {
    var plainText = octalToText(octalText);
    return 'Octal ' + octalText.trim() + ' = text ' + plainText + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { octalToText: octalToText, resultText: resultText };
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
    var root = document.querySelector('[data-tool-shell="octal-to-text-converter"]');
    if (!root) { return; }
    var inputText = root.querySelector('#ot-input');
    var result = root.querySelector('#ot-result');
    var error = root.querySelector('#ot-error');
    var status = root.querySelector('#ot-status');
    if (!inputText || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (inputText.value.trim() === '') {
        error.textContent = 'Enter octal codes first.';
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

    root.querySelector('#ot-convert').addEventListener('click', convertNow);
    root.querySelector('#ot-clear').addEventListener('click', clearAll);
    root.querySelector('#ot-example').addEventListener('click', function () {
      inputText.value = '101';
      convertNow();
    });
    root.querySelector('#ot-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ot-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'octal-to-text-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
