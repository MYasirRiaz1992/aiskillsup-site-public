(function () {
  'use strict';

  function gcd(a, b) {
    var x = Math.abs(Math.floor(Number(a) || 0));
    var y = Math.abs(Math.floor(Number(b) || 0));
    while (y) {
      var t = y;
      y = x % y;
      x = t;
    }
    return x;
  }

  function parsePositive(value) {
    if (value === null || value === undefined || value === '') { return null; }
    var n = Number(value);
    if (!isFinite(n) || n <= 0) { return null; }
    return n;
  }

  function simplifyRatio(width, height) {
    var w = parsePositive(width);
    var h = parsePositive(height);
    if (w === null || h === null) { return null; }
    var g = gcd(w, h);
    if (g === 0) { return null; }
    return { width: Math.floor(w) / g, height: Math.floor(h) / g };
  }

  function heightFromWidth(width, ratioWidth, ratioHeight) {
    var w = parsePositive(width);
    var rw = parsePositive(ratioWidth);
    var rh = parsePositive(ratioHeight);
    if (w === null || rw === null || rh === null) { return null; }
    return w * rh / rw;
  }

  function widthFromHeight(height, ratioWidth, ratioHeight) {
    var h = parsePositive(height);
    var rw = parsePositive(ratioWidth);
    var rh = parsePositive(ratioHeight);
    if (h === null || rw === null || rh === null) { return null; }
    return h * rw / rh;
  }

  function formatNumber(n) {
    return String(Math.round(n * 1000) / 1000);
  }

  function resultSummary(width, height, ratio, missingHeight, missingWidth) {
    var parts = [];
    if (ratio) {
      parts.push('The aspect ratio of ' + width + ' by ' + height + ' is ' + ratio.width + ' by ' + ratio.height + '.');
    }
    if (missingHeight !== null && missingHeight !== undefined) {
      parts.push('A width of ' + width + ' with a ratio of ' + ratio.width + ' by ' + ratio.height + ' needs a height of ' + formatNumber(missingHeight) + '.');
    }
    if (missingWidth !== null && missingWidth !== undefined) {
      parts.push('A height of ' + height + ' with a ratio of ' + ratio.width + ' by ' + ratio.height + ' needs a width of ' + formatNumber(missingWidth) + '.');
    }
    return parts.join(' ');
  }

  function visualData(width, height, ratioWidth, ratioHeight) {
    var biggest = Math.max(width, height, 1);
    return {
      bars: [
        { label: 'Width', value: width, percent: width / biggest * 100 },
        { label: 'Height', value: height, percent: height / biggest * 100 },
        { label: 'Ratio width', value: ratioWidth, percent: Math.min(ratioWidth / Math.max(ratioWidth, ratioHeight, 1) * 100, 100) },
        { label: 'Ratio height', value: ratioHeight, percent: Math.min(ratioHeight / Math.max(ratioWidth, ratioHeight, 1) * 100, 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gcd: gcd, parsePositive: parsePositive, simplifyRatio: simplifyRatio, heightFromWidth: heightFromWidth, widthFromHeight: widthFromHeight, formatNumber: formatNumber, resultSummary: resultSummary, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="aspect-ratio-calculator"]');
    if (!root) { return; }
    var widthInput = root.querySelector('#aspect-ratio-calculator-width');
    var heightInput = root.querySelector('#aspect-ratio-calculator-height');
    var ratioWidthInput = root.querySelector('#aspect-ratio-calculator-ratio-width');
    var ratioHeightInput = root.querySelector('#aspect-ratio-calculator-ratio-height');
    var result = root.querySelector('#aspect-ratio-calculator-result');
    var status = root.querySelector('#aspect-ratio-calculator-status');
    var visual = root.querySelector('#aspect-ratio-calculator-visual');
    if (!widthInput || !result) { return; }

    var lastSummary = '';
    var lastWidth = 0;
    var lastHeight = 0;
    var lastRatioWidth = 0;
    var lastRatioHeight = 0;

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!lastSummary) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Enter numbers to see the result.';
        visual.appendChild(emptyLine);
        return;
      }
      var data = visualData(lastWidth, lastHeight, lastRatioWidth, lastRatioHeight);
      for (var i = 0; i < data.bars.length; i++) {
        var bar = data.bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label + ': ' + bar.value;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'aspect-ratio-calculator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'aspect-ratio-calculator-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function calculate() {
      var width = parsePositive(widthInput.value);
      var height = parsePositive(heightInput.value);
      var ratioWidth = parsePositive(ratioWidthInput.value);
      var ratioHeight = parsePositive(ratioHeightInput.value);
      var ratio = null;
      var missingHeight = null;
      var missingWidth = null;
      if (width !== null && height !== null) {
        ratio = simplifyRatio(width, height);
      }
      if (ratio === null && width !== null && ratioWidth !== null && ratioHeight !== null) {
        ratio = { width: ratioWidth, height: ratioHeight };
        missingHeight = heightFromWidth(width, ratioWidth, ratioHeight);
      } else if (ratio !== null && width !== null && ratioWidth !== null && ratioHeight !== null) {
        missingHeight = heightFromWidth(width, ratioWidth, ratioHeight);
      }
      if (ratio !== null && height !== null && ratioWidth !== null && ratioHeight !== null && width === null) {
        missingWidth = widthFromHeight(height, ratioWidth, ratioHeight);
      }
      if (ratio === null && width === null && height !== null && ratioWidth !== null && ratioHeight !== null) {
        ratio = { width: ratioWidth, height: ratioHeight };
        missingWidth = widthFromHeight(height, ratioWidth, ratioHeight);
      }
      if (ratio === null) {
        result.textContent = 'Enter numbers more than zero. Give a width and a height to find the ratio, or a width and a ratio to find the height.';
        if (status) { status.textContent = ''; }
        lastSummary = '';
        renderVisual();
        return;
      }
      lastWidth = width || 0;
      lastHeight = height || 0;
      lastRatioWidth = ratio.width;
      lastRatioHeight = ratio.height;
      if (missingHeight !== null && height === null) {
        lastHeight = missingHeight;
      }
      if (missingWidth !== null && width === null) {
        lastWidth = missingWidth;
      }
      lastSummary = resultSummary(width || lastWidth, height || lastHeight, ratio, missingHeight, missingWidth) + ' The numbers stay in the browser.';
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadSample() {
      widthInput.value = '1920';
      heightInput.value = '1080';
      ratioWidthInput.value = '16';
      ratioHeightInput.value = '9';
      calculate();
      if (status) { status.textContent = 'Example loaded. 1920 by 1080 is 16 by 9.'; }
    }

    function clearAll() {
      widthInput.value = '';
      heightInput.value = '';
      ratioWidthInput.value = '';
      ratioHeightInput.value = '';
      lastSummary = '';
      lastWidth = 0;
      lastHeight = 0;
      lastRatioWidth = 0;
      lastRatioHeight = 0;
      result.textContent = 'Enter a width and a height to find the aspect ratio, or a width and a ratio to find the height.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    root.querySelector('#aspect-ratio-calculator-example').addEventListener('click', loadSample);

    root.querySelector('#aspect-ratio-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#aspect-ratio-calculator-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Enter numbers first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'aspect-ratio-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#aspect-ratio-calculator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    var calcButton = root.querySelector('#aspect-ratio-calculator-calculate');
    if (calcButton) { calcButton.addEventListener('click', calculate); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
