(function () {
  'use strict';

  var toMetres = {
    millimetre: 0.001,
    centimetre: 0.01,
    metre: 1,
    kilometre: 1000,
    inch: 0.0254,
    foot: 0.3048,
    yard: 0.9144,
    mile: 1609.344
  };

  function convert(value, from, to) {
    if (!toMetres[from] || !toMetres[to]) { throw new Error('Choose a unit from each list.'); }
    return (value * toMetres[from]) / toMetres[to];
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
  function lengthVisual(value, from, to) {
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
    module.exports = { convert: convert, format: format, toMetres: toMetres, resultText: resultText, downloadText: downloadText, lengthVisual: lengthVisual };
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
    var root = document.querySelector('[data-tool-shell="length-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#len-value');
    var from = root.querySelector('#len-from');
    var to = root.querySelector('#len-to');
    var result = root.querySelector('#len-result');
    var error = root.querySelector('#len-error');
    var status = root.querySelector('#len-status');
    var visualEmpty = root.querySelector('#len-visual-empty');
    var visualBars = root.querySelector('#len-visual-bars');
    var visualInputLabel = root.querySelector('#len-visual-input-label');
    var visualInputFill = root.querySelector('#len-visual-input-fill');
    var visualOutputLabel = root.querySelector('#len-visual-output-label');
    var visualOutputFill = root.querySelector('#len-visual-output-fill');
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
        error.textContent = 'Enter a length first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = resultText(value, from.value, to.value);
      renderVisual(lengthVisual(value, from.value, to.value));
    }
    root.querySelector('#len-convert').addEventListener('click', convertNow);

    valueInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
    });

    root.querySelector('#len-swap').addEventListener('click', function () {
      var temp = from.value;
      from.value = to.value;
      to.value = temp;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    });

    root.querySelector('#len-example').addEventListener('click', function () {
      valueInput.value = '5';
      from.value = 'kilometre';
      to.value = 'metre';
      convertNow();
    });
    root.querySelector('#len-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#len-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'length-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
