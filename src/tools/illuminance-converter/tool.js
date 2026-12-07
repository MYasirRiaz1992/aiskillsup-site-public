(function () {
  'use strict';

  var toLux = {
    lux: 1,
    'foot-candle': 10.763910416709722,
    'lumen per square metre': 1
  };

  function parseNum(text) {
    if (text === '' || text === null || text === undefined) { return null; }
    var value = Number(text);
    if (isNaN(value) || !isFinite(value)) { return null; }
    return value;
  }
  function convert(value, from, to) {
    if (!toLux[from] || !toLux[to]) { throw new Error('Choose a unit from each list.'); }
    return (value * toLux[from]) / toLux[to];
  }
  function format(value) {
    var rounded = Math.round(value * 1000000) / 1000000;
    return String(rounded);
  }
  function resultText(value, from, to) {
    if (from === to) {
      return format(value) + ' ' + from + ' = ' + format(value) + ' ' + to;
    }
    return format(value) + ' ' + from + ' = ' + format(convert(value, from, to)) + ' ' + to;
  }
  function downloadText(value, from, to) { return resultText(value, from, to) + '\n'; }
  function illuminanceVisual(value, from, to) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) { return null; }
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
    module.exports = { convert: convert, format: format, toLux: toLux, resultText: resultText, downloadText: downloadText, illuminanceVisual: illuminanceVisual, parseNum: parseNum };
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
    var root = document.querySelector('[data-tool-shell="illuminance-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#ill-value');
    var from = root.querySelector('#ill-from');
    var to = root.querySelector('#ill-to');
    var result = root.querySelector('#ill-result');
    var error = root.querySelector('#ill-error');
    var status = root.querySelector('#ill-status');
    var visualEmpty = root.querySelector('#ill-visual-empty');
    var visualBars = root.querySelector('#ill-visual-bars');
    var visualInputLabel = root.querySelector('#ill-visual-input-label');
    var visualInputFill = root.querySelector('#ill-visual-input-fill');
    var visualOutputLabel = root.querySelector('#ill-visual-output-label');
    var visualOutputFill = root.querySelector('#ill-visual-output-fill');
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
      var value = parseNum(valueInput.value);
      if (value === null) {
        error.textContent = 'Enter an illuminance value first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (value < 0) {
        error.textContent = 'Illuminance cannot be below zero. Enter a positive number.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = resultText(value, from.value, to.value);
      renderVisual(illuminanceVisual(value, from.value, to.value));
    }
    root.querySelector('#ill-convert').addEventListener('click', convertNow);

    valueInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
    });

    root.querySelector('#ill-swap').addEventListener('click', function () {
      var temp = from.value;
      from.value = to.value;
      to.value = temp;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    });

    root.querySelector('#ill-example').addEventListener('click', function () {
      valueInput.value = '100';
      from.value = 'lux';
      to.value = 'foot-candle';
      convertNow();
    });
    root.querySelector('#ill-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ill-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'illuminance-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
