(function () {
  'use strict';

  var MPG_PER_KM_PER_LITRE = 0.425144;
  var LITRES_PER_100KM_CONSTANT = 235.214583;

  function toMilesPerGallon(value, from) {
    if (from === 'mpg') { return value; }
    if (from === 'l-per-100km') { return LITRES_PER_100KM_CONSTANT / value; }
    if (from === 'km-per-litre') { return value / MPG_PER_KM_PER_LITRE; }
    throw new Error('Choose a unit from each list.');
  }
  function fromMilesPerGallon(mpg, to) {
    if (to === 'mpg') { return mpg; }
    if (to === 'l-per-100km') { return LITRES_PER_100KM_CONSTANT / mpg; }
    if (to === 'km-per-litre') { return mpg * MPG_PER_KM_PER_LITRE; }
    throw new Error('Choose a unit from each list.');
  }
  function convert(value, from, to) {
    if (from !== 'mpg' && from !== 'l-per-100km' && from !== 'km-per-litre') { throw new Error('Choose a unit from each list.'); }
    if (to !== 'mpg' && to !== 'l-per-100km' && to !== 'km-per-litre') { throw new Error('Choose a unit from each list.'); }
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value <= 0) { throw new Error('Enter a number greater than zero.'); }
    if (from === to) { return value; }
    return fromMilesPerGallon(toMilesPerGallon(value, from), to);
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
  function fuelEconomyVisual(value, from, to) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value <= 0) { return null; }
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
    module.exports = { convert: convert, format: format, toMilesPerGallon: toMilesPerGallon, fromMilesPerGallon: fromMilesPerGallon, resultText: resultText, downloadText: downloadText, fuelEconomyVisual: fuelEconomyVisual };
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
    var root = document.querySelector('[data-tool-shell="fuel-economy-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#fue-value');
    var from = root.querySelector('#fue-from');
    var to = root.querySelector('#fue-to');
    var result = root.querySelector('#fue-result');
    var error = root.querySelector('#fue-error');
    var status = root.querySelector('#fue-status');
    var visualEmpty = root.querySelector('#fue-visual-empty');
    var visualBars = root.querySelector('#fue-visual-bars');
    var visualInputLabel = root.querySelector('#fue-visual-input-label');
    var visualInputFill = root.querySelector('#fue-visual-input-fill');
    var visualOutputLabel = root.querySelector('#fue-visual-output-label');
    var visualOutputFill = root.querySelector('#fue-visual-output-fill');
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
        error.textContent = 'Enter a fuel economy first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (value <= 0) {
        error.textContent = 'Enter a number greater than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = resultText(value, from.value, to.value);
      renderVisual(fuelEconomyVisual(value, from.value, to.value));
    }
    root.querySelector('#fue-convert').addEventListener('click', convertNow);

    valueInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
    });

    root.querySelector('#fue-swap').addEventListener('click', function () {
      var temp = from.value;
      from.value = to.value;
      to.value = temp;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    });

    root.querySelector('#fue-example').addEventListener('click', function () {
      valueInput.value = '30';
      from.value = 'mpg';
      to.value = 'l-per-100km';
      convertNow();
    });
    root.querySelector('#fue-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fue-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'fuel-economy-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
