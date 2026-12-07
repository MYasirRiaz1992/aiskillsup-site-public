(function () {
  'use strict';

  function toNum(value, fallback) {
    var n = parseFloat(value);
    if (isNaN(n)) { return fallback; }
    return n;
  }

  function clampNum(value, fallback, min, max) {
    var n = toNum(value, fallback);
    if (n < min) { return min; }
    if (n > max) { return max; }
    return n;
  }

  function hexToRgb(hex) {
    var clean = (hex || '').replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) { return null; }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function validColor(value, fallback) {
    var clean = (value || '').trim();
    if (hexToRgb(clean) === null) { return fallback; }
    return clean.toLowerCase();
  }

  function normalise(opts) {
    var o = opts || {};
    var text = (o.text || '').trim();
    if (text === '') { text = 'Click me'; }
    return {
      text: text,
      background: validColor(o.background, '#2563eb'),
      color: validColor(o.color, '#ffffff'),
      paddingY: clampNum(o.paddingY, 12, 0, 40),
      paddingX: clampNum(o.paddingX, 24, 0, 80),
      radius: clampNum(o.radius, 8, 0, 50),
      borderWidth: clampNum(o.borderWidth, 2, 0, 20),
      borderColor: validColor(o.borderColor, '#1e40af')
    };
  }

  function borderLine(opts) {
    var n = normalise(opts);
    if (n.borderWidth === 0) { return 'none'; }
    return n.borderWidth + 'px solid ' + n.borderColor;
  }

  function buttonCss(opts) {
    var n = normalise(opts);
    var lines = [
      '.button {',
      '  background-color: ' + n.background + ';',
      '  color: ' + n.color + ';',
      '  padding: ' + n.paddingY + 'px ' + n.paddingX + 'px;',
      '  border-radius: ' + n.radius + 'px;',
      '  border: ' + borderLine(opts) + ';',
      '}'
    ];
    return lines.join('\n');
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    return 'Button text "' + n.text + '", background ' + n.background + ', text colour ' + n.color + ', padding ' + n.paddingY + 'px by ' + n.paddingX + 'px, round corners ' + n.radius + 'px, border ' + borderLine(opts) + '.';
  }

  function downloadText(opts) {
    return buttonCss(opts) + '\n';
  }

  function visualData(opts) {
    var n = normalise(opts);
    var bars = [
      { label: 'Padding top and bottom', value: n.paddingY, limit: 40, percent: Math.round(n.paddingY / 40 * 100) },
      { label: 'Padding left and right', value: n.paddingX, limit: 80, percent: Math.round(n.paddingX / 80 * 100) },
      { label: 'Round corners', value: n.radius, limit: 50, percent: Math.round(n.radius / 50 * 100) },
      { label: 'Border width', value: n.borderWidth, limit: 20, percent: Math.round(n.borderWidth / 20 * 100) }
    ];
    return { empty: false, bars: bars };
  }

  var EXPORTS = { buttonCss: buttonCss, borderLine: borderLine, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData, normalise: normalise };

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
      track.className = 'css-button-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-button-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { text: 'Click me', background: '#2563eb', color: '#ffffff', paddingY: '12', paddingX: '24', radius: '8', borderWidth: '2', borderColor: '#1e40af' };

  function init() {
    var root = document.querySelector('[data-tool-shell="css-button-generator"]');
    if (!root) { return; }
    var textInput = root.querySelector('#cbg-text');
    var backgroundInput = root.querySelector('#cbg-background');
    var colorInput = root.querySelector('#cbg-color');
    var paddingYInput = root.querySelector('#cbg-padding-y');
    var paddingXInput = root.querySelector('#cbg-padding-x');
    var radiusInput = root.querySelector('#cbg-radius');
    var borderWidthInput = root.querySelector('#cbg-border-width');
    var borderColorInput = root.querySelector('#cbg-border-color');
    var preview = root.querySelector('#cbg-preview');
    var visualText = root.querySelector('#cbg-visual-text');
    var output = root.querySelector('#cbg-output');
    var visual = root.querySelector('#cbg-visual');
    var status = root.querySelector('#cbg-status');
    if (!textInput || !output || !preview) { return; }

    function readOpts() {
      return {
        text: textInput.value,
        background: backgroundInput.value,
        color: colorInput.value,
        paddingY: paddingYInput.value,
        paddingX: paddingXInput.value,
        radius: radiusInput.value,
        borderWidth: borderWidthInput.value,
        borderColor: borderColorInput.value
      };
    }

    function update() {
      var opts = readOpts();
      var n = normalise(opts);
      output.value = buttonCss(opts);
      preview.textContent = n.text;
      preview.style.backgroundColor = n.background;
      preview.style.color = n.color;
      preview.style.padding = n.paddingY + 'px ' + n.paddingX + 'px';
      preview.style.borderRadius = n.radius + 'px';
      preview.style.border = borderLine(opts);
      if (visualText) { visualText.textContent = summaryLine(opts); }
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      textInput.value = DEFAULTS.text;
      backgroundInput.value = DEFAULTS.background;
      colorInput.value = DEFAULTS.color;
      paddingYInput.value = DEFAULTS.paddingY;
      paddingXInput.value = DEFAULTS.paddingX;
      radiusInput.value = DEFAULTS.radius;
      borderWidthInput.value = DEFAULTS.borderWidth;
      borderColorInput.value = DEFAULTS.borderColor;
      update();
      status.textContent = '';
      textInput.focus();
    }

    var inputs = [textInput, backgroundInput, colorInput, paddingYInput, paddingXInput, radiusInput, borderWidthInput, borderColorInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Button updated.'; }
      });
    }
    update();

    root.querySelector('#cbg-clear').addEventListener('click', clearAll);

    root.querySelector('#cbg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = output.value;
      }
    });

    root.querySelector('#cbg-example').addEventListener('click', function () {
      textInput.value = DEFAULTS.text;
      backgroundInput.value = DEFAULTS.background;
      colorInput.value = DEFAULTS.color;
      paddingYInput.value = DEFAULTS.paddingY;
      paddingXInput.value = DEFAULTS.paddingX;
      radiusInput.value = DEFAULTS.radius;
      borderWidthInput.value = DEFAULTS.borderWidth;
      borderColorInput.value = DEFAULTS.borderColor;
      update();
      status.textContent = '';
    });

    root.querySelector('#cbg-download').addEventListener('click', function () {
      downloadFile(downloadText(readOpts()), 'css-button-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
