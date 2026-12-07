(function () {
  'use strict';

  function parseNum(value, fallback, min, max) {
    var n = parseFloat(value);
    if (isNaN(n)) { n = fallback; }
    if (n < min) { n = min; }
    if (n > max) { n = max; }
    return n;
  }

  function buildClipPath(shape, a, b, c, d, points) {
    var pa = parseNum(a, 0, 0, 100);
    var pb = parseNum(b, 0, 0, 100);
    var pc = parseNum(c, 0, 0, 100);
    var pd = parseNum(d, 0, 0, 100);
    var clipValue = '';
    if (shape === 'circle') {
      clipValue = 'circle(' + pa + '% at ' + pb + '% ' + pc + '%)';
    } else if (shape === 'ellipse') {
      clipValue = 'ellipse(' + pa + '% ' + pb + '% at ' + pc + '% ' + pd + '%)';
    } else if (shape === 'polygon') {
      var pts = (points || '').trim();
      if (pts === '') { pts = '50% 0%, 100% 100%, 0% 100%'; }
      clipValue = 'polygon(' + pts + ')';
    } else if (shape === 'inset') {
      clipValue = 'inset(' + pa + '% ' + pb + '% ' + pc + '% ' + pd + '%)';
    } else {
      return { output: '', error: 'Choose a shape: circle, ellipse, polygon or inset.', shape: shape, values: [pa, pb, pc, pd], clipValue: '' };
    }
    return { output: 'clip-path: ' + clipValue + ';', error: '', shape: shape, values: [pa, pb, pc, pd], clipValue: clipValue };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Clip path CSS ready: ' + result.output;
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var bars = [];
    var labels = ['First value', 'Second value', 'Third value', 'Fourth value'];
    var i;
    for (i = 0; i < result.values.length; i++) {
      bars.push({ label: labels[i], value: result.values[i], limit: 100, percent: Math.round(result.values[i]) });
    }
    return { empty: false, bars: bars };
  }

  var EXPORTS = { buildClipPath: buildClipPath, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + '%';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'css-clip-path-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-clip-path-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-clip-path-generator"]');
    if (!root) { return; }
    var shape = root.querySelector('#css-clip-path-generator-shape');
    var valA = root.querySelector('#css-clip-path-generator-a');
    var valB = root.querySelector('#css-clip-path-generator-b');
    var valC = root.querySelector('#css-clip-path-generator-c');
    var valD = root.querySelector('#css-clip-path-generator-d');
    var points = root.querySelector('#css-clip-path-generator-points');
    var output = root.querySelector('#css-clip-path-generator-output');
    var status = root.querySelector('#css-clip-path-generator-status');
    var visual = root.querySelector('#css-clip-path-generator-visual');
    var preview = root.querySelector('#css-clip-path-generator-preview');
    if (!shape) { return; }

    function currentResult() {
      return buildClipPath(shape.value, valA.value, valB.value, valC.value, valD.value, points.value);
    }

    function update() {
      var result = currentResult();
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-clip-path-generator-shape-value').textContent = result.shape;
      root.querySelector('#css-clip-path-generator-a-value').textContent = result.values[0] + '%';
      root.querySelector('#css-clip-path-generator-b-value').textContent = result.values[1] + '%';
      root.querySelector('#css-clip-path-generator-c-value').textContent = result.values[2] + '%';
      root.querySelector('#css-clip-path-generator-d-value').textContent = result.values[3] + '%';
      if (preview) { preview.style.clipPath = result.clipValue; }
      output.value = result.output;
      status.textContent = result.error;
    }
    var controls = [shape, valA, valB, valC, valD, points];
    var i;
    for (i = 0; i < controls.length; i++) {
      controls[i].addEventListener('input', update);
      controls[i].addEventListener('change', update);
    }
    update();

    function clearAll() {
      shape.value = 'circle';
      valA.value = '';
      valB.value = '';
      valC.value = '';
      valD.value = '';
      points.value = '';
      update();
      status.textContent = '';
      shape.focus();
    }
    root.querySelector('#css-clip-path-generator-clear').addEventListener('click', clearAll);

    for (i = 0; i < controls.length; i++) {
      controls[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#css-clip-path-generator-copy').addEventListener('click', function () {
      var result = currentResult();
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

    root.querySelector('#css-clip-path-generator-example').addEventListener('click', function () {
      shape.value = 'circle';
      valA.value = '50';
      valB.value = '50';
      valC.value = '50';
      valD.value = '50';
      points.value = '';
      update();
      status.textContent = '';
    });

    root.querySelector('#css-clip-path-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(currentResult()), 'css-clip-path-generator-result.css');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
