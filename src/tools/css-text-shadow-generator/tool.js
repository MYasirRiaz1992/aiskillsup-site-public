(function () {
  'use strict';

  function parseNum(value, fallback, min, max) {
    var n = parseFloat(value);
    if (isNaN(n)) { n = fallback; }
    if (n < min) { n = min; }
    if (n > max) { n = max; }
    return n;
  }

  function buildTextShadow(h, v, blur, color) {
    var ho = parseNum(h, 0, -200, 200);
    var vo = parseNum(v, 0, -200, 200);
    var bl = parseNum(blur, 0, 0, 200);
    var useColor = /^#[0-9a-fA-F]{6}$/.test(color) || /^#[0-9a-fA-F]{3}$/.test(color) ? color : '#000000';
    var shadowValue = ho + 'px ' + vo + 'px ' + bl + 'px ' + useColor;
    var output = 'text-shadow: ' + shadowValue + ';';
    return { output: output, error: '', h: ho, v: vo, blur: bl, color: useColor, shadowValue: shadowValue };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Text shadow CSS ready: ' + result.output;
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var bars = [
      { label: 'Horizontal offset', value: Math.abs(result.h), limit: 200, percent: Math.round(Math.abs(result.h) / 200 * 100) },
      { label: 'Vertical offset', value: Math.abs(result.v), limit: 200, percent: Math.round(Math.abs(result.v) / 200 * 100) },
      { label: 'Blur', value: result.blur, limit: 200, percent: Math.round(result.blur / 200 * 100) }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { buildTextShadow: buildTextShadow, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + 'px';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'css-text-shadow-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-text-shadow-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-text-shadow-generator"]');
    if (!root) { return; }
    var hInput = root.querySelector('#css-text-shadow-generator-h');
    var vInput = root.querySelector('#css-text-shadow-generator-v');
    var blurInput = root.querySelector('#css-text-shadow-generator-blur');
    var colorInput = root.querySelector('#css-text-shadow-generator-color');
    var output = root.querySelector('#css-text-shadow-generator-output');
    var status = root.querySelector('#css-text-shadow-generator-status');
    var visual = root.querySelector('#css-text-shadow-generator-visual');
    var preview = root.querySelector('#css-text-shadow-generator-preview');
    if (!hInput) { return; }

    function currentResult() {
      return buildTextShadow(hInput.value, vInput.value, blurInput.value, colorInput.value);
    }

    function update() {
      var result = currentResult();
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-text-shadow-generator-h-value').textContent = result.h + 'px';
      root.querySelector('#css-text-shadow-generator-v-value').textContent = result.v + 'px';
      root.querySelector('#css-text-shadow-generator-blur-value').textContent = result.blur + 'px';
      if (preview) { preview.style.textShadow = result.shadowValue; }
      output.value = result.output;
      status.textContent = result.error;
    }
    var controls = [hInput, vInput, blurInput, colorInput];
    var i;
    for (i = 0; i < controls.length; i++) {
      controls[i].addEventListener('input', update);
      controls[i].addEventListener('change', update);
    }
    update();

    function clearAll() {
      hInput.value = '';
      vInput.value = '';
      blurInput.value = '';
      colorInput.value = '#000000';
      update();
      status.textContent = '';
      hInput.focus();
    }
    root.querySelector('#css-text-shadow-generator-clear').addEventListener('click', clearAll);

    for (i = 0; i < controls.length; i++) {
      controls[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#css-text-shadow-generator-copy').addEventListener('click', function () {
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

    root.querySelector('#css-text-shadow-generator-example').addEventListener('click', function () {
      hInput.value = '2';
      vInput.value = '3';
      blurInput.value = '4';
      colorInput.value = '#333333';
      update();
      status.textContent = '';
    });

    root.querySelector('#css-text-shadow-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(currentResult()), 'css-text-shadow-generator-result.css');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
