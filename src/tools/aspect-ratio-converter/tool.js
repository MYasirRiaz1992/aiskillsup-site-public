(function () {
  'use strict';

  function roundNum(value) {
    return Math.round(value * 100) / 100;
  }

  function formatNum(value) {
    var rounded = roundNum(value);
    if (rounded === Math.floor(rounded)) { return String(rounded); }
    return String(rounded);
  }

  function ratioHeight(ratioW, ratioH, width) {
    if (typeof ratioW !== 'number' || isNaN(ratioW) || ratioW <= 0) {
      throw new Error('Ratio width must be more than zero.');
    }
    if (typeof ratioH !== 'number' || isNaN(ratioH) || ratioH <= 0) {
      throw new Error('Ratio height must be more than zero.');
    }
    if (typeof width !== 'number' || isNaN(width) || width <= 0) {
      throw new Error('Width must be more than zero.');
    }
    return roundNum(width * ratioH / ratioW);
  }

  function ratioWidth(ratioW, ratioH, height) {
    if (typeof ratioW !== 'number' || isNaN(ratioW) || ratioW <= 0) {
      throw new Error('Ratio width must be more than zero.');
    }
    if (typeof ratioH !== 'number' || isNaN(ratioH) || ratioH <= 0) {
      throw new Error('Ratio height must be more than zero.');
    }
    if (typeof height !== 'number' || isNaN(height) || height <= 0) {
      throw new Error('Height must be more than zero.');
    }
    return roundNum(height * ratioW / ratioH);
  }

  function convertRatio(ratioW, ratioH, knownWidth, knownHeight) {
    if (typeof knownWidth === 'number' && !isNaN(knownWidth) && knownWidth > 0) {
      var height = ratioHeight(ratioW, ratioH, knownWidth);
      return { width: roundNum(knownWidth), height: height, fromWidth: true };
    }
    if (typeof knownHeight === 'number' && !isNaN(knownHeight) && knownHeight > 0) {
      var width = ratioWidth(ratioW, ratioH, knownHeight);
      return { width: width, height: roundNum(knownHeight), fromWidth: false };
    }
    throw new Error('Enter a width or a height in pixels.');
  }

  function resultText(ratioW, ratioH, knownWidth, knownHeight) {
    var size = convertRatio(ratioW, ratioH, knownWidth, knownHeight);
    return 'A ' + formatNum(ratioW) + ':' + formatNum(ratioH) + ' ratio at a width of ' + formatNum(size.width) + ' pixels gives a height of ' + formatNum(size.height) + ' pixels.';
  }

  function ratioVisual(ratioW, ratioH, knownWidth, knownHeight) {
    var size;
    try { size = convertRatio(ratioW, ratioH, knownWidth, knownHeight); } catch (e) { return null; }
    var bigger = Math.max(size.width, size.height);
    var bars = [];
    bars.push({ label: 'Width: ' + formatNum(size.width) + ' pixels', value: size.width, width: size.width / bigger * 100 });
    bars.push({ label: 'Height: ' + formatNum(size.height) + ' pixels', value: size.height, width: size.height / bigger * 100 });
    return {
      bars: bars,
      text: 'A ' + formatNum(ratioW) + ':' + formatNum(ratioH) + ' ratio gives ' + formatNum(size.width) + ' by ' + formatNum(size.height) + ' pixels.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ratioHeight: ratioHeight, ratioWidth: ratioWidth, convertRatio: convertRatio, resultText: resultText, ratioVisual: ratioVisual };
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
    var root = document.querySelector('[data-tool-shell="aspect-ratio-converter"]');
    if (!root) { return; }
    var ratioWInput = root.querySelector('#arc-ratio-width');
    var ratioHInput = root.querySelector('#arc-ratio-height');
    var widthInput = root.querySelector('#arc-known-width');
    var heightInput = root.querySelector('#arc-known-height');
    var result = root.querySelector('#arc-result');
    var error = root.querySelector('#arc-error');
    var status = root.querySelector('#arc-status');
    var visualEmpty = root.querySelector('#arc-visual-empty');
    var visualContent = root.querySelector('#arc-visual-content');
    var visualText = root.querySelector('#arc-visual-text');
    var visualBars = root.querySelector('#arc-visual-bars');
    if (!ratioWInput || !ratioHInput || !widthInput || !heightInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'arc-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'arc-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readNum(input) {
      if (input.value.trim() === '') { return null; }
      var n = Number(input.value);
      if (isNaN(n) || !isFinite(n)) { return NaN; }
      return n;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (ratioWInput.value.trim() === '' || ratioHInput.value.trim() === '') {
        error.textContent = 'Enter the ratio width and the ratio height first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var ratioW = Number(ratioWInput.value);
      var ratioH = Number(ratioHInput.value);
      var knownWidth = readNum(widthInput);
      var knownHeight = readNum(heightInput);
      if (isNaN(ratioW) || !isFinite(ratioW) || ratioW <= 0) {
        error.textContent = 'Ratio width must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(ratioH) || !isFinite(ratioH) || ratioH <= 0) {
        error.textContent = 'Ratio height must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if ((knownWidth === null || isNaN(knownWidth)) && (knownHeight === null || isNaN(knownHeight))) {
        error.textContent = 'Enter a width or a height in pixels.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if ((knownWidth !== null && !isNaN(knownWidth) && knownWidth <= 0) || (knownHeight !== null && !isNaN(knownHeight) && knownHeight <= 0)) {
        error.textContent = 'Width and height must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(ratioW, ratioH, knownWidth, knownHeight); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(ratioVisual(ratioW, ratioH, knownWidth, knownHeight));
    }

    function clearAll() {
      ratioWInput.value = '';
      ratioHInput.value = '';
      widthInput.value = '';
      heightInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      ratioWInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(ratioWInput);
    bindKeys(ratioHInput);
    bindKeys(widthInput);
    bindKeys(heightInput);

    root.querySelector('#arc-calculate').addEventListener('click', calculateNow);
    root.querySelector('#arc-clear').addEventListener('click', clearAll);
    root.querySelector('#arc-example').addEventListener('click', function () {
      ratioWInput.value = '16';
      ratioHInput.value = '9';
      widthInput.value = '1920';
      heightInput.value = '';
      calculateNow();
    });
    root.querySelector('#arc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#arc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'aspect-ratio-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
