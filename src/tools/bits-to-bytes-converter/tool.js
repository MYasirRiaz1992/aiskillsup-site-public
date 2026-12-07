(function () {
  'use strict';

  function roundNum(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function readNumber(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    if (num < 0) {
      throw new Error(label + ' must not be negative.');
    }
    return num;
  }

  // Convert with 1024 based units. 8 bits equal 1 byte and
  // 1024 bytes equal 1 kilobyte.
  function convertDataSize(value, fromUnit) {
    var num = readNumber(value, 'Value');
    var bytes;
    if (fromUnit === 'bits') {
      bytes = num / 8;
    } else if (fromUnit === 'bytes') {
      bytes = num;
    } else if (fromUnit === 'kb') {
      bytes = num * 1024;
    } else if (fromUnit === 'mb') {
      bytes = num * 1024 * 1024;
    } else if (fromUnit === 'gb') {
      bytes = num * 1024 * 1024 * 1024;
    } else {
      throw new Error('Choose a unit to convert from.');
    }
    return {
      bits: roundNum(bytes * 8),
      bytes: roundNum(bytes),
      kilobytes: roundNum(bytes / 1024),
      megabytes: roundNum(bytes / 1024 / 1024),
      gigabytes: roundNum(bytes / 1024 / 1024 / 1024)
    };
  }

  function bitsResultText(value, fromUnit) {
    var c = convertDataSize(value, fromUnit);
    return c.bits + ' bits = ' + c.bytes + ' bytes = ' + c.kilobytes + ' kilobytes = ' + c.megabytes + ' megabytes = ' + c.gigabytes + ' gigabytes. 8 bits equal 1 byte and 1024 bytes equal 1 kilobyte.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertDataSize: convertDataSize, bitsResultText: bitsResultText };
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
    var root = document.querySelector('[data-tool-shell="bits-to-bytes-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#bb-value');
    var fromInput = root.querySelector('#bb-from');
    var result = root.querySelector('#bb-result');
    var error = root.querySelector('#bb-error');
    var status = root.querySelector('#bb-status');
    var visualEmpty = root.querySelector('#bb-visual-empty');
    var visualContent = root.querySelector('#bb-visual-content');
    var visualText = root.querySelector('#bb-visual-text');
    if (!valueInput || !fromInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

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
      var c;
      try {
        text = bitsResultText(valueInput.value, fromInput.value);
        c = convertDataSize(valueInput.value, fromInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual('Your value equals ' + c.bytes + ' bytes and ' + c.bits + ' bits. Each step up divides by 1024, except bits to bytes which divides by 8. So ' + c.kilobytes + ' kilobytes is the same size in the next larger unit.');
    }

    function clearAll() {
      valueInput.value = '';
      fromInput.value = 'bits';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      valueInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [valueInput, fromInput].forEach(bindKeys);

    root.querySelector('#bb-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bb-clear').addEventListener('click', clearAll);
    root.querySelector('#bb-example').addEventListener('click', function () {
      valueInput.value = '8';
      fromInput.value = 'bits';
      calculateNow();
    });
    root.querySelector('#bb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bits-to-bytes-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
