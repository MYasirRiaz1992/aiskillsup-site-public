(function () {
  'use strict';

  function roundTwo(n) {
    return Math.round(n * 100) / 100;
  }

  function formatNumber(n) {
    var rounded = roundTwo(n);
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    var out = parts.join('.');
    if (out.indexOf('.') !== -1) {
      while (out.charAt(out.length - 1) === '0') { out = out.slice(0, -1); }
      if (out.charAt(out.length - 1) === '.') { out = out.slice(0, -1); }
    }
    return out;
  }

  // Works out area and perimeter from the measurements a shape needs. The
  // triangle is treated as a right triangle, with the base and height as the
  // two short sides, so its third side follows from those two numbers.
  function shapeCalc(shape, first, second) {
    if (shape !== 'rectangle' && shape !== 'circle' && shape !== 'triangle' && shape !== 'square') {
      throw new Error('Pick a shape first.');
    }
    if (typeof first !== 'number' || isNaN(first) || !isFinite(first) || first <= 0) {
      throw new Error('The first measurement must be more than zero.');
    }
    if (shape === 'rectangle' || shape === 'triangle') {
      if (typeof second !== 'number' || isNaN(second) || !isFinite(second) || second <= 0) {
        throw new Error('The second measurement must be more than zero.');
      }
    }
    if (shape === 'rectangle') { return { area: first * second, perimeter: 2 * (first + second) }; }
    if (shape === 'circle') { return { area: Math.PI * first * first, perimeter: 2 * Math.PI * first }; }
    if (shape === 'square') { return { area: first * first, perimeter: 4 * first }; }
    var hyp = Math.sqrt(first * first + second * second);
    return { area: 0.5 * first * second, perimeter: first + second + hyp };
  }

  function shapeLabel(shape) {
    if (shape === 'rectangle') { return 'rectangle'; }
    if (shape === 'circle') { return 'circle'; }
    if (shape === 'triangle') { return 'right triangle'; }
    return 'square';
  }

  function resultText(shape, first, second) {
    var found = shapeCalc(shape, first, second);
    if (shape === 'rectangle') {
      return 'A rectangle ' + formatNumber(first) + ' by ' + formatNumber(second) + ' has an area of ' + formatNumber(found.area) + ' square units and a perimeter of ' + formatNumber(found.perimeter) + ' units.';
    }
    if (shape === 'circle') {
      return 'A circle with a radius of ' + formatNumber(first) + ' has an area of ' + formatNumber(found.area) + ' square units and a circumference of ' + formatNumber(found.perimeter) + ' units.';
    }
    if (shape === 'square') {
      return 'A square with a side of ' + formatNumber(first) + ' has an area of ' + formatNumber(found.area) + ' square units and a perimeter of ' + formatNumber(found.perimeter) + ' units.';
    }
    return 'A right triangle with a base of ' + formatNumber(first) + ' and a height of ' + formatNumber(second) + ' has an area of ' + formatNumber(found.area) + ' square units and a perimeter of ' + formatNumber(found.perimeter) + ' units.';
  }

  function shapeVisual(shape, first, second) {
    var found;
    try { found = shapeCalc(shape, first, second); } catch (e) { return null; }
    var top = Math.max(found.area, found.perimeter);
    var bars = [];
    bars.push({ label: 'Area: ' + formatNumber(found.area) + ' square units', value: found.area, width: top === 0 ? 0 : found.area / top * 100 });
    bars.push({ label: 'Perimeter: ' + formatNumber(found.perimeter) + ' units', value: found.perimeter, width: top === 0 ? 0 : found.perimeter / top * 100 });
    return {
      bars: bars,
      text: 'A ' + shapeLabel(shape) + ' has an area of ' + formatNumber(found.area) + ' square units and a perimeter of ' + formatNumber(found.perimeter) + ' units.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { shapeCalc: shapeCalc, resultText: resultText, shapeVisual: shapeVisual, formatNumber: formatNumber };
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
    var root = document.querySelector('[data-tool-shell="2d-shape-area-perimeter-calculator"]');
    if (!root) { return; }
    var shapeSelect = root.querySelector('#sh-shape');
    var firstInput = root.querySelector('#sh-first');
    var secondInput = root.querySelector('#sh-second');
    var firstLabel = root.querySelector('#sh-first-label');
    var secondLabel = root.querySelector('#sh-second-label');
    var result = root.querySelector('#sh-result');
    var error = root.querySelector('#sh-error');
    var status = root.querySelector('#sh-status');
    var visualEmpty = root.querySelector('#sh-visual-empty');
    var visualContent = root.querySelector('#sh-visual-content');
    var visualText = root.querySelector('#sh-visual-text');
    var visualBars = root.querySelector('#sh-visual-bars');
    if (!shapeSelect || !firstInput || !secondInput || !firstLabel || !secondLabel || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'sh-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'sh-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function shapeChanged() {
      var shape = shapeSelect.value;
      if (shape === 'rectangle') {
        firstLabel.textContent = 'Length';
        secondLabel.textContent = 'Width';
        secondLabel.hidden = false;
        secondInput.hidden = false;
        firstInput.setAttribute('placeholder', 'Enter the length, for example 4');
        secondInput.setAttribute('placeholder', 'Enter the width, for example 5');
      } else if (shape === 'circle') {
        firstLabel.textContent = 'Radius';
        secondLabel.hidden = true;
        secondInput.hidden = true;
        firstInput.setAttribute('placeholder', 'Enter the radius, for example 5');
      } else if (shape === 'triangle') {
        firstLabel.textContent = 'Base';
        secondLabel.textContent = 'Height';
        secondLabel.hidden = false;
        secondInput.hidden = false;
        firstInput.setAttribute('placeholder', 'Enter the base, for example 10');
        secondInput.setAttribute('placeholder', 'Enter the height, for example 5');
      } else {
        firstLabel.textContent = 'Side length';
        secondLabel.hidden = true;
        secondInput.hidden = true;
        firstInput.setAttribute('placeholder', 'Enter the side length, for example 5');
      }
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var shape = shapeSelect.value;
      var needsSecond = shape === 'rectangle' || shape === 'triangle';
      if (firstInput.value.trim() === '' || (needsSecond && secondInput.value.trim() === '')) {
        error.textContent = 'Enter the measurements first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var first = Number(firstInput.value);
      var second = Number(secondInput.value);
      if (isNaN(first) || !isFinite(first) || first <= 0) {
        error.textContent = 'The first measurement must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (needsSecond && (isNaN(second) || !isFinite(second) || second <= 0)) {
        error.textContent = 'The second measurement must be more than zero.';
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
      shapeSelect.value = 'rectangle';
      shapeChanged();
      firstInput.value = '';
      secondInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      shapeSelect.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(firstInput);
    bindKeys(secondInput);
    shapeSelect.addEventListener('change', shapeChanged);

    root.querySelector('#sh-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sh-clear').addEventListener('click', clearAll);
    root.querySelector('#sh-example').addEventListener('click', function () {
      shapeSelect.value = 'rectangle';
      shapeChanged();
      firstInput.value = '4';
      secondInput.value = '5';
      calculateNow();
    });
    root.querySelector('#sh-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sh-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', '2d-shape-area-perimeter-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
