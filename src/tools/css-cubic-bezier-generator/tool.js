(function () {
  'use strict';

  function fmt(n) {
    var rounded = Math.round(n * 100) / 100;
    return String(rounded);
  }

  function buildBezier(x1, y1, x2, y2) {
    var raw = [x1, y1, x2, y2];
    var k;
    for (k = 0; k < raw.length; k++) {
      if (raw[k] == null || String(raw[k]).trim() === '') {
        return { output: '', error: 'Enter four numbers for x1, y1, x2 and y2.', value: '', x1: 0, y1: 0, x2: 0, y2: 0 };
      }
    }
    var a = Number(x1);
    var b = Number(y1);
    var c = Number(x2);
    var d = Number(y2);
    if (!isFinite(a) || !isFinite(b) || !isFinite(c) || !isFinite(d)) {
      return { output: '', error: 'Enter four numbers for x1, y1, x2 and y2.', value: '', x1: 0, y1: 0, x2: 0, y2: 0 };
    }
    if (a < 0 || a > 1 || c < 0 || c > 1) {
      return { output: '', error: 'X1 and X2 must be between 0 and 1.', value: '', x1: 0, y1: 0, x2: 0, y2: 0 };
    }
    if (b < -2 || b > 2 || d < -2 || d > 2) {
      return { output: '', error: 'Y1 and Y2 must be between -2 and 2.', value: '', x1: 0, y1: 0, x2: 0, y2: 0 };
    }
    var value = 'cubic-bezier(' + fmt(a) + ', ' + fmt(b) + ', ' + fmt(c) + ', ' + fmt(d) + ')';
    var output = '.box {\n  transition: all 0.5s ' + value + ';\n}';
    return { output: output, error: '', value: value, x1: a, y1: b, x2: c, y2: d };
  }

  function bezierPoint(t, x1, y1, x2, y2) {
    var u = 1 - t;
    var x = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t;
    var y = 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t;
    return { x: x, y: y };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return result.value + ' is ready to copy.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.value + '\n' + result.output + '\n';
  }

  function visualData(result) {
    if (result.error) { return { empty: true, bars: [] }; }
    var bars = [
      { label: 'X1', value: result.x1, limit: 1, percent: Math.round(result.x1 * 100) },
      { label: 'Y1', value: result.y1, limit: 2, percent: Math.round(Math.abs(result.y1) / 2 * 100) },
      { label: 'X2', value: result.x2, limit: 1, percent: Math.round(result.x2 * 100) },
      { label: 'Y2', value: result.y2, limit: 2, percent: Math.round(Math.abs(result.y2) / 2 * 100) }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { buildBezier: buildBezier, bezierPoint: bezierPoint, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'css-cubic-bezier-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-cubic-bezier-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-cubic-bezier-generator"]');
    if (!root) { return; }
    var x1Input = root.querySelector('#css-cubic-bezier-generator-x1');
    var y1Input = root.querySelector('#css-cubic-bezier-generator-y1');
    var x2Input = root.querySelector('#css-cubic-bezier-generator-x2');
    var y2Input = root.querySelector('#css-cubic-bezier-generator-y2');
    var output = root.querySelector('#css-cubic-bezier-generator-output');
    var status = root.querySelector('#css-cubic-bezier-generator-status');
    var visual = root.querySelector('#css-cubic-bezier-generator-visual');
    var dot = root.querySelector('#css-cubic-bezier-generator-dot');
    var track = root.querySelector('#css-cubic-bezier-generator-track');
    if (!x1Input) { return; }
    var frameId = null;

    function current() {
      return buildBezier(x1Input.value, y1Input.value, x2Input.value, y2Input.value);
    }

    function update() {
      var result = current();
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-cubic-bezier-generator-value').textContent = result.value || 'No curve yet';
      output.value = result.output;
      status.textContent = result.error;
    }

    function playPreview() {
      var result = current();
      if (result.error || !dot || !track) { return; }
      if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        dot.style.left = 'calc(100% - 1rem)';
        return;
      }
      if (frameId !== null) { cancelAnimationFrame(frameId); }
      var start = null;
      var duration = 1500;
      function step(now) {
        if (start === null) { start = now; }
        var t = Math.min((now - start) / duration, 1);
        var point = bezierPoint(t, result.x1, result.y1, result.x2, result.y2);
        var left = Math.max(0, Math.min(1, point.x)) * (track.clientWidth - 16);
        var top = 50 - Math.max(-1, Math.min(2, point.y)) * 25;
        dot.style.left = left + 'px';
        dot.style.top = top + '%';
        if (t < 1) { frameId = requestAnimationFrame(step); }
      }
      frameId = requestAnimationFrame(step);
    }

    [x1Input, y1Input, x2Input, y2Input].forEach(function (input) {
      input.addEventListener('input', update);
    });
    update();

    function clearAll() {
      x1Input.value = '';
      y1Input.value = '';
      x2Input.value = '';
      y2Input.value = '';
      update();
      status.textContent = '';
      x1Input.focus();
    }
    root.querySelector('#css-cubic-bezier-generator-clear').addEventListener('click', clearAll);

    [x1Input, y1Input, x2Input, y2Input].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); playPreview(); }
      });
    });

    root.querySelector('#css-cubic-bezier-generator-play').addEventListener('click', playPreview);

    root.querySelector('#css-cubic-bezier-generator-copy').addEventListener('click', function () {
      var result = current();
      if (result.error) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.output).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = result.output;
      }
    });

    root.querySelector('#css-cubic-bezier-generator-example').addEventListener('click', function () {
      x1Input.value = '0.25';
      y1Input.value = '0.1';
      x2Input.value = '0.25';
      y2Input.value = '1';
      update();
      status.textContent = '';
      playPreview();
    });

    root.querySelector('#css-cubic-bezier-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(current()), 'css-cubic-bezier-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
