(function () {
  'use strict';

  function gcd(a, b) {
    var x = Math.abs(Math.floor(a));
    var y = Math.abs(Math.floor(b));
    if (x === 0 && y === 0) { throw new Error('Width and height cannot both be zero.'); }
    while (y !== 0) {
      var rest = x % y;
      x = y;
      y = rest;
    }
    return x;
  }

  function aspectRatio(width, height) {
    if (typeof width !== 'number' || isNaN(width) || !isFinite(width) || width <= 0) {
      throw new Error('Width must be more than zero.');
    }
    if (typeof height !== 'number' || isNaN(height) || !isFinite(height) || height <= 0) {
      throw new Error('Height must be more than zero.');
    }
    var wholeW = Math.round(width);
    var wholeH = Math.round(height);
    if (wholeW <= 0 || wholeH <= 0) {
      throw new Error('Width and height must be more than zero.');
    }
    var divisor = gcd(wholeW, wholeH);
    var ratioW = wholeW / divisor;
    var ratioH = wholeH / divisor;
    var decimal = Math.round(width / height * 100) / 100;
    return { ratioW: ratioW, ratioH: ratioH, text: ratioW + ':' + ratioH, decimal: decimal, width: width, height: height };
  }

  function resultText(width, height) {
    var ratio = aspectRatio(width, height);
    return 'An image of ' + width + ' by ' + height + ' pixels has an aspect ratio of ' + ratio.text + '.';
  }

  function ratioVisual(width, height) {
    var ratio;
    try { ratio = aspectRatio(width, height); } catch (e) { return null; }
    var bigger = Math.max(width, height);
    var bars = [];
    bars.push({ label: 'Width: ' + width + ' pixels', value: width, width: width / bigger * 100 });
    bars.push({ label: 'Height: ' + height + ' pixels', value: height, width: height / bigger * 100 });
    bars.push({ label: 'Ratio width part: ' + ratio.ratioW, value: ratio.ratioW, width: ratio.ratioW / (ratio.ratioW + ratio.ratioH) * 100 });
    bars.push({ label: 'Ratio height part: ' + ratio.ratioH, value: ratio.ratioH, width: ratio.ratioH / (ratio.ratioW + ratio.ratioH) * 100 });
    return {
      bars: bars,
      text: 'An image of ' + width + ' by ' + height + ' pixels has an aspect ratio of ' + ratio.text + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { gcd: gcd, aspectRatio: aspectRatio, resultText: resultText, ratioVisual: ratioVisual };
  }

  if (typeof document === 'undefined') { return; }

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
    var root = document.querySelector('[data-tool-shell="aspect-ratio-calculator-from-width-and-height"]');
    if (!root) { return; }
    var widthInput = root.querySelector('#arw-width');
    var heightInput = root.querySelector('#arw-height');
    var result = root.querySelector('#arw-result');
    var error = root.querySelector('#arw-error');
    var status = root.querySelector('#arw-status');
    var visualEmpty = root.querySelector('#arw-visual-empty');
    var visualContent = root.querySelector('#arw-visual-content');
    var visualText = root.querySelector('#arw-visual-text');
    var visualBars = root.querySelector('#arw-visual-bars');
    if (!widthInput || !heightInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'arw-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'arw-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (widthInput.value.trim() === '' || heightInput.value.trim() === '') {
        error.textContent = 'Enter the width and the height in pixels first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var width = Number(widthInput.value);
      var height = Number(heightInput.value);
      if (isNaN(width) || !isFinite(width) || width <= 0) {
        error.textContent = 'Width must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(height) || !isFinite(height) || height <= 0) {
        error.textContent = 'Height must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(width, height); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(ratioVisual(width, height));
    }

    function clearAll() {
      widthInput.value = '';
      heightInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      widthInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(widthInput);
    bindKeys(heightInput);

    root.querySelector('#arw-calculate').addEventListener('click', calculateNow);
    root.querySelector('#arw-clear').addEventListener('click', clearAll);
    root.querySelector('#arw-example').addEventListener('click', function () {
      widthInput.value = '1920';
      heightInput.value = '1080';
      calculateNow();
    });
    root.querySelector('#arw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#arw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'aspect-ratio-calculator-from-width-and-height-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
