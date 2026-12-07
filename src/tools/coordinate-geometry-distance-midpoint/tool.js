(function () {
  'use strict';

  function formatNumber(amount) {
    var rounded = Math.round(amount * 10000) / 10000;
    return String(rounded);
  }

  function formatLinear(slope, constant) {
    if (slope === 0) { return 'y = ' + formatNumber(constant); }
    var term;
    if (slope === 1) { term = 'x'; }
    else if (slope === -1) { term = '-x'; }
    else { term = formatNumber(slope) + 'x'; }
    if (constant === 0) { return 'y = ' + term; }
    if (constant > 0) { return 'y = ' + term + ' + ' + formatNumber(constant); }
    return 'y = ' + term + ' - ' + formatNumber(-constant);
  }

  function formatPoint(x, y) {
    return '(' + formatNumber(x) + ', ' + formatNumber(y) + ')';
  }

  function validateInputs(x1, y1, x2, y2) {
    var list = [x1, y1, x2, y2];
    var i;
    for (i = 0; i < list.length; i++) {
      if (typeof list[i] !== 'number' || isNaN(list[i]) || !isFinite(list[i])) {
        throw new Error('Enter a number for each point.');
      }
    }
    if (x1 === x2 && y1 === y2) {
      throw new Error('The two points must be different.');
    }
  }

  function coordinateGeometry(x1, y1, x2, y2) {
    validateInputs(x1, y1, x2, y2);
    var dx = x2 - x1;
    var dy = y2 - y1;
    var distance = Math.sqrt(dx * dx + dy * dy);
    var midX = (x1 + x2) / 2;
    var midY = (y1 + y2) / 2;
    var slope = null;
    var intercept = null;
    var equation;
    if (dx === 0) {
      equation = 'x = ' + formatNumber(x1);
    } else {
      slope = dy / dx;
      intercept = y1 - slope * x1;
      equation = formatLinear(slope, intercept);
    }
    return {
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      distance: distance,
      midX: midX,
      midY: midY,
      midpointText: formatPoint(midX, midY),
      slope: slope,
      intercept: intercept,
      equation: equation
    };
  }

  function resultText(x1, y1, x2, y2) {
    var r = coordinateGeometry(x1, y1, x2, y2);
    var slopeText = r.slope === null ? 'undefined, because the line is vertical' : formatNumber(r.slope);
    return 'The distance between ' + formatPoint(x1, y1) + ' and ' + formatPoint(x2, y2) + ' is ' + formatNumber(r.distance) + '. The midpoint is ' + r.midpointText + '. The slope is ' + slopeText + '. The equation of the line is ' + r.equation + '.';
  }

  function coordinateVisual(x1, y1, x2, y2) {
    var r;
    try { r = coordinateGeometry(x1, y1, x2, y2); } catch (e) { return null; }
    var top = Math.max(Math.abs(r.distance), Math.abs(r.midX), Math.abs(r.midY), r.slope === null ? 0 : Math.abs(r.slope), 1);
    var bars = [];
    bars.push({ label: 'Distance: ' + formatNumber(r.distance), value: r.distance, width: r.distance / top * 100 });
    bars.push({ label: 'Midpoint x: ' + formatNumber(r.midX), value: r.midX, width: Math.abs(r.midX) / top * 100 });
    bars.push({ label: 'Midpoint y: ' + formatNumber(r.midY), value: r.midY, width: Math.abs(r.midY) / top * 100 });
    if (r.slope !== null) {
      bars.push({ label: 'Slope: ' + formatNumber(r.slope), value: r.slope, width: Math.abs(r.slope) / top * 100 });
    }
    return {
      bars: bars,
      text: 'Distance ' + formatNumber(r.distance) + ', midpoint ' + r.midpointText + ', line ' + r.equation + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { coordinateGeometry: coordinateGeometry, resultText: resultText, coordinateVisual: coordinateVisual };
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
    var root = document.querySelector('[data-tool-shell="coordinate-geometry-distance-midpoint"]');
    if (!root) { return; }
    var x1Input = root.querySelector('#cd-x1');
    var y1Input = root.querySelector('#cd-y1');
    var x2Input = root.querySelector('#cd-x2');
    var y2Input = root.querySelector('#cd-y2');
    var result = root.querySelector('#cd-result');
    var error = root.querySelector('#cd-error');
    var status = root.querySelector('#cd-status');
    var visualEmpty = root.querySelector('#cd-visual-empty');
    var visualContent = root.querySelector('#cd-visual-content');
    var visualText = root.querySelector('#cd-visual-text');
    var visualBars = root.querySelector('#cd-visual-bars');
    if (!x1Input || !y1Input || !x2Input || !y2Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cd-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (x1Input.value.trim() === '' || y1Input.value.trim() === '' || x2Input.value.trim() === '' || y2Input.value.trim() === '') {
        error.textContent = 'Enter both points first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var x1 = Number(x1Input.value);
      var y1 = Number(y1Input.value);
      var x2 = Number(x2Input.value);
      var y2 = Number(y2Input.value);
      var text;
      try { text = resultText(x1, y1, x2, y2); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(coordinateVisual(x1, y1, x2, y2));
    }

    function clearAll() {
      x1Input.value = '';
      y1Input.value = '';
      x2Input.value = '';
      y2Input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      x1Input.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(x1Input);
    bindKeys(y1Input);
    bindKeys(x2Input);
    bindKeys(y2Input);

    root.querySelector('#cd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cd-clear').addEventListener('click', clearAll);
    root.querySelector('#cd-example').addEventListener('click', function () {
      x1Input.value = '0';
      y1Input.value = '0';
      x2Input.value = '3';
      y2Input.value = '4';
      calculateNow();
    });
    root.querySelector('#cd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'coordinate-geometry-distance-midpoint-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
