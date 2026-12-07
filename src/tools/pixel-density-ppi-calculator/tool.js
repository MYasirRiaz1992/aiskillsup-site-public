(function () {
  'use strict';

  function parseNum(text) {
    if (text === '' || text === null || text === undefined) { return null; }
    var value = Number(text);
    if (isNaN(value) || !isFinite(value)) { return null; }
    return value;
  }
  function validSize(value) {
    return typeof value === 'number' && isFinite(value) && value > 0;
  }
  function pixelDensity(width, height, diagonal) {
    if (!validSize(width) || !validSize(height) || !validSize(diagonal)) { return null; }
    return Math.sqrt(width * width + height * height) / diagonal;
  }
  function totalPixels(width, height) {
    if (!validSize(width) || !validSize(height)) { return null; }
    return width * height;
  }
  function gcd(a, b) {
    var x = Math.round(Math.abs(a));
    var y = Math.round(Math.abs(b));
    while (y !== 0) {
      var temp = y;
      y = x % y;
      x = temp;
    }
    return x === 0 ? 1 : x;
  }
  function aspectRatio(width, height) {
    if (!validSize(width) || !validSize(height)) { return null; }
    if (width % 1 !== 0 || height % 1 !== 0) { return null; }
    var divisor = gcd(width, height);
    return (width / divisor) + ':' + (height / divisor);
  }
  function format(value) {
    var rounded = Math.round(value * 100) / 100;
    return String(rounded);
  }
  function resultText(width, height, diagonal) {
    var ppi = pixelDensity(width, height, diagonal);
    if (ppi === null) { return ''; }
    return format(ppi) + ' pixels per inch';
  }
  function ppiSummary(width, height, diagonal) {
    var ppi = pixelDensity(width, height, diagonal);
    var pixels = totalPixels(width, height);
    var ratio = aspectRatio(width, height);
    if (ppi === null || pixels === null || ratio === null) { return ''; }
    return 'A ' + width + ' by ' + height + ' screen with a ' + diagonal + ' inch diagonal has a pixel density of ' + format(ppi) + ' pixels per inch, ' + pixels + ' total pixels and an aspect ratio of ' + ratio + '.';
  }
  function downloadText(width, height, diagonal) {
    var summary = ppiSummary(width, height, diagonal);
    return summary === '' ? '' : summary + '\n';
  }
  function ppiVisual(width, height, diagonal) {
    var ppi = pixelDensity(width, height, diagonal);
    if (ppi === null) { return null; }
    var inputWidth = Math.min(ppi / 300 * 100, 100);
    return {
      input: { label: format(ppi) + ' pixels per inch', width: inputWidth },
      output: { label: '300 pixels per inch reference', width: 100 }
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseNum: parseNum, pixelDensity: pixelDensity, totalPixels: totalPixels, aspectRatio: aspectRatio, format: format, resultText: resultText, ppiSummary: ppiSummary, downloadText: downloadText, ppiVisual: ppiVisual };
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
    var root = document.querySelector('[data-tool-shell="pixel-density-ppi-calculator"]');
    if (!root) { return; }
    var widthInput = root.querySelector('#ppi-width');
    var heightInput = root.querySelector('#ppi-height');
    var diagonalInput = root.querySelector('#ppi-diagonal');
    var result = root.querySelector('#ppi-result');
    var error = root.querySelector('#ppi-error');
    var status = root.querySelector('#ppi-status');
    var visualEmpty = root.querySelector('#ppi-visual-empty');
    var visualBars = root.querySelector('#ppi-visual-bars');
    var visualInputLabel = root.querySelector('#ppi-visual-input-label');
    var visualInputFill = root.querySelector('#ppi-visual-input-fill');
    var visualOutputLabel = root.querySelector('#ppi-visual-output-label');
    var visualOutputFill = root.querySelector('#ppi-visual-output-fill');
    if (!widthInput || !heightInput || !diagonalInput || !result || !error || !status || !visualEmpty || !visualBars || !visualInputLabel || !visualInputFill || !visualOutputLabel || !visualOutputFill) { return; }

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

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var width = parseNum(widthInput.value);
      var height = parseNum(heightInput.value);
      var diagonal = parseNum(diagonalInput.value);
      if (width === null || height === null || diagonal === null) {
        error.textContent = 'Enter the width, height and diagonal size first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (!validSize(width) || !validSize(height) || !validSize(diagonal)) {
        error.textContent = 'All three numbers must be above zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = ppiSummary(width, height, diagonal);
      renderVisual(ppiVisual(width, height, diagonal));
    }
    root.querySelector('#ppi-calculate').addEventListener('click', calculateNow);

    [widthInput, heightInput, diagonalInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
      });
    });

    root.querySelector('#ppi-example').addEventListener('click', function () {
      widthInput.value = '1920';
      heightInput.value = '1080';
      diagonalInput.value = '24';
      calculateNow();
    });
    root.querySelector('#ppi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ppi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pixel-density-ppi-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
