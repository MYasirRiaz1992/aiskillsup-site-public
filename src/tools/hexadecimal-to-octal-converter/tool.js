(function () {
  'use strict';

  function hexToOctal(hexText) {
    if (typeof hexText !== 'string' || !/^[0-9a-fA-F]+$/.test(hexText.trim())) {
      throw new Error('Enter a hex number using only the digits 0 to 9 and the letters A to F.');
    }
    return parseInt(hexText.trim(), 16).toString(8);
  }

  function resultText(hexText) {
    var octalText = hexToOctal(hexText);
    return 'Hex ' + hexText.trim().toUpperCase() + ' = octal ' + octalText + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hexToOctal: hexToOctal, resultText: resultText };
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
    var root = document.querySelector('[data-tool-shell="hexadecimal-to-octal-converter"]');
    if (!root) { return; }
    var inputText = root.querySelector('#ho-input');
    var result = root.querySelector('#ho-result');
    var error = root.querySelector('#ho-error');
    var status = root.querySelector('#ho-status');
    if (!inputText || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (inputText.value.trim() === '') {
        error.textContent = 'Enter a hex number first.';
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

    root.querySelector('#ho-convert').addEventListener('click', convertNow);
    root.querySelector('#ho-clear').addEventListener('click', clearAll);
    root.querySelector('#ho-example').addEventListener('click', function () {
      inputText.value = '1FF';
      convertNow();
    });
    root.querySelector('#ho-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ho-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'hexadecimal-to-octal-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
