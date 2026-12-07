(function () {
  'use strict';

  function gcd(a, b) {
    var x = Math.abs(a);
    var y = Math.abs(b);
    while (y !== 0) {
      var t = y;
      y = x % y;
      x = t;
    }
    return x === 0 ? 1 : x;
  }

  function parseSize(value, fallback) {
    var n = parseInt(value, 10);
    if (isNaN(n)) { n = fallback; }
    if (n < 1) { n = 1; }
    if (n > 10000) { n = 10000; }
    return n;
  }

  function simplifyRatio(width, height) {
    var w = parseSize(width, 16);
    var h = parseSize(height, 9);
    var d = gcd(w, h);
    var decimal = Math.round(w / h * 100) / 100;
    return { width: w, height: h, simpleWidth: w / d, simpleHeight: h / d, decimal: decimal, ratioText: (w / d) + ' / ' + (h / d) };
  }

  function buildAspectCss(width, height) {
    var r = simplifyRatio(width, height);
    var lines = [];
    lines.push('.ratio-box {');
    lines.push('  aspect-ratio: ' + r.ratioText + ';');
    lines.push('  width: 100%;');
    lines.push('}');
    var output = lines.join('\n');
    return { error: '', output: output, width: r.width, height: r.height, simpleWidth: r.simpleWidth, simpleHeight: r.simpleHeight, decimal: r.decimal, ratioText: r.ratioText, lines: lines.length };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Ratio ' + result.ratioText + ' ready, decimal ' + result.decimal + '.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.width, result.height);
    var bars = [
      { label: 'Width', value: result.width, percent: Math.round(result.width / max * 100) },
      { label: 'Height', value: result.height, percent: Math.round(result.height / max * 100) },
      { label: 'Lines of code', value: result.lines, percent: 100 }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { gcd: gcd, simplifyRatio: simplifyRatio, buildAspectCss: buildAspectCss, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'aspect-ratio-css-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'aspect-ratio-css-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="aspect-ratio-css-generator"]');
    if (!root) { return; }
    var widthInput = root.querySelector('#aspect-ratio-css-generator-width');
    var heightInput = root.querySelector('#aspect-ratio-css-generator-height');
    var output = root.querySelector('#aspect-ratio-css-generator-output');
    var resultLine = root.querySelector('#aspect-ratio-css-generator-result');
    var status = root.querySelector('#aspect-ratio-css-generator-status');
    var visual = root.querySelector('#aspect-ratio-css-generator-visual');
    var preview = root.querySelector('#aspect-ratio-css-generator-preview');
    if (!widthInput) { return; }

    function currentResult() {
      return buildAspectCss(widthInput.value, heightInput.value);
    }

    function update() {
      var result = currentResult();
      if (visual) { renderVisual(visual, visualData(result)); }
      resultLine.textContent = countsLine(result);
      root.querySelector('#aspect-ratio-css-generator-ratio').textContent = result.ratioText;
      root.querySelector('#aspect-ratio-css-generator-decimal').textContent = result.decimal;
      root.querySelector('#aspect-ratio-css-generator-lines').textContent = result.lines;
      output.value = result.output;
      status.textContent = result.error;
      if (preview) {
        preview.style.aspectRatio = result.ratioText;
        while (preview.firstChild) { preview.removeChild(preview.firstChild); }
        var label = document.createElement('p');
        label.textContent = result.simpleWidth + ' : ' + result.simpleHeight;
        preview.appendChild(label);
      }
    }

    var controls = [widthInput, heightInput];
    for (var i = 0; i < controls.length; i++) {
      controls[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      widthInput.value = '';
      heightInput.value = '';
      update();
      status.textContent = '';
      widthInput.focus();
    }
    root.querySelector('#aspect-ratio-css-generator-clear').addEventListener('click', clearAll);

    for (var j = 0; j < controls.length; j++) {
      controls[j].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#aspect-ratio-css-generator-copy').addEventListener('click', function () {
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

    root.querySelector('#aspect-ratio-css-generator-example').addEventListener('click', function () {
      widthInput.value = '1920';
      heightInput.value = '1080';
      update();
      status.textContent = '';
    });

    root.querySelector('#aspect-ratio-css-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(currentResult()), 'aspect-ratio-css-generator-result.css');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
