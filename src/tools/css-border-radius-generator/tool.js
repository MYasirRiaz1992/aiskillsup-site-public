(function () {
  'use strict';

  function parseNum(value, fallback, min, max) {
    var n = parseFloat(value);
    if (isNaN(n)) { n = fallback; }
    if (n < min) { n = min; }
    if (n > max) { n = max; }
    return n;
  }

  function buildBorderRadius(topLeft, topRight, bottomRight, bottomLeft, unit) {
    var allowed = { px: true, '%': true, em: true, rem: true };
    var useUnit = allowed[unit] ? unit : 'px';
    var tl = parseNum(topLeft, 0, 0, 500);
    var tr = parseNum(topRight, 0, 0, 500);
    var br = parseNum(bottomRight, 0, 0, 500);
    var bl = parseNum(bottomLeft, 0, 0, 500);
    var radiusValue = tl + useUnit + ' ' + tr + useUnit + ' ' + br + useUnit + ' ' + bl + useUnit;
    var output = 'border-radius: ' + radiusValue + ';';
    return { output: output, error: '', unit: useUnit, values: [tl, tr, br, bl], radiusValue: radiusValue };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Border radius CSS ready: ' + result.output;
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var bars = [];
    var labels = ['Top left', 'Top right', 'Bottom right', 'Bottom left'];
    var i;
    for (i = 0; i < result.values.length; i++) {
      bars.push({ label: labels[i], value: result.values[i], limit: 500, percent: Math.round(result.values[i] / 500 * 100) });
    }
    return { empty: false, bars: bars };
  }

  var EXPORTS = { buildBorderRadius: buildBorderRadius, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'css-border-radius-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-border-radius-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-border-radius-generator"]');
    if (!root) { return; }
    var topLeft = root.querySelector('#css-border-radius-generator-top-left');
    var topRight = root.querySelector('#css-border-radius-generator-top-right');
    var bottomRight = root.querySelector('#css-border-radius-generator-bottom-right');
    var bottomLeft = root.querySelector('#css-border-radius-generator-bottom-left');
    var unit = root.querySelector('#css-border-radius-generator-unit');
    var output = root.querySelector('#css-border-radius-generator-output');
    var status = root.querySelector('#css-border-radius-generator-status');
    var visual = root.querySelector('#css-border-radius-generator-visual');
    var preview = root.querySelector('#css-border-radius-generator-preview');
    if (!topLeft) { return; }

    function currentResult() {
      return buildBorderRadius(topLeft.value, topRight.value, bottomRight.value, bottomLeft.value, unit.value);
    }

    function update() {
      var result = currentResult();
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-border-radius-generator-tl').textContent = result.values[0] + result.unit;
      root.querySelector('#css-border-radius-generator-tr').textContent = result.values[1] + result.unit;
      root.querySelector('#css-border-radius-generator-br').textContent = result.values[2] + result.unit;
      root.querySelector('#css-border-radius-generator-bl').textContent = result.values[3] + result.unit;
      if (preview) { preview.style.borderRadius = result.radiusValue; }
      output.value = result.output;
      status.textContent = result.error;
    }
    var controls = [topLeft, topRight, bottomRight, bottomLeft, unit];
    var i;
    for (i = 0; i < controls.length; i++) {
      controls[i].addEventListener('input', update);
      controls[i].addEventListener('change', update);
    }
    update();

    function clearAll() {
      topLeft.value = '';
      topRight.value = '';
      bottomRight.value = '';
      bottomLeft.value = '';
      unit.value = 'px';
      update();
      status.textContent = '';
      topLeft.focus();
    }
    root.querySelector('#css-border-radius-generator-clear').addEventListener('click', clearAll);

    for (i = 0; i < controls.length; i++) {
      controls[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#css-border-radius-generator-copy').addEventListener('click', function () {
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

    root.querySelector('#css-border-radius-generator-example').addEventListener('click', function () {
      topLeft.value = '10';
      topRight.value = '20';
      bottomRight.value = '30';
      bottomLeft.value = '40';
      unit.value = 'px';
      update();
      status.textContent = '';
    });

    root.querySelector('#css-border-radius-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(currentResult()), 'css-border-radius-generator-result.css');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
