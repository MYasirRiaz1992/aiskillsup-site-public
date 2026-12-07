(function () {
  'use strict';

  var MIX_FACTORS = [0.2, 0.4, 0.6, 0.8, 1];

  function clampByte(value) {
    var n = Math.round(Number(value) || 0);
    if (n < 0) { return 0; }
    if (n > 255) { return 255; }
    return n;
  }

  function padHex(value) {
    var text = clampByte(value).toString(16);
    return text.length === 1 ? '0' + text : text;
  }

  function hexToRgb(hex) {
    if (typeof hex !== 'string') { return null; }
    var clean = hex.replace(/^\s+|\s+$/g, '').replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(clean)) {
      clean = clean.charAt(0) + clean.charAt(0) + clean.charAt(1) + clean.charAt(1) + clean.charAt(2) + clean.charAt(2);
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) { return null; }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    if (typeof r === 'object' && r !== null) {
      return '#' + padHex(r.r) + padHex(r.g) + padHex(r.b);
    }
    return '#' + padHex(r) + padHex(g) + padHex(b);
  }

  function mixChannel(channel, target, factor) {
    return Math.round(channel + (target - channel) * factor);
  }

  function tint(hex, factor) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    var f = Math.min(1, Math.max(0, Number(factor) || 0));
    return rgbToHex(
      mixChannel(rgb.r, 255, f),
      mixChannel(rgb.g, 255, f),
      mixChannel(rgb.b, 255, f)
    );
  }

  function toneChannel(channel, factor) {
    return Math.floor(channel + (128 - channel) * factor);
  }

  function tone(hex, factor) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    var f = Math.min(1, Math.max(0, Number(factor) || 0));
    return rgbToHex(
      toneChannel(rgb.r, f),
      toneChannel(rgb.g, f),
      toneChannel(rgb.b, f)
    );
  }

  function tints(hex) {
    var out = [];
    for (var i = 0; i < MIX_FACTORS.length; i++) { out.push(tint(hex, MIX_FACTORS[i])); }
    return out;
  }

  function tones(hex) {
    var out = [];
    for (var i = 0; i < MIX_FACTORS.length; i++) { out.push(tone(hex, MIX_FACTORS[i])); }
    return out;
  }

  function resultText(hex) {
    var tintList = tints(hex);
    var toneList = tones(hex);
    if (!tintList[0] || !toneList[0]) { return ''; }
    var lines = ['Base colour: ' + rgbToHex(hexToRgb(hex)), '5 lighter tints:'];
    for (var i = 0; i < tintList.length; i++) {
      lines.push((i + 1) + '. ' + tintList[i] + ' (mix ' + MIX_FACTORS[i] + ' with white)');
    }
    lines.push('5 tones:');
    for (var j = 0; j < toneList.length; j++) {
      lines.push((j + 1) + '. ' + toneList[j] + ' (mix ' + MIX_FACTORS[j] + ' with grey)');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { hexToRgb: hexToRgb, rgbToHex: rgbToHex, tint: tint, tone: tone, tints: tints, tones: tones, resultText: resultText, mixFactors: MIX_FACTORS };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="color-tints-and-tones-generator"]');
    if (!root) { return; }
    var picker = root.querySelector('#color-tints-and-tones-generator-picker');
    var hexField = root.querySelector('#color-tints-and-tones-generator-hex');
    var result = root.querySelector('#color-tints-and-tones-generator-result');
    var status = root.querySelector('#color-tints-and-tones-generator-status');
    var visual = root.querySelector('#color-tints-and-tones-generator-visual');
    if (!picker || !hexField || !result) { return; }

    var lastSummary = '';

    function renderVisual(tintList, toneList) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!tintList || !tintList[0]) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a colour to see the tints and tones.';
        visual.appendChild(emptyLine);
        return;
      }
      var tintTitle = document.createElement('p');
      tintTitle.textContent = 'Tints:';
      visual.appendChild(tintTitle);
      for (var i = 0; i < tintList.length; i++) {
        var swatch = document.createElement('div');
        swatch.className = 'color-tints-and-tones-generator-swatch';
        swatch.style.backgroundColor = tintList[i];
        swatch.setAttribute('role', 'img');
        swatch.setAttribute('aria-label', 'Tint swatch for ' + tintList[i]);
        visual.appendChild(swatch);
        var label = document.createElement('p');
        label.textContent = 'Tint ' + (i + 1) + ': ' + tintList[i];
        visual.appendChild(label);
      }
      var toneTitle = document.createElement('p');
      toneTitle.textContent = 'Tones:';
      visual.appendChild(toneTitle);
      for (var j = 0; j < toneList.length; j++) {
        var toneSwatch = document.createElement('div');
        toneSwatch.className = 'color-tints-and-tones-generator-swatch';
        toneSwatch.style.backgroundColor = toneList[j];
        toneSwatch.setAttribute('role', 'img');
        toneSwatch.setAttribute('aria-label', 'Tone swatch for ' + toneList[j]);
        visual.appendChild(toneSwatch);
        var toneLabel = document.createElement('p');
        toneLabel.textContent = 'Tone ' + (j + 1) + ': ' + toneList[j];
        visual.appendChild(toneLabel);
        var track = document.createElement('div');
        track.className = 'color-tints-and-tones-generator-visual-track';
        var fill = document.createElement('div');
        fill.className = 'color-tints-and-tones-generator-visual-bar';
        fill.style.width = (MIX_FACTORS[j] * 100) + '%';
        track.appendChild(fill);
        visual.appendChild(track);
      }
    }

    function generate() {
      var tintList = tints(hexField.value);
      var toneList = tones(hexField.value);
      if (!tintList[0] || !toneList[0]) {
        result.textContent = 'That is not a valid hex colour. Type a hex colour such as #ff0000.';
        lastSummary = '';
        renderVisual(null, null);
        return;
      }
      picker.value = rgbToHex(hexToRgb(hexField.value));
      lastSummary = resultText(hexField.value);
      result.textContent = lastSummary;
      renderVisual(tintList, toneList);
    }

    function loadSample() {
      picker.value = '#ff0000';
      hexField.value = '#ff0000';
      generate();
      if (status) { status.textContent = 'Example loaded: red, #ff0000.'; }
    }

    function clearAll() {
      picker.value = '#ff0000';
      hexField.value = '';
      lastSummary = '';
      result.textContent = 'Pick a colour to see its 5 lighter tints and 5 tones.';
      if (status) { status.textContent = ''; }
      renderVisual(null, null);
    }

    picker.addEventListener('input', function () {
      hexField.value = picker.value;
      generate();
    });

    hexField.addEventListener('input', generate);

    root.querySelector('#color-tints-and-tones-generator-example').addEventListener('click', loadSample);

    root.querySelector('#color-tints-and-tones-generator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#color-tints-and-tones-generator-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Pick a colour first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'color-tints-and-tones-generator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#color-tints-and-tones-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    generate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
