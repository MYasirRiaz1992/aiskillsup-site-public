(function () {
  'use strict';

  var VALID_SIZES = [256, 512, 1024];
  var DENSITY_PROBABILITIES = { low: 0.1, medium: 0.3, high: 0.6 };

  function parseSize(input) {
    var n = parseInt(input, 10);
    if (VALID_SIZES.indexOf(n) !== -1) { return n; }
    return 256;
  }

  function parseDensity(input) {
    if (typeof input !== 'string') { return 'medium'; }
    var s = input.replace(/^\s+|\s+$/g, '').toLowerCase();
    if (s === 'low' || s === 'medium' || s === 'high') { return s; }
    return 'medium';
  }

  function densityProbability(density) {
    var d = parseDensity(density);
    return DENSITY_PROBABILITIES[d];
  }

  function generateNoisePixels(size, density, randFn) {
    var s = parseSize(size);
    var prob = densityProbability(density);
    var rand = (typeof randFn === 'function') ? randFn : Math.random;
    var total = s * s;
    var pixels = new Array(total);
    for (var i = 0; i < total; i++) {
      pixels[i] = (rand() < prob) ? 1 : 0;
    }
    return pixels;
  }

  function countNoisePixels(pixels) {
    if (!pixels || typeof pixels.length !== 'number') { return 0; }
    var count = 0;
    for (var i = 0; i < pixels.length; i++) {
      if (pixels[i] === 1) { count += 1; }
    }
    return count;
  }

  function noiseSummary(size, density, pixels) {
    var s = parseSize(size);
    var d = parseDensity(density);
    var count = countNoisePixels(pixels);
    var total = s * s;
    return 'Size ' + s + ' by ' + s + ' pixels, density ' + d + ', ' + count + ' noise pixels out of ' + total + '. The texture is made in the browser.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseSize: parseSize, parseDensity: parseDensity, densityProbability: densityProbability, generateNoisePixels: generateNoisePixels, countNoisePixels: countNoisePixels, noiseSummary: noiseSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="noise-texture-generator"]');
    if (!root) { return; }
    var sizeField = root.querySelector('#noise-texture-generator-size');
    var densityField = root.querySelector('#noise-texture-generator-density');
    var canvas = root.querySelector('#noise-texture-generator-canvas');
    var result = root.querySelector('#noise-texture-generator-result');
    var status = root.querySelector('#noise-texture-generator-status');
    if (!sizeField || !densityField || !canvas || !result) { return; }

    var lastSummary = '';
    var lastPixels = [];

    function render() {
      var s = parseSize(sizeField.value);
      var d = parseDensity(densityField.value);
      lastPixels = generateNoisePixels(s, d);
      canvas.width = s;
      canvas.height = s;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        result.textContent = 'This browser cannot draw on a canvas, so the texture cannot be shown here.';
        return;
      }
      var imageData = ctx.createImageData(s, s);
      for (var i = 0; i < lastPixels.length; i++) {
        var v = (lastPixels[i] === 1) ? 255 : 0;
        imageData.data[i * 4] = v;
        imageData.data[i * 4 + 1] = v;
        imageData.data[i * 4 + 2] = v;
        imageData.data[i * 4 + 3] = 255;
      }
      ctx.putImageData(imageData, 0, 0);
      lastSummary = noiseSummary(s, d, lastPixels);
      result.textContent = lastSummary;
    }

    function loadExample() {
      sizeField.value = '512';
      densityField.value = 'medium';
      render();
      if (status) { status.textContent = 'Example loaded. A 512 by 512 texture at medium density.'; }
    }

    function clearAll() {
      sizeField.value = '256';
      densityField.value = 'medium';
      lastSummary = '';
      lastPixels = [];
      result.textContent = 'Pick a size and a density, then press Generate texture.';
      if (status) { status.textContent = ''; }
      var ctx = canvas.getContext('2d');
      if (ctx) { ctx.clearRect(0, 0, canvas.width, canvas.height); }
    }

    root.querySelector('#noise-texture-generator-generate').addEventListener('click', function () {
      render();
      if (status) { status.textContent = 'Texture generated.'; }
    });

    root.querySelector('#noise-texture-generator-example').addEventListener('click', loadExample);

    root.querySelector('#noise-texture-generator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#noise-texture-generator-download').addEventListener('click', function () {
      if (!canvas.toBlob) {
        if (status) { status.textContent = 'Download is not supported in this browser. Generate the texture first.'; }
        return;
      }
      canvas.toBlob(function (blob) {
        if (!blob) {
          if (status) { status.textContent = 'The texture could not be saved. Generate the texture first.'; }
          return;
        }
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'noise-texture.png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        if (status) { status.textContent = 'Texture downloaded as a PNG file.'; }
      }, 'image/png');
    });

    root.querySelector('#noise-texture-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    sizeField.addEventListener('change', render);
    densityField.addEventListener('change', render);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
