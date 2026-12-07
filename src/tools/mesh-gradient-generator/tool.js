(function () {
  'use strict';

  function isHexColor(color) {
    return typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color);
  }

  function meshBackground(colors) {
    if (!colors || colors.length !== 4) { return ''; }
    for (var i = 0; i < 4; i++) {
      if (!isHexColor(colors[i])) { return ''; }
    }
    var spots = ['20% 20%', '80% 20%', '20% 80%', '80% 80%'];
    var parts = [];
    for (var j = 0; j < 4; j++) {
      parts.push('radial-gradient(at ' + spots[j] + ', ' + colors[j] + ' 0%, transparent 55%)');
    }
    return parts.join(', ');
  }

  function buildMesh(colors) {
    var background = meshBackground(colors);
    if (!background) { return ''; }
    return 'background: ' + background + ';\nbackground-color: ' + colors[0] + ';';
  }

  function meshBars(colors) {
    if (!colors || colors.length !== 4) { return []; }
    var bars = [];
    for (var i = 0; i < 4; i++) {
      if (!isHexColor(colors[i])) { return []; }
      bars.push({ label: 'Colour ' + (i + 1) + ': ' + colors[i], value: 25, percent: 25 });
    }
    return bars;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isHexColor: isHexColor, meshBackground: meshBackground, buildMesh: buildMesh, meshBars: meshBars };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="mesh-gradient-generator"]');
    if (!root) { return; }
    var colorFields = [
      root.querySelector('#mesh-gradient-generator-color-1'),
      root.querySelector('#mesh-gradient-generator-color-2'),
      root.querySelector('#mesh-gradient-generator-color-3'),
      root.querySelector('#mesh-gradient-generator-color-4')
    ];
    var result = root.querySelector('#mesh-gradient-generator-result');
    var status = root.querySelector('#mesh-gradient-generator-status');
    var visual = root.querySelector('#mesh-gradient-generator-visual');
    var preview = root.querySelector('#mesh-gradient-generator-preview');
    if (!colorFields[0] || !colorFields[1] || !colorFields[2] || !colorFields[3] || !result) { return; }

    var exampleColors = ['#2563eb', '#7c3aed', '#f59e0b', '#10b981'];

    function readColors() {
      var colors = [];
      for (var i = 0; i < 4; i++) {
        colors.push(colorFields[i].value);
      }
      return colors;
    }

    function renderVisual(colors) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var bars = meshBars(colors);
      if (bars.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick four colours to see the colour mix.';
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
        track.className = 'mesh-gradient-generator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'mesh-gradient-generator-visual-bar';
        fill.style.width = bar.percent + '%';
        fill.style.background = colors[i];
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function generate() {
      var colors = readColors();
      var code = buildMesh(colors);
      if (!code) {
        result.textContent = 'Pick four colours to make a mesh gradient.';
        preview.style.background = '';
        if (status) { status.textContent = ''; }
        renderVisual(colors);
        return;
      }
      result.textContent = code;
      preview.style.background = meshBackground(colors);
      if (status) { status.textContent = 'Gradient made from ' + colors.join(', ') + '.'; }
      renderVisual(colors);
    }

    function loadExample() {
      for (var i = 0; i < 4; i++) {
        colorFields[i].value = exampleColors[i];
      }
      generate();
      if (status) { status.textContent = 'Example loaded: blue, purple, amber and green.'; }
    }

    function clearAll() {
      for (var i = 0; i < 4; i++) {
        colorFields[i].value = exampleColors[i];
      }
      result.textContent = 'Pick four colours to make a mesh gradient.';
      preview.style.background = '';
      preview.innerHTML = '';
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Pick four colours to see the gradient.';
      preview.appendChild(emptyLine);
      if (status) { status.textContent = ''; }
      renderVisual(readColors());
    }

    for (var k = 0; k < 4; k++) {
      colorFields[k].addEventListener('input', generate);
    }

    root.querySelector('#mesh-gradient-generator-example').addEventListener('click', loadExample);

    root.querySelector('#mesh-gradient-generator-copy').addEventListener('click', function () {
      var line = result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#mesh-gradient-generator-download').addEventListener('click', function () {
      var code = result.textContent;
      if (!code || code.indexOf('background:') !== 0) {
        if (status) { status.textContent = 'Make a gradient first, then download the result.'; }
        return;
      }
      var blob = new Blob([code], { type: 'text/css' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'mesh-gradient.css');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#mesh-gradient-generator-clear').addEventListener('click', clearAll);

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
