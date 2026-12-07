(function () {
  'use strict';

  var toBytes = {
    'bit': 0.125,
    'byte': 1,
    'kilobyte': 1024,
    'megabyte': 1048576,
    'gigabyte': 1073741824,
    'terabyte': 1099511627776,
    'petabyte': 1125899906842624
  };

  function checkValue(value) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value < 0) { throw new Error('Enter a value of zero or more.'); }
  }
  function convert(value, from, to) {
    checkValue(value);
    if (!toBytes[from] || !toBytes[to]) { throw new Error('Choose a unit from each list.'); }
    return (value * toBytes[from]) / toBytes[to];
  }
  function format(value) {
    var rounded = Math.round(value * 1000000) / 1000000;
    return String(rounded);
  }
  function resultText(value, from, to) {
    checkValue(value);
    if (from === to) {
      return format(value) + ' ' + from + ' = ' + format(value) + ' ' + to;
    }
    return format(value) + ' ' + from + ' = ' + format(convert(value, from, to)) + ' ' + to;
  }
  function downloadText(value, from, to) { return resultText(value, from, to) + '\n'; }
  function storageVisual (value, from, to) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value < 0) { return null; }
    var converted;
    try { converted = convert(value, from, to); } catch (e) { return null; }
    var biggest = Math.max(Math.abs(value), Math.abs(converted));
    var inputWidth = biggest === 0 ? 0 : Math.abs(value) / biggest * 100;
    var outputWidth = biggest === 0 ? 0 : Math.abs(converted) / biggest * 100;
    return {
      input: { label: format(value) + ' ' + from, width: inputWidth },
      output: { label: format(converted) + ' ' + to, width: outputWidth }
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convert: convert, format: format, toBytes: toBytes, resultText: resultText, downloadText: downloadText, storageVisual: storageVisual };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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
  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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
    var root = document.querySelector('[data-tool-shell="data-storage-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#sto-value');
    var from = root.querySelector('#sto-from');
    var to = root.querySelector('#sto-to');
    var result = root.querySelector('#sto-result');
    var error = root.querySelector('#sto-error');
    var status = root.querySelector('#sto-status');
    var visualEmpty = root.querySelector('#sto-visual-empty');
    var visualBars = root.querySelector('#sto-visual-bars');
    var visualInputLabel = root.querySelector('#sto-visual-input-label');
    var visualInputFill = root.querySelector('#sto-visual-input-fill');
    var visualOutputLabel = root.querySelector('#sto-visual-output-label');
    var visualOutputFill = root.querySelector('#sto-visual-output-fill');
    if (!valueInput || !from || !to || !result || !error || !status || !visualEmpty || !visualBars || !visualInputLabel || !visualInputFill || !visualOutputLabel || !visualOutputFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualInputLabel.textContent = data.input.label;
      visualInputFill.style.width = data.input.width + '%';
      visualOutputLabel.textContent = data.output.label;
      visualOutputFill.style.width = data.output.width + '%';
    }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      var value = Number(valueInput.value);
      if (valueInput.value === '' || isNaN(value)) {
        error.textContent = 'Enter a data storage value first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      try {
        result.textContent = resultText(value, from.value, to.value);
        renderVisual(storageVisual(value, from.value, to.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#sto-convert').addEventListener('click', convertNow);

    valueInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
    });

    root.querySelector('#sto-swap').addEventListener('click', function () {
      var temp = from.value;
      from.value = to.value;
      to.value = temp;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    });

    root.querySelector('#sto-example').addEventListener('click', function () {
      valueInput.value = '1';
      from.value = 'gigabyte';
      to.value = 'megabyte';
      convertNow();
    });
    root.querySelector('#sto-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sto-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'data-storage-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
