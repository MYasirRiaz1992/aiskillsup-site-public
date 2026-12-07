(function () {
  'use strict';

  function decimalToOctal(decNum) {
    if (typeof decNum !== 'number' || isNaN(decNum) || !isFinite(decNum) || decNum < 0 || Math.floor(decNum) !== decNum) {
      throw new Error('Enter a whole decimal number of zero or more.');
    }
    return decNum.toString(8);
  }

  function resultText(decNum) {
    var octalText = decimalToOctal(decNum);
    return 'Decimal ' + decNum + ' = octal ' + octalText + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { decimalToOctal: decimalToOctal, resultText: resultText };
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
    var root = document.querySelector('[data-tool-shell="decimal-to-octal-converter"]');
    if (!root) { return; }
    var inputText = root.querySelector('#do-input');
    var result = root.querySelector('#do-result');
    var error = root.querySelector('#do-error');
    var status = root.querySelector('#do-status');
    if (!inputText || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (inputText.value.trim() === '') {
        error.textContent = 'Enter a decimal number first.';
        result.textContent = '';
        return;
      }
      var text = Number(inputText.value);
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

    root.querySelector('#do-convert').addEventListener('click', convertNow);
    root.querySelector('#do-clear').addEventListener('click', clearAll);
    root.querySelector('#do-example').addEventListener('click', function () {
      inputText.value = '511';
      convertNow();
    });
    root.querySelector('#do-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#do-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'decimal-to-octal-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
