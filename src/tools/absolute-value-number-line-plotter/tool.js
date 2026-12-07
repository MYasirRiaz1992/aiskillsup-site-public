(function () {
  'use strict';

  function round4(n) {
    return Math.round(n * 10000) / 10000;
  }

  function checkNumber(amount, name) {
    if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount)) {
      throw new Error(name + ' must be a number.');
    }
  }

  // The vertex of the absolute value of a x plus b sits where the inside
  // is zero, at x equals minus b over a, and the value there is zero.
  function absVertex(a, b) {
    checkNumber(a, 'a');
    checkNumber(b, 'b');
    if (a === 0) {
      throw new Error('a must not be zero, or the graph is a flat line.');
    }
    return { x: round4(-b / a), y: 0 };
  }

  // Points of the V shape for whole x from minus 5 to 9.
  function absPlotPoints(a, b) {
    checkNumber(a, 'a');
    checkNumber(b, 'b');
    if (a === 0) {
      throw new Error('a must not be zero, or the graph is a flat line.');
    }
    var points = [];
    var x = -5;
    while (x <= 9) {
      points.push({ x: x, y: round4(Math.abs(a * x + b)) });
      x = x + 1;
    }
    return points;
  }

  function resultText(a, b) {
    var vertex = absVertex(a, b);
    var points = absPlotPoints(a, b);
    var low = points[0];
    var high = points[points.length - 1];
    return 'The plot of |' + a + 'x + ' + b + '| has its vertex at x = ' + vertex.x + ', where the value is 0. The value falls as x moves toward ' + vertex.x + ' and rises as x moves away. At x = -5 the value is ' + low.y + ', and at x = 9 the value is ' + high.y + '.';
  }

  function absVisual(a, b) {
    var points;
    try { points = absPlotPoints(a, b); } catch (e) { return null; }
    var vertex = absVertex(a, b);
    var top = 1;
    points.forEach(function (point) {
      if (point.y > top) { top = point.y; }
    });
    var bars = [];
    points.forEach(function (point) {
      var mark = point.x === vertex.x ? ' (vertex)' : '';
      bars.push({ label: 'x = ' + point.x + ': |' + a + 'x + ' + b + '| = ' + point.y + mark, value: point.y, width: point.y / top * 100 });
    });
    return {
      bars: bars,
      text: 'Vertex at x = ' + vertex.x + '. The bars fall toward the vertex and rise away from it, which makes the V shape.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { absVertex: absVertex, absPlotPoints: absPlotPoints, resultText: resultText, absVisual: absVisual };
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
    var root = document.querySelector('[data-tool-shell="absolute-value-number-line-plotter"]');
    if (!root) { return; }
    var aInput = root.querySelector('#nl-a');
    var bInput = root.querySelector('#nl-b');
    var result = root.querySelector('#nl-result');
    var error = root.querySelector('#nl-error');
    var status = root.querySelector('#nl-status');
    var visualEmpty = root.querySelector('#nl-visual-empty');
    var visualContent = root.querySelector('#nl-visual-content');
    var visualText = root.querySelector('#nl-visual-text');
    var visualBars = root.querySelector('#nl-visual-bars');
    if (!aInput || !bInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'nl-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'nl-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '' || bInput.value.trim() === '') {
        error.textContent = 'Enter a and b first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var a = Number(aInput.value);
      var b = Number(bInput.value);
      if (isNaN(a) || !isFinite(a)) {
        error.textContent = 'a must be a number.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (a === 0) {
        error.textContent = 'a must not be zero, or the graph is a flat line.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(b) || !isFinite(b)) {
        error.textContent = 'b must be a number.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(a, b); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(absVisual(a, b));
    }

    function clearAll() {
      aInput.value = '';
      bInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      aInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(aInput);
    bindKeys(bInput);

    root.querySelector('#nl-calculate').addEventListener('click', calculateNow);
    root.querySelector('#nl-clear').addEventListener('click', clearAll);
    root.querySelector('#nl-example').addEventListener('click', function () {
      aInput.value = '1';
      bInput.value = '-2';
      calculateNow();
    });
    root.querySelector('#nl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#nl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'absolute-value-number-line-plotter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
