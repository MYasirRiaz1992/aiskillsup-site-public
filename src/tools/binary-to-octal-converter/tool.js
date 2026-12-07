(function () {
  'use strict';

  function cleanBinary(value) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a binary number first.');
    }
    var cleaned = String(value).trim();
    if (!/^[01]+$/.test(cleaned)) {
      throw new Error('Enter a binary number using only 0 and 1.');
    }
    return cleaned;
  }

  // Binary 1010 equals octal 12 and decimal 10.
  function binaryToOctal(binary) {
    var cleaned = cleanBinary(binary);
    return parseInt(cleaned, 2).toString(8);
  }

  function binaryToDecimal(binary) {
    var cleaned = cleanBinary(binary);
    return parseInt(cleaned, 2);
  }

  function binaryOctalResultText(binary) {
    var cleaned = cleanBinary(binary);
    var octal = binaryToOctal(cleaned);
    var decimal = binaryToDecimal(cleaned);
    return 'Binary ' + cleaned + ' = octal ' + octal + '. The decimal value is ' + decimal + '. Group the binary digits in threes from the right, then read each group as one octal digit.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { binaryToOctal: binaryToOctal, binaryToDecimal: binaryToDecimal, binaryOctalResultText: binaryOctalResultText };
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
    var root = document.querySelector('[data-tool-shell="binary-to-octal-converter"]');
    if (!root) { return; }
    var binaryInput = root.querySelector('#bo-binary');
    var result = root.querySelector('#bo-result');
    var error = root.querySelector('#bo-error');
    var status = root.querySelector('#bo-status');
    var visualEmpty = root.querySelector('#bo-visual-empty');
    var visualContent = root.querySelector('#bo-visual-content');
    var visualText = root.querySelector('#bo-visual-text');
    if (!binaryInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var octal;
      var decimal;
      try {
        text = binaryOctalResultText(binaryInput.value);
        octal = binaryToOctal(binaryInput.value);
        decimal = binaryToDecimal(binaryInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual('Binary ' + cleanBinary(binaryInput.value) + ' has ' + cleanBinary(binaryInput.value).length + ' digits. Its decimal value is ' + decimal + ', and its octal value is ' + octal + '. Octal uses only the digits 0 to 7, so the result is shorter than the binary input.');
    }

    function clearAll() {
      binaryInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      binaryInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [binaryInput].forEach(bindKeys);

    root.querySelector('#bo-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bo-clear').addEventListener('click', clearAll);
    root.querySelector('#bo-example').addEventListener('click', function () {
      binaryInput.value = '1010';
      calculateNow();
    });
    root.querySelector('#bo-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bo-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'binary-to-octal-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
