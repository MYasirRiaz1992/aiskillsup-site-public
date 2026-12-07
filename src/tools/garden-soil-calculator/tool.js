(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function formatNum(value) {
    var rounded = Math.round(value * 100) / 100;
    return rounded.toFixed(2);
  }

  function checkNum(value, message) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value) || value <= 0) {
      throw new Error(message);
    }
  }
  function soilCubicFeet(length, width, depth) {
    checkNum(length, 'Length must be more than zero.');
    checkNum(width, 'Width must be more than zero.');
    checkNum(depth, 'Depth must be more than zero.');
    return length * width * depth;
  }

  function soilCubicYards(length, width, depth) {
    return soilCubicFeet(length, width, depth) / 27;
  }

  function resultText(length, width, depth) {
    var feet = soilCubicFeet(length, width, depth);
    var yards = soilCubicYards(length, width, depth);
    return 'Soil needed ' + formatNum(feet) + ' cubic feet, which is ' + formatNum(yards) + ' cubic yards.';
  }

  function gardenVisual(length, width, depth) {
    var feet, yards;
    try { feet = soilCubicFeet(length, width, depth); yards = soilCubicYards(length, width, depth); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Cubic feet: ' + formatNum(feet), value: feet, width: 100 });
    bars.push({ label: 'Cubic yards: ' + formatNum(yards), value: yards, width: feet === 0 ? 0 : yards / feet * 100 });
    return { bars: bars, text: 'Soil needed ' + formatNum(feet) + ' cubic feet, which is ' + formatNum(yards) + ' cubic yards.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, formatNum: formatNum, soilCubicFeet: soilCubicFeet, soilCubicYards: soilCubicYards, resultText: resultText, gardenVisual: gardenVisual };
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
    var root = document.querySelector('[data-tool-shell="garden-soil-calculator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#gs-length');
    var widthInput = root.querySelector('#gs-width');
    var depthInput = root.querySelector('#gs-depth');
    var result = root.querySelector('#gs-result');
    var error = root.querySelector('#gs-error');
    var status = root.querySelector('#gs-status');
    var visualEmpty = root.querySelector('#gs-visual-empty');
    var visualContent = root.querySelector('#gs-visual-content');
    var visualText = root.querySelector('#gs-visual-text');
    var visualBars = root.querySelector('#gs-visual-bars');
    if (!lengthInput || !widthInput || !depthInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'gs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'gs-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (lengthInput.value.trim() === '' || widthInput.value.trim() === '' || depthInput.value.trim() === '') {
        error.textContent = 'Enter the length, width and depth first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(Number(lengthInput.value), Number(widthInput.value), Number(depthInput.value)); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(gardenVisual(Number(lengthInput.value), Number(widthInput.value), Number(depthInput.value)));
    }

    function clearAll() {
      lengthInput.value = '';
      widthInput.value = '';
      depthInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      lengthInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(lengthInput);
    bindKeys(widthInput);
    bindKeys(depthInput);

    root.querySelector('#gs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#gs-clear').addEventListener('click', clearAll);
    root.querySelector('#gs-example').addEventListener('click', function () {
      lengthInput.value = '10';
      widthInput.value = '4';
      depthInput.value = '0.5';
      calculateNow();
    });
    root.querySelector('#gs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'gs-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
