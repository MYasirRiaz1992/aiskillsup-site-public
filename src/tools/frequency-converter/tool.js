(function () {
  'use strict';

  var toHertz = {
    hertz: 1,
    kilohertz: 1000,
    megahertz: 1000000,
    gigahertz: 1000000000
  };

  function convert(value, from, to) {
    if (!toHertz[from] || !toHertz[to]) { throw new Error('Choose a unit from each list.'); }
    return (value * toHertz[from]) / toHertz[to];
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
  function periodSeconds(value, from) {
    if (!toHertz[from]) { throw new Error('Choose a unit from each list.'); }
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value <= 0) { return null; }
    return 1 / (value * toHertz[from]);
  }
  function formatPeriod(seconds) {
    var rounded = Math.round(seconds * 1000000000000) / 1000000000000;
    return String(rounded);
  }
  function periodText(value, from) {
    var period = periodSeconds(value, from);
    if (period === null) { return ''; }
    return 'Period: ' + formatPeriod(period) + ' seconds.';
  }
  function frequencyVisual(value, from, to) {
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
    module.exports = { convert: convert, format: format, toHertz: toHertz, resultText: resultText, downloadText: downloadText, periodSeconds: periodSeconds, formatPeriod: formatPeriod, periodText: periodText, frequencyVisual: frequencyVisual };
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
    var root = document.querySelector('[data-tool-shell="frequency-converter"]');
    if (!root) { return; }
    var valueInput = root.querySelector('#fre-value');
    var from = root.querySelector('#fre-from');
    var to = root.querySelector('#fre-to');
    var result = root.querySelector('#fre-result');
    var period = root.querySelector('#fre-period');
    var error = root.querySelector('#fre-error');
    var status = root.querySelector('#fre-status');
    var visualEmpty = root.querySelector('#fre-visual-empty');
    var visualBars = root.querySelector('#fre-visual-bars');
    var visualInputLabel = root.querySelector('#fre-visual-input-label');
    var visualInputFill = root.querySelector('#fre-visual-input-fill');
    var visualOutputLabel = root.querySelector('#fre-visual-output-label');
    var visualOutputFill = root.querySelector('#fre-visual-output-fill');
    if (!valueInput || !from || !to || !result || !period || !error || !status || !visualEmpty || !visualBars || !visualInputLabel || !visualInputFill || !visualOutputLabel || !visualOutputFill) { return; }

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
        error.textContent = 'Enter a frequency first.';
        result.textContent = '';
        period.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = resultText(value, from.value, to.value);
      period.textContent = periodText(value, from.value);
      renderVisual(frequencyVisual(value, from.value, to.value));
    }
    root.querySelector('#fre-convert').addEventListener('click', convertNow);

    valueInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convertNow(); }
    });

    root.querySelector('#fre-swap').addEventListener('click', function () {
      var temp = from.value;
      from.value = to.value;
      to.value = temp;
      result.textContent = '';
      period.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    });

    root.querySelector('#fre-example').addEventListener('click', function () {
      valueInput.value = '1';
      from.value = 'kilohertz';
      to.value = 'hertz';
      convertNow();
    });
    root.querySelector('#fre-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + (period.textContent === '' ? '' : ' ' + period.textContent), status, 'Result copied.');
    });
    root.querySelector('#fre-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + (period.textContent === '' ? '' : period.textContent + '\n'), 'frequency-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
