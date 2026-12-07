(function () {
  'use strict';

  function isHexColor(color) {
    return typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color);
  }

  function buildWave(width, height, waves, color) {
    var widthValue = Math.floor(Number(width));
    var heightValue = Math.floor(Number(height));
    var waveCount = Math.floor(Number(waves));
    if (!isFinite(widthValue) || widthValue < 100 || widthValue > 2000) { return ''; }
    if (!isFinite(heightValue) || heightValue < 20 || heightValue > 600) { return ''; }
    if (!isFinite(waveCount) || waveCount < 1 || waveCount > 10) { return ''; }
    if (!isHexColor(color)) { return ''; }
    var mid = heightValue / 2;
    var amp = heightValue / 4;
    var segment = widthValue / waveCount;
    var path = 'M0,' + heightValue + ' L0,' + mid;
    for (var i = 0; i < waveCount; i++) {
      var x0 = i * segment;
      var x1 = (i + 1) * segment;
      var rise = i % 2 === 0 ? 1 : -1;
      path += ' C' + (x0 + segment * 0.25) + ',' + (mid - amp * rise) + ' ' + (x0 + segment * 0.75) + ',' + (mid + amp * rise) + ' ' + x1 + ',' + mid;
    }
    path += ' L' + widthValue + ',' + heightValue + ' Z';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + widthValue + '" height="' + heightValue + '" viewBox="0 0 ' + widthValue + ' ' + heightValue + '"><path d="' + path + '" fill="' + color + '"/></svg>';
  }

  function waveBars(width, height, waves) {
    var widthValue = Math.floor(Number(width));
    var heightValue = Math.floor(Number(height));
    var waveCount = Math.floor(Number(waves));
    if (!isFinite(widthValue) || !isFinite(heightValue) || !isFinite(waveCount)) { return []; }
    if (widthValue < 100 || heightValue < 20 || waveCount < 1) { return []; }
    var biggest = Math.max(widthValue, heightValue, waveCount, 1);
    return [
      { label: 'Width: ' + widthValue + ' pixels', value: widthValue, percent: widthValue / biggest * 100 },
      { label: 'Height: ' + heightValue + ' pixels', value: heightValue, percent: heightValue / biggest * 100 },
      { label: 'Waves: ' + waveCount, value: waveCount, percent: waveCount / biggest * 100 },
      { label: 'Wave height: ' + Math.round(heightValue / 2) + ' pixels', value: Math.round(heightValue / 2), percent: Math.round(heightValue / 2) / biggest * 100 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isHexColor: isHexColor, buildWave: buildWave, waveBars: waveBars };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="svg-wave-generator"]');
    if (!root) { return; }
    var widthField = root.querySelector('#svg-wave-generator-width');
    var heightField = root.querySelector('#svg-wave-generator-height');
    var wavesField = root.querySelector('#svg-wave-generator-waves');
    var colorField = root.querySelector('#svg-wave-generator-color');
    var result = root.querySelector('#svg-wave-generator-result');
    var status = root.querySelector('#svg-wave-generator-status');
    var visual = root.querySelector('#svg-wave-generator-visual');
    var preview = root.querySelector('#svg-wave-generator-preview');
    if (!widthField || !heightField || !wavesField || !colorField || !result) { return; }

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var bars = waveBars(widthField.value, heightField.value, wavesField.value);
      if (bars.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a width, height, wave count and colour to see the wave size.';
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
        track.className = 'svg-wave-generator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'svg-wave-generator-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function generate() {
      var code = buildWave(widthField.value, heightField.value, wavesField.value, colorField.value);
      if (!code) {
        result.textContent = 'Enter a width from 100 to 2000, a height from 20 to 600, and a wave count from 1 to 10.';
        preview.innerHTML = '';
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a width, height, wave count and colour to see the wave.';
        preview.appendChild(emptyLine);
        if (status) { status.textContent = ''; }
        renderVisual();
        return;
      }
      result.textContent = code;
      preview.innerHTML = code;
      if (status) { status.textContent = 'Wave made: ' + widthField.value + ' by ' + heightField.value + ' pixels, ' + wavesField.value + ' waves.'; }
      renderVisual();
    }

    function loadExample() {
      widthField.value = '600';
      heightField.value = '120';
      wavesField.value = '3';
      colorField.value = '#2563eb';
      generate();
      if (status) { status.textContent = 'Example loaded: 600 by 120 pixels, 3 waves, colour #2563eb.'; }
    }

    function clearAll() {
      widthField.value = '600';
      heightField.value = '120';
      wavesField.value = '3';
      colorField.value = '#2563eb';
      result.textContent = 'Pick a width, height, wave count and colour to make an SVG wave.';
      preview.innerHTML = '';
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Pick a width, height, wave count and colour to see the wave.';
      preview.appendChild(emptyLine);
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    widthField.addEventListener('input', generate);
    heightField.addEventListener('input', generate);
    wavesField.addEventListener('input', generate);
    colorField.addEventListener('input', generate);

    root.querySelector('#svg-wave-generator-example').addEventListener('click', loadExample);

    root.querySelector('#svg-wave-generator-copy').addEventListener('click', function () {
      var line = result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#svg-wave-generator-download').addEventListener('click', function () {
      var code = result.textContent;
      if (!code || code.indexOf('<svg') !== 0) {
        if (status) { status.textContent = 'Make a wave first, then download the result.'; }
        return;
      }
      var blob = new Blob([code], { type: 'image/svg+xml' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'wave.svg');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#svg-wave-generator-clear').addEventListener('click', clearAll);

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
