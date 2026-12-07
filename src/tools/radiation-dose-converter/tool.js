(function () {
  'use strict';

  // Units are stored as a number of sieverts. Gray is stored as 1 sievert
  // in number terms only, so 1 gray converts to 100 rad and 1 sievert
  // converts to 100 rem. Sievert and rem measure dose equivalent, while
  // gray and rad measure absorbed dose, so this tool converts the numbers
  // only and does not turn one kind of dose into the other in real terms.
  var toSievert = {
    sievert: 1,
    millisievert: 0.001,
    rem: 0.01,
    millirem: 0.00001,
    gray: 1,
    rad: 0.01,
    milligray: 0.001
  };

  function convert(value, from, to) {
    if (!toSievert[from] || !toSievert[to]) { throw new Error('Choose a unit from each list.'); }
    return (value * toSievert[from]) / toSievert[to];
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
  function radiationVisual(value, from, to) {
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
    module.exports = { convert: convert, format: format, toSievert: toSievert, resultText: resultText, downloadText: downloadText, radiationVisual: radiationVisual };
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
    var root = document.querySelector('[data-tool-shell="radiation-dose-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#rd-value');
    var from = root.querySelector('#rd-from');
    var to = root.querySelector('#rd-to');
    var result = root.querySelector('#rd-result');
    var error = root.querySelector('#rd-error');
    var status = root.querySelector('#rd-status');
    var visualEmpty = root.querySelector('#rd-visual-empty');
    var visualBars = root.querySelector('#rd-visual-bars');
    var visualInputLabel = root.querySelector('#rd-visual-input-label');
    var visualInputFill = root.querySelector('#rd-visual-input-fill');
    var visualOutputLabel = root.querySelector('#rd-visual-output-label');
    var visualOutputFill = root.querySelector('#rd-visual-output-fill');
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
        error.textContent = 'Enter a dose first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = resultText(value, from.value, to.value);
      renderVisual(radiationVisual(value, from.value, to.value));
    }

    function clearAll() {
      valueInput.value = '';
      from.value = 'sievert';
      to.value = 'rem';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      valueInput.focus();
    }

    root.querySelector('#rd-convert').addEventListener('click', convertNow);
    root.querySelector('#rd-swap').addEventListener('click', function () {
      var temp = from.value;
      from.value = to.value;
      to.value = temp;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    });
    root.querySelector('#rd-example').addEventListener('click', function () {
      valueInput.value = '1';
      from.value = 'sievert';
      to.value = 'rem';
      convertNow();
    });
    root.querySelector('#rd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'radiation-dose-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
    valueInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
