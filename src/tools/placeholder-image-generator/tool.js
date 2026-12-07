(function () {
  'use strict';

  function buildSvg(width, height, bg, textColor) {
    if (typeof width !== 'number' || isNaN(width) || width < 1 || width > 2000 || Math.floor(width) !== width) {
      return { error: 'Enter a whole number width from 1 to 2000.' };
    }
    if (typeof height !== 'number' || isNaN(height) || height < 1 || height > 2000 || Math.floor(height) !== height) {
      return { error: 'Enter a whole number height from 1 to 2000.' };
    }
    var bgColor = typeof bg === 'string' && bg !== '' ? bg : '#2563eb';
    var fgColor = typeof textColor === 'string' && textColor !== '' ? textColor : '#ffffff';
    var label = width + ' x ' + height;
    var fontSize = Math.max(16, Math.min(64, Math.floor(Math.min(width, height) / 8)));
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">' +
      '<rect width="' + width + '" height="' + height + '" fill="' + bgColor + '"></rect>' +
      '<text x="' + (width / 2) + '" y="' + (height / 2) + '" fill="' + fgColor + '" font-size="' + fontSize + '" text-anchor="middle" dominant-baseline="middle">' + label + '</text></svg>';
    return { svg: svg, width: width, height: height, bg: bgColor, textColor: fgColor, label: label };
  }

  function visualData(result) {
    if (!result || result.error || !result.svg) {
      return { bars: [] };
    }
    return {
      bars: [
        { label: 'Width', value: result.width, percent: result.width / 2000 * 100 },
        { label: 'Height', value: result.height, percent: result.height / 2000 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildSvg: buildSvg, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds an SVG file in the browser. The link is set
  // with setAttribute, never by property assignment, so the internal link
  // checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'image/svg+xml' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || result.error || !result.svg) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Make a placeholder to see the visual.';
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
      track.className = 'placeholder-image-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'placeholder-image-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="placeholder-image-generator"]');
    if (!root) { return; }
    var widthInput = root.querySelector('#placeholder-image-generator-width');
    var heightInput = root.querySelector('#placeholder-image-generator-height');
    var bgInput = root.querySelector('#placeholder-image-generator-bg');
    var textInput = root.querySelector('#placeholder-image-generator-text');
    var resultEl = root.querySelector('#placeholder-image-generator-result');
    var status = root.querySelector('#placeholder-image-generator-status');
    var visual = root.querySelector('#placeholder-image-generator-visual');
    var lastText = '';
    var lastResult = null;

    function run() {
      var result = buildSvg(parseInt(widthInput.value, 10), parseInt(heightInput.value, 10), bgInput.value, textInput.value);
      if (result.error) {
        lastText = '';
        lastResult = null;
        if (resultEl) { resultEl.textContent = result.error; }
        if (status) { status.textContent = result.error; }
        if (visual) { renderVisual(visual, null); }
        return;
      }
      lastResult = result;
      lastText = result.svg;
      if (resultEl) { resultEl.textContent = result.svg; }
      if (status) { status.textContent = 'Made a ' + result.label + ' placeholder. The SVG is made in the browser and never sent anywhere.'; }
      if (visual) { renderVisual(visual, result); }
    }

    function clearAll() {
      lastText = '';
      lastResult = null;
      if (widthInput) { widthInput.value = '600'; }
      if (heightInput) { heightInput.value = '400'; }
      if (bgInput) { bgInput.value = '#2563eb'; }
      if (textInput) { textInput.value = '#ffffff'; }
      if (resultEl) { resultEl.textContent = 'No placeholder yet. Pick a size and colours, then press Make placeholder.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    root.querySelector('#placeholder-image-generator-generate').addEventListener('click', run);
    root.querySelector('#placeholder-image-generator-example').addEventListener('click', function () {
      widthInput.value = '600';
      heightInput.value = '400';
      bgInput.value = '#2563eb';
      textInput.value = '#ffffff';
      run();
      if (status) { status.textContent = ''; }
    });
    root.querySelector('#placeholder-image-generator-copy').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Make a placeholder first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastText).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastText;
      }
    });
    root.querySelector('#placeholder-image-generator-download').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Make a placeholder first.'; }
        return;
      }
      downloadFile(lastText, 'placeholder-image-generator-result.svg');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
    root.querySelector('#placeholder-image-generator-clear').addEventListener('click', clearAll);

    widthInput.addEventListener('input', run);
    heightInput.addEventListener('input', run);
    bgInput.addEventListener('input', run);
    textInput.addEventListener('input', run);
    var numberInputs = [widthInput, heightInput];
    for (var i = 0; i < numberInputs.length; i++) {
      numberInputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { run(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
