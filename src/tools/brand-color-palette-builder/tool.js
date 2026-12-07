(function () {
  'use strict';

  var MAX_COLOURS = 5;

  function normalizeHex(input) {
    if (typeof input !== 'string') { return ''; }
    var s = input.replace(/^\s+|\s+$/g, '').toLowerCase();
    if (s.charAt(0) === '#') { s = s.slice(1); }
    if (/^[0-9a-f]{3}$/.test(s)) {
      s = s.charAt(0) + s.charAt(0) + s.charAt(1) + s.charAt(1) + s.charAt(2) + s.charAt(2);
    }
    if (/^[0-9a-f]{6}$/.test(s)) { return '#' + s; }
    return '';
  }

  function isValidHex(input) {
    return normalizeHex(input) !== '';
  }

  function addColourToPalette(palette, hex) {
    var list = Array.isArray(palette) ? palette.slice() : [];
    var clean = normalizeHex(hex);
    if (!clean) {
      return { palette: list, added: false, message: 'Type a valid hex colour, for example #2563eb. Use 6 hex digits, with or without the # sign.' };
    }
    if (list.indexOf(clean) !== -1) {
      return { palette: list, added: false, message: clean + ' is already in the palette.' };
    }
    if (list.length >= MAX_COLOURS) {
      return { palette: list, added: false, message: 'The palette already has 5 colours. Remove a colour before you add another one.' };
    }
    list.push(clean);
    return { palette: list, added: true, message: clean + ' added to the palette. The palette now has ' + list.length + ' colour' + (list.length === 1 ? '' : 's') + '.' };
  }

  function removeColourFromPalette(palette, hex) {
    var list = Array.isArray(palette) ? palette.slice() : [];
    var clean = normalizeHex(hex);
    if (!clean) { return list; }
    var out = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] !== clean) { out.push(list[i]); }
    }
    return out;
  }

  function paletteCopyText(palette) {
    var list = Array.isArray(palette) ? palette : [];
    if (list.length === 0) { return 'Brand palette: no colours yet. Add up to 5 colours.'; }
    return 'Brand palette: ' + list.join(', ') + '.';
  }

  function paletteSummary(palette) {
    var list = Array.isArray(palette) ? palette : [];
    if (list.length === 0) { return 'Your palette is empty. Add up to 5 colours.'; }
    return 'Your palette has ' + list.length + ' colour' + (list.length === 1 ? '' : 's') + ': ' + list.join(', ') + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { normalizeHex: normalizeHex, isValidHex: isValidHex, addColourToPalette: addColourToPalette, removeColourFromPalette: removeColourFromPalette, paletteCopyText: paletteCopyText, paletteSummary: paletteSummary, MAX_COLOURS: MAX_COLOURS };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="brand-color-palette-builder"]');
    if (!root) { return; }
    var colorField = root.querySelector('#brand-color-palette-builder-color');
    var hexField = root.querySelector('#brand-color-palette-builder-hex');
    var result = root.querySelector('#brand-color-palette-builder-result');
    var status = root.querySelector('#brand-color-palette-builder-status');
    var visual = root.querySelector('#brand-color-palette-builder-visual');
    if (!colorField || !hexField || !result || !visual) { return; }

    var palette = [];

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (palette.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Your palette is empty. Add a colour to see it here as a swatch with its hex value.';
        visual.appendChild(emptyLine);
        return;
      }
      for (var i = 0; i < palette.length; i++) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = 'Colour ' + (i + 1) + ': ' + palette[i];
        row.appendChild(label);
        var swatch = document.createElement('div');
        swatch.className = 'brand-color-palette-builder-swatch';
        swatch.style.backgroundColor = palette[i];
        swatch.setAttribute('role', 'img');
        swatch.setAttribute('aria-label', 'Colour ' + (i + 1) + ' ' + palette[i]);
        row.appendChild(swatch);
        var removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.textContent = 'Remove ' + palette[i];
        removeButton.setAttribute('data-colour', palette[i]);
        removeButton.addEventListener('click', function (event) {
          var target = event.currentTarget;
          var value = target.getAttribute('data-colour');
          palette = removeColourFromPalette(palette, value);
          result.textContent = paletteSummary(palette);
          if (status) { status.textContent = value + ' removed from the palette.'; }
          renderVisual();
        });
        row.appendChild(removeButton);
        visual.appendChild(row);
      }
    }

    function addColour() {
      var outcome = addColourToPalette(palette, hexField.value);
      palette = outcome.palette;
      result.textContent = outcome.added ? paletteSummary(palette) : outcome.message;
      if (status) { status.textContent = outcome.message; }
      renderVisual();
    }

    function loadExample() {
      palette = [];
      var examples = ['#2563eb', '#7c3aed', '#16a34a'];
      for (var i = 0; i < examples.length; i++) {
        var outcome = addColourToPalette(palette, examples[i]);
        palette = outcome.palette;
      }
      hexField.value = '#2563eb';
      colorField.value = '#2563eb';
      result.textContent = paletteSummary(palette);
      if (status) { status.textContent = 'Example loaded. A palette with 3 colours.'; }
      renderVisual();
    }

    function clearAll() {
      palette = [];
      hexField.value = '#2563eb';
      colorField.value = '#2563eb';
      result.textContent = 'Pick a colour and press Add colour to palette. You can add up to 5 colours.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    colorField.addEventListener('input', function () {
      hexField.value = colorField.value;
    });

    root.querySelector('#brand-color-palette-builder-add').addEventListener('click', addColour);

    root.querySelector('#brand-color-palette-builder-example').addEventListener('click', loadExample);

    root.querySelector('#brand-color-palette-builder-copy').addEventListener('click', function () {
      var line = paletteCopyText(palette);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Palette copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#brand-color-palette-builder-download').addEventListener('click', function () {
      var line = paletteCopyText(palette) + '\n';
      var blob = new Blob([line], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'brand-color-palette-builder-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Palette downloaded.'; }
    });

    root.querySelector('#brand-color-palette-builder-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    renderVisual();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
