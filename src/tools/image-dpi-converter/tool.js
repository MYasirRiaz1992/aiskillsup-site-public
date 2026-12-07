(function () {
  'use strict';

  function parsePositive(value) {
    if (value === null || value === undefined || value === '') { return null; }
    var n = Number(value);
    if (!isFinite(n) || n <= 0) { return null; }
    return n;
  }

  function inchesFromPixels(pixels, dpi) {
    var p = parsePositive(pixels);
    var d = parsePositive(dpi);
    if (p === null || d === null) { return null; }
    return p / d;
  }

  function cmFromInches(inches) {
    var n = Number(inches);
    if (!isFinite(n)) { return null; }
    return n * 2.54;
  }

  function formatNumber(n) {
    return String(Math.round(n * 1000) / 1000);
  }

  function printSize(widthPixels, heightPixels, dpi) {
    var wIn = inchesFromPixels(widthPixels, dpi);
    var hIn = inchesFromPixels(heightPixels, dpi);
    if (wIn === null || hIn === null) { return null; }
    return { widthInches: wIn, heightInches: hIn, widthCm: cmFromInches(wIn), heightCm: cmFromInches(hIn) };
  }

  function resultSummary(widthPixels, heightPixels, dpi, size) {
    return 'At ' + dpi + ' DPI, a picture of ' + widthPixels + ' by ' + heightPixels + ' pixels prints at ' + formatNumber(size.widthInches) + ' by ' + formatNumber(size.heightInches) + ' inches, which is ' + formatNumber(size.widthCm) + ' by ' + formatNumber(size.heightCm) + ' centimetres. The numbers stay in the browser.';
  }

  function visualData(widthPixels, heightPixels, dpi) {
    var biggest = Math.max(widthPixels, heightPixels, 1);
    return {
      bars: [
        { label: 'Width in pixels', value: widthPixels, percent: widthPixels / biggest * 100 },
        { label: 'Height in pixels', value: heightPixels, percent: heightPixels / biggest * 100 },
        { label: 'DPI', value: dpi, percent: Math.min(dpi, 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parsePositive: parsePositive, inchesFromPixels: inchesFromPixels, cmFromInches: cmFromInches, formatNumber: formatNumber, printSize: printSize, resultSummary: resultSummary, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="image-dpi-converter"]');
    if (!root) { return; }
    var widthInput = root.querySelector('#image-dpi-converter-width');
    var heightInput = root.querySelector('#image-dpi-converter-height');
    var dpiInput = root.querySelector('#image-dpi-converter-dpi');
    var result = root.querySelector('#image-dpi-converter-result');
    var status = root.querySelector('#image-dpi-converter-status');
    var visual = root.querySelector('#image-dpi-converter-visual');
    if (!widthInput || !result) { return; }

    var lastSummary = '';
    var lastWidth = 0;
    var lastHeight = 0;
    var lastDpi = 0;

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!lastSummary) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Enter numbers to see the result.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(lastWidth, lastHeight, lastDpi);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'image-dpi-converter-visual-track';
        var fill = document.createElement('div');
        fill.className = 'image-dpi-converter-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function calculate() {
      var width = parsePositive(widthInput.value);
      var height = parsePositive(heightInput.value);
      var dpi = parsePositive(dpiInput.value);
      if (width === null || height === null || dpi === null) {
        result.textContent = 'Enter a width, a height and a DPI value. All three numbers must be more than zero.';
        if (status) { status.textContent = ''; }
        lastSummary = '';
        renderVisual();
        return;
      }
      var size = printSize(width, height, dpi);
      if (size === null) {
        result.textContent = 'The print size could not be worked out. Check the numbers and try again.';
        lastSummary = '';
        renderVisual();
        return;
      }
      lastWidth = width;
      lastHeight = height;
      lastDpi = dpi;
      lastSummary = resultSummary(width, height, dpi, size);
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadSample() {
      widthInput.value = '1920';
      heightInput.value = '1080';
      dpiInput.value = '300';
      calculate();
      if (status) { status.textContent = 'Example loaded. 1920 by 1080 pixels at 300 DPI prints at 6.4 by 3.6 inches.'; }
    }

    function clearAll() {
      widthInput.value = '';
      heightInput.value = '';
      dpiInput.value = '';
      lastSummary = '';
      lastWidth = 0;
      lastHeight = 0;
      lastDpi = 0;
      result.textContent = 'Enter a width and height in pixels and a DPI value to see the print size.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    root.querySelector('#image-dpi-converter-example').addEventListener('click', loadSample);

    root.querySelector('#image-dpi-converter-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#image-dpi-converter-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Enter numbers first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'print-size-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#image-dpi-converter-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    var calcButton = root.querySelector('#image-dpi-converter-calculate');
    if (calcButton) { calcButton.addEventListener('click', calculate); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
