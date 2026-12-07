(function () {
  'use strict';

  function isHexColor(color) {
    return typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color);
  }

  function roundOne(value) {
    return Math.round(value * 10) / 10;
  }

  function blobPoints(points, radii) {
    var count = Math.floor(Number(points));
    if (!isFinite(count) || count < 3 || count > 12) { return []; }
    if (!radii || radii.length !== count) { return []; }
    var list = [];
    for (var i = 0; i < count; i++) {
      var radius = Number(radii[i]);
      if (!isFinite(radius) || radius < 10 || radius > 200) { return []; }
      var angle = i * 2 * Math.PI / count;
      list.push({ x: roundOne(100 + radius * Math.cos(angle)), y: roundOne(100 + radius * Math.sin(angle)) });
    }
    return list;
  }

  function buildBlob(points, radii) {
    var list = blobPoints(points, radii);
    if (list.length === 0) { return ''; }
    var path = 'M' + list[0].x + ',' + list[0].y;
    for (var i = 1; i < list.length; i++) {
      var prev = list[i - 1];
      var curr = list[i];
      var midX = roundOne((prev.x + curr.x) / 2);
      path += ' C' + midX + ',' + prev.y + ' ' + midX + ',' + curr.y + ' ' + curr.x + ',' + curr.y;
    }
    var last = list[list.length - 1];
    var first = list[0];
    var closeMidX = roundOne((last.x + first.x) / 2);
    path += ' C' + closeMidX + ',' + last.y + ' ' + closeMidX + ',' + first.y + ' ' + first.x + ',' + first.y + ' Z';
    return path;
  }

  function buildBlobSvg(points, radii, color) {
    var path = buildBlob(points, radii);
    if (!path || !isHexColor(color)) { return ''; }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><path d="' + path + '" fill="' + color + '"/></svg>';
  }

  function randomRadii(points) {
    var count = Math.floor(Number(points));
    if (!isFinite(count) || count < 3 || count > 12) { return []; }
    var values = [];
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      var raw = new Uint32Array(count);
      crypto.getRandomValues(raw);
      for (var i = 0; i < count; i++) {
        values.push(50 + (raw[i] % 51));
      }
      return values;
    }
    for (var j = 0; j < count; j++) {
      values.push(50 + Math.floor(Math.random() * 51));
    }
    return values;
  }

  function blobBars(points, radii) {
    var list = blobPoints(points, radii);
    if (list.length === 0) { return []; }
    var biggest = 0;
    for (var i = 0; i < radii.length; i++) {
      if (Number(radii[i]) > biggest) { biggest = Number(radii[i]); }
    }
    if (biggest === 0) { biggest = 1; }
    var bars = [];
    for (var j = 0; j < radii.length; j++) {
      bars.push({ label: 'Point ' + (j + 1) + ': radius ' + radii[j], value: Number(radii[j]), percent: Number(radii[j]) / biggest * 100 });
    }
    return bars;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isHexColor: isHexColor, blobPoints: blobPoints, buildBlob: buildBlob, buildBlobSvg: buildBlobSvg, randomRadii: randomRadii, blobBars: blobBars };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="blob-shape-generator"]');
    if (!root) { return; }
    var pointsField = root.querySelector('#blob-shape-generator-points');
    var colorField = root.querySelector('#blob-shape-generator-color');
    var result = root.querySelector('#blob-shape-generator-result');
    var status = root.querySelector('#blob-shape-generator-status');
    var visual = root.querySelector('#blob-shape-generator-visual');
    var preview = root.querySelector('#blob-shape-generator-preview');
    if (!pointsField || !colorField || !result) { return; }

    var currentRadii = [];

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var bars = blobBars(pointsField.value, currentRadii);
      if (bars.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a point count and colour to see the blob points.';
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
        track.className = 'blob-shape-generator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'blob-shape-generator-visual-bar';
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visual.appendChild(row);
      }
    }

    function generate() {
      var code = buildBlobSvg(pointsField.value, currentRadii, colorField.value);
      if (!code) {
        result.textContent = 'Enter a point count from 3 to 12 and pick a colour.';
        preview.innerHTML = '';
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a point count and colour to see the blob.';
        preview.appendChild(emptyLine);
        if (status) { status.textContent = ''; }
        renderVisual();
        return;
      }
      result.textContent = code;
      preview.innerHTML = code;
      if (status) { status.textContent = 'Blob made with ' + pointsField.value + ' points.'; }
      renderVisual();
    }

    function loadExample() {
      pointsField.value = '8';
      colorField.value = '#2563eb';
      currentRadii = randomRadii(8);
      generate();
      if (status) { status.textContent = 'Example loaded: a random blob with 8 points, colour #2563eb. Press Try an example again for a new shape.'; }
    }

    function clearAll() {
      pointsField.value = '8';
      colorField.value = '#2563eb';
      currentRadii = [];
      result.textContent = 'Pick a point count and colour to make a blob shape.';
      preview.innerHTML = '';
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Pick a point count and colour to see the blob.';
      preview.appendChild(emptyLine);
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    pointsField.addEventListener('input', function () {
      currentRadii = randomRadii(pointsField.value);
      generate();
    });
    colorField.addEventListener('input', generate);

    root.querySelector('#blob-shape-generator-example').addEventListener('click', loadExample);

    root.querySelector('#blob-shape-generator-copy').addEventListener('click', function () {
      var line = result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#blob-shape-generator-download').addEventListener('click', function () {
      var code = result.textContent;
      if (!code || code.indexOf('<svg') !== 0) {
        if (status) { status.textContent = 'Make a blob first, then download the result.'; }
        return;
      }
      var blob = new Blob([code], { type: 'image/svg+xml' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'blob.svg');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#blob-shape-generator-clear').addEventListener('click', clearAll);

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
