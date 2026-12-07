(function () {
  'use strict';

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function checkSize(amount, name) {
    if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount) || amount <= 0) {
      throw new Error(name + ' must be more than zero.');
    }
  }

  // Returns the surface area and the volume of one solid shape.
  // first is the side of a cube or the radius of the other shapes.
  // second is the height, used only by a cylinder and a cone.
  function shapeMeasures(shape, first, second) {
    checkSize(first, 'The side or radius');
    var surfaceArea = 0;
    var volume = 0;
    if (shape === 'cube') {
      surfaceArea = 6 * first * first;
      volume = first * first * first;
    } else if (shape === 'sphere') {
      surfaceArea = 4 * Math.PI * first * first;
      volume = 4 / 3 * Math.PI * first * first * first;
    } else if (shape === 'cylinder') {
      checkSize(second, 'The height');
      surfaceArea = 2 * Math.PI * first * (first + second);
      volume = Math.PI * first * first * second;
    } else if (shape === 'cone') {
      checkSize(second, 'The height');
      var slant = Math.sqrt(first * first + second * second);
      surfaceArea = Math.PI * first * (first + slant);
      volume = Math.PI * first * first * second / 3;
    } else {
      throw new Error('Choose a shape first.');
    }
    return { surfaceArea: round2(surfaceArea), volume: round2(volume) };
  }

  function shapeName(shape) {
    if (shape === 'cube') { return 'cube'; }
    if (shape === 'sphere') { return 'sphere'; }
    if (shape === 'cylinder') { return 'cylinder'; }
    if (shape === 'cone') { return 'cone'; }
    return 'shape';
  }

  function resultText(shape, first, second) {
    var measures = shapeMeasures(shape, first, second);
    var text = 'A ' + shapeName(shape);
    if (shape === 'cube') {
      text += ' with side ' + first;
    } else if (shape === 'cylinder' || shape === 'cone') {
      text += ' with radius ' + first + ' and height ' + second;
    } else {
      text += ' with radius ' + first;
    }
    text += ' has surface area ' + measures.surfaceArea + ' and volume ' + measures.volume + '.';
    return text;
  }

  function shapeVisual(shape, first, second) {
    var measures;
    try { measures = shapeMeasures(shape, first, second); } catch (e) { return null; }
    var top = Math.max(measures.surfaceArea, measures.volume, 1);
    var bars = [];
    bars.push({ label: 'Surface area: ' + measures.surfaceArea, value: measures.surfaceArea, width: measures.surfaceArea / top * 100 });
    bars.push({ label: 'Volume: ' + measures.volume, value: measures.volume, width: measures.volume / top * 100 });
    return {
      bars: bars,
      text: 'Surface area ' + measures.surfaceArea + ', volume ' + measures.volume + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { shapeMeasures: shapeMeasures, resultText: resultText, shapeVisual: shapeVisual };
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
    var root = document.querySelector('[data-tool-shell="3d-surface-area-volume-calculator"]');
    if (!root) { return; }
    var shapeInput = root.querySelector('#sa-shape');
    var firstInput = root.querySelector('#sa-first');
    var secondInput = root.querySelector('#sa-second');
    var result = root.querySelector('#sa-result');
    var error = root.querySelector('#sa-error');
    var status = root.querySelector('#sa-status');
    var visualEmpty = root.querySelector('#sa-visual-empty');
    var visualContent = root.querySelector('#sa-visual-content');
    var visualText = root.querySelector('#sa-visual-text');
    var visualBars = root.querySelector('#sa-visual-bars');
    if (!shapeInput || !firstInput || !secondInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'sa-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'sa-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (firstInput.value.trim() === '') {
        error.textContent = 'Enter the side or radius first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var shape = shapeInput.value;
      var first = Number(firstInput.value);
      var second = secondInput.value.trim() === '' ? NaN : Number(secondInput.value);
      if (isNaN(first) || !isFinite(first) || first <= 0) {
        error.textContent = 'The side or radius must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if ((shape === 'cylinder' || shape === 'cone') && (isNaN(second) || !isFinite(second) || second <= 0)) {
        error.textContent = 'The height must be more than zero for a cylinder or a cone.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(shape, first, second); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(shapeVisual(shape, first, second));
    }

    function clearAll() {
      firstInput.value = '';
      secondInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      firstInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(firstInput);
    bindKeys(secondInput);

    root.querySelector('#sa-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sa-clear').addEventListener('click', clearAll);
    root.querySelector('#sa-example').addEventListener('click', function () {
      shapeInput.value = 'cube';
      firstInput.value = '3';
      secondInput.value = '';
      calculateNow();
    });
    root.querySelector('#sa-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sa-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', '3d-surface-area-volume-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
