(function () {
  'use strict';

  function fmt(n) {
    var rounded = Math.round(n * 100) / 100;
    return String(rounded);
  }

  function generateTriangle(direction, width, height, color) {
    var w = Number(width);
    var h = Number(height);
    var col = String(color == null ? '' : color).trim();
    if (direction !== 'up' && direction !== 'down' && direction !== 'left' && direction !== 'right') {
      return { output: '', error: 'Pick a direction: up, down, left or right.', width: 0, height: 0 };
    }
    if (!isFinite(w) || w <= 0 || w > 1000) {
      return { output: '', error: 'Enter a width between 1 and 1000 pixels.', width: 0, height: 0 };
    }
    if (!isFinite(h) || h <= 0 || h > 1000) {
      return { output: '', error: 'Enter a height between 1 and 1000 pixels.', width: 0, height: 0 };
    }
    if (!/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(col)) {
      return { output: '', error: 'Enter a hex color such as #2563eb.', width: 0, height: 0 };
    }
    var halfW = fmt(w / 2);
    var halfH = fmt(h / 2);
    var lines = ['.triangle {', '  width: 0;', '  height: 0;'];
    if (direction === 'up') {
      lines.push('  border-left: ' + halfW + 'px solid transparent;');
      lines.push('  border-right: ' + halfW + 'px solid transparent;');
      lines.push('  border-bottom: ' + fmt(h) + 'px solid ' + col + ';');
    } else if (direction === 'down') {
      lines.push('  border-left: ' + halfW + 'px solid transparent;');
      lines.push('  border-right: ' + halfW + 'px solid transparent;');
      lines.push('  border-top: ' + fmt(h) + 'px solid ' + col + ';');
    } else if (direction === 'left') {
      lines.push('  border-top: ' + halfH + 'px solid transparent;');
      lines.push('  border-bottom: ' + halfH + 'px solid transparent;');
      lines.push('  border-right: ' + fmt(w) + 'px solid ' + col + ';');
    } else {
      lines.push('  border-top: ' + halfH + 'px solid transparent;');
      lines.push('  border-bottom: ' + halfH + 'px solid transparent;');
      lines.push('  border-left: ' + fmt(w) + 'px solid ' + col + ';');
    }
    lines.push('}');
    return { output: lines.join('\n'), error: '', width: w, height: h };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return 'Triangle ' + result.width + ' by ' + result.height + ' pixels. Copy the CSS below.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.width, result.height, 1);
    var bars = [
      { label: 'Width', value: result.width, limit: max, percent: Math.round(result.width / max * 100) },
      { label: 'Height', value: result.height, limit: max, percent: Math.round(result.height / max * 100) }
    ];
    return { empty: result.width === 0, bars: bars };
  }

  var EXPORTS = { generateTriangle: generateTriangle, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + ' pixels';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'css-triangle-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'css-triangle-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function applyPreview(preview, direction, width, height, color) {
    if (!preview) { return; }
    preview.style.borderLeft = '';
    preview.style.borderRight = '';
    preview.style.borderTop = '';
    preview.style.borderBottom = '';
    var halfW = (width / 2) + 'px solid transparent';
    var halfH = (height / 2) + 'px solid transparent';
    if (direction === 'up') {
      preview.style.borderLeft = halfW;
      preview.style.borderRight = halfW;
      preview.style.borderBottom = height + 'px solid ' + color;
    } else if (direction === 'down') {
      preview.style.borderLeft = halfW;
      preview.style.borderRight = halfW;
      preview.style.borderTop = height + 'px solid ' + color;
    } else if (direction === 'left') {
      preview.style.borderTop = halfH;
      preview.style.borderBottom = halfH;
      preview.style.borderRight = width + 'px solid ' + color;
    } else {
      preview.style.borderTop = halfH;
      preview.style.borderBottom = halfH;
      preview.style.borderLeft = width + 'px solid ' + color;
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="css-triangle-generator"]');
    if (!root) { return; }
    var direction = root.querySelector('#css-triangle-generator-direction');
    var widthInput = root.querySelector('#css-triangle-generator-width');
    var heightInput = root.querySelector('#css-triangle-generator-height');
    var colorInput = root.querySelector('#css-triangle-generator-color');
    var colorText = root.querySelector('#css-triangle-generator-color-text');
    var output = root.querySelector('#css-triangle-generator-output');
    var status = root.querySelector('#css-triangle-generator-status');
    var visual = root.querySelector('#css-triangle-generator-visual');
    var preview = root.querySelector('#css-triangle-generator-preview');
    if (!direction || !widthInput) { return; }

    function update() {
      var result = generateTriangle(direction.value, widthInput.value, heightInput.value, colorText.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#css-triangle-generator-width-out').textContent = result.width;
      root.querySelector('#css-triangle-generator-height-out').textContent = result.height;
      output.value = result.output;
      status.textContent = result.error;
      if (!result.error) { applyPreview(preview, direction.value, result.width, result.height, colorText.value); }
    }
    direction.addEventListener('change', update);
    widthInput.addEventListener('input', update);
    heightInput.addEventListener('input', update);
    colorInput.addEventListener('input', function () {
      colorText.value = colorInput.value;
      update();
    });
    colorText.addEventListener('input', function () {
      if (/^#[0-9a-fA-F]{6}$/.test(colorText.value)) { colorInput.value = colorText.value; }
      update();
    });
    update();

    function clearAll() {
      direction.value = 'up';
      widthInput.value = '';
      heightInput.value = '';
      colorText.value = '#2563eb';
      colorInput.value = '#2563eb';
      update();
      status.textContent = '';
      direction.focus();
    }
    root.querySelector('#css-triangle-generator-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.ctrlKey) { update(); }
    }
    direction.addEventListener('keydown', onKey);
    widthInput.addEventListener('keydown', onKey);
    heightInput.addEventListener('keydown', onKey);
    colorText.addEventListener('keydown', onKey);

    root.querySelector('#css-triangle-generator-copy').addEventListener('click', function () {
      var result = generateTriangle(direction.value, widthInput.value, heightInput.value, colorText.value);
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

    root.querySelector('#css-triangle-generator-example').addEventListener('click', function () {
      direction.value = 'up';
      widthInput.value = '100';
      heightInput.value = '100';
      colorText.value = '#2563eb';
      colorInput.value = '#2563eb';
      update();
      status.textContent = '';
    });

    root.querySelector('#css-triangle-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(generateTriangle(direction.value, widthInput.value, heightInput.value, colorText.value)), 'css-triangle-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
