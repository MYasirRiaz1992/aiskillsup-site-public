(function () {
  'use strict';

  function isHexColor(color) {
    return typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color);
  }

  function validSize(size) {
    var sizeValue = Math.floor(Number(size));
    if (!isFinite(sizeValue) || sizeValue < 4 || sizeValue > 200) { return 0; }
    return sizeValue;
  }

  function patternShape(type, size, color) {
    var sizeValue = validSize(size);
    if (sizeValue === 0 || !isHexColor(color)) { return ''; }
    var half = sizeValue / 2;
    if (type === 'dots') {
      return '<circle cx="' + half + '" cy="' + half + '" r="' + (sizeValue / 5) + '" fill="' + color + '"/>';
    }
    if (type === 'lines') {
      return '<line x1="0" y1="' + half + '" x2="' + sizeValue + '" y2="' + half + '" stroke="' + color + '" stroke-width="2"/>';
    }
    if (type === 'grid') {
      return '<path d="M' + sizeValue + ' 0H0V' + sizeValue + '" fill="none" stroke="' + color + '" stroke-width="1"/>';
    }
    if (type === 'checkerboard') {
      return '<rect width="' + half + '" height="' + half + '" fill="' + color + '"/><rect x="' + half + '" y="' + half + '" width="' + half + '" height="' + half + '" fill="' + color + '"/>';
    }
    return '';
  }

  function buildPattern(type, size, color) {
    var shape = patternShape(type, size, color);
    if (!shape) { return ''; }
    var sizeValue = validSize(size);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + sizeValue + '" height="' + sizeValue + '" viewBox="0 0 ' + sizeValue + ' ' + sizeValue + '"><defs><pattern id="tile" width="' + sizeValue + '" height="' + sizeValue + '" patternUnits="userSpaceOnUse">' + shape + '</pattern></defs><rect width="' + sizeValue + '" height="' + sizeValue + '" fill="url(#tile)"/></svg>';
  }

  function buildPatternPreview(type, size, color) {
    var shape = patternShape(type, size, color);
    if (!shape) { return ''; }
    var sizeValue = validSize(size);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120" viewBox="0 0 240 120"><defs><pattern id="tile" width="' + sizeValue + '" height="' + sizeValue + '" patternUnits="userSpaceOnUse">' + shape + '</pattern></defs><rect width="240" height="120" fill="url(#tile)"/></svg>';
  }

  function patternBars(type, size) {
    var sizeValue = validSize(size);
    if (sizeValue === 0) { return []; }
    var shapesPerTile = type === 'checkerboard' ? 2 : 1;
    var biggest = Math.max(sizeValue, sizeValue * sizeValue, shapesPerTile);
    return [
      { label: 'Tile size: ' + sizeValue + ' pixels', value: sizeValue, percent: sizeValue / biggest * 100 },
      { label: 'Tile area: ' + (sizeValue * sizeValue) + ' square pixels', value: sizeValue * sizeValue, percent: sizeValue * sizeValue / biggest * 100 },
      { label: 'Shapes per tile: ' + shapesPerTile, value: shapesPerTile, percent: shapesPerTile / biggest * 100 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isHexColor: isHexColor, patternShape: patternShape, buildPattern: buildPattern, buildPatternPreview: buildPatternPreview, patternBars: patternBars };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="pattern-generator"]');
    if (!root) { return; }
    var typeField = root.querySelector('#pattern-generator-type');
    var sizeField = root.querySelector('#pattern-generator-size');
    var colorField = root.querySelector('#pattern-generator-color');
    var result = root.querySelector('#pattern-generator-result');
    var status = root.querySelector('#pattern-generator-status');
    var visual = root.querySelector('#pattern-generator-visual');
    var preview = root.querySelector('#pattern-generator-preview');
    if (!typeField || !sizeField || !colorField || !result) { return; }

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var bars = patternBars(typeField.value, sizeField.value);
      if (bars.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a pattern type, size and colour to see the tile size.';
        visual.appendChild(emptyLine);
        return;
      }
      for (var i = 0; i < bars.length; i++) {
        var bar = bars[i];
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.className = 'pattern-generator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'pattern-generator-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function generate() {
      var code = buildPattern(typeField.value, sizeField.value, colorField.value);
      if (!code) {
        result.textContent = 'Enter a tile size from 4 to 200 and pick a colour.';
        preview.innerHTML = '';
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a pattern type, size and colour to see the pattern.';
        preview.appendChild(emptyLine);
        if (status) { status.textContent = ''; }
        renderVisual();
        return;
      }
      result.textContent = code;
      preview.innerHTML = buildPatternPreview(typeField.value, sizeField.value, colorField.value);
      if (status) { status.textContent = 'Pattern made: ' + typeField.value + ', tile size ' + sizeField.value + ' pixels.'; }
      renderVisual();
    }

    function loadExample() {
      typeField.value = 'dots';
      sizeField.value = '20';
      colorField.value = '#2563eb';
      generate();
      if (status) { status.textContent = 'Example loaded: dots pattern, tile size 20 pixels, colour #2563eb.'; }
    }

    function clearAll() {
      typeField.value = 'dots';
      sizeField.value = '20';
      colorField.value = '#2563eb';
      result.textContent = 'Pick a pattern type, size and colour to make an SVG pattern.';
      preview.innerHTML = '';
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Pick a pattern type, size and colour to see the pattern.';
      preview.appendChild(emptyLine);
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    typeField.addEventListener('change', generate);
    sizeField.addEventListener('input', generate);
    colorField.addEventListener('input', generate);

    root.querySelector('#pattern-generator-example').addEventListener('click', loadExample);

    root.querySelector('#pattern-generator-copy').addEventListener('click', function () {
      var line = result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#pattern-generator-download').addEventListener('click', function () {
      var code = result.textContent;
      if (!code || code.indexOf('<svg') !== 0) {
        if (status) { status.textContent = 'Make a pattern first, then download the result.'; }
        return;
      }
      var blob = new Blob([code], { type: 'image/svg+xml' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'pattern.svg');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#pattern-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
