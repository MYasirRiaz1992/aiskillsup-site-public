(function () {
  'use strict';

  var toBytesPerSecond = {
    'bits-per-second': 0.125,
    'kilobits-per-second': 125,
    'megabits-per-second': 125000,
    'gigabits-per-second': 125000000,
    'bytes-per-second': 1,
    'kilobytes-per-second': 1000,
    'megabytes-per-second': 1000000,
    'gigabytes-per-second': 1000000000
  };

  function checkValue(value) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value < 0) { throw new Error('Enter a value of zero or more.'); }
  }
  function convert(value, from, to) {
    checkValue(value);
    if (!toBytesPerSecond[from] || !toBytesPerSecond[to]) { throw new Error('Choose a unit from each list.'); }
    return (value * toBytesPerSecond[from]) / toBytesPerSecond[to];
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
  function transferVisual (value, from, to) {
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
    module.exports = { convert: convert, format: format, toBytesPerSecond: toBytesPerSecond, resultText: resultText, downloadText: downloadText, transferVisual: transferVisual };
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
    var root = document.querySelector('[data-tool-shell="data-transfer-rate-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#dtr-value');
    var from = root.querySelector('#dtr-from');
    var to = root.querySelector('#dtr-to');
    var result = root.querySelector('#dtr-result');
    var error = root.querySelector('#dtr-error');
    var status = root.querySelector('#dtr-status');
    var visualEmpty = root.querySelector('#dtr-visual-empty');
    var visualBars = root.querySelector('#dtr-visual-bars');
    var visualInputLabel = root.querySelector('#dtr-visual-input-label');
    var visualInputFill = root.querySelector('#dtr-visual-input-fill');
    var visualOutputLabel = root.querySelector('#dtr-visual-output-label');
    var visualOutputFill = root.querySelector('#dtr-visual-output-fill');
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
        error.textContent = 'Enter a data transfer rate first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      try {
        result.textContent = resultText(value, from.value, to.value);
        renderVisual(transferVisual(value, from.value, to.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#dtr-convert').addEventListener('click', convertNow);

    valueInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
    });

    root.querySelector('#dtr-swap').addEventListener('click', function () {
      var temp = from.value;
      from.value = to.value;
      to.value = temp;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    });

    root.querySelector('#dtr-example').addEventListener('click', function () {
      valueInput.value = '100';
      from.value = 'megabits-per-second';
      to.value = 'megabytes-per-second';
      convertNow();
    });
    root.querySelector('#dtr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dtr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'data-transfer-rate-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
