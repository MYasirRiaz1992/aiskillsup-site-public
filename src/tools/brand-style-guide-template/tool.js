(function () {
  'use strict';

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

  function trimText(input) {
    if (typeof input !== 'string') { return ''; }
    return input.replace(/^\s+|\s+$/g, '');
  }

  // Checks the brand name and colours. Returns an error message, or '' when all is fine.
  function validateStyleGuide(brand, colors) {
    if (!trimText(brand)) { return 'Enter a brand name first.'; }
    var good = [];
    for (var i = 0; i < colors.length; i++) {
      if (normalizeHex(colors[i])) { good.push(colors[i]); }
    }
    if (good.length === 0) { return 'Pick at least one valid colour.'; }
    return '';
  }

  function colourLabels() {
    return ['Primary', 'Secondary', 'Accent'];
  }

  // Builds the plain style guide document from the brand name, colours, font and notes.
  function buildStyleGuide(brand, colors, font, notes) {
    var error = validateStyleGuide(brand, colors);
    if (error) { throw new Error(error); }
    var labels = colourLabels();
    var lines = [];
    lines.push('Brand Style Guide: ' + trimText(brand));
    lines.push('');
    lines.push('Colours');
    var kept = 0;
    for (var i = 0; i < colors.length && kept < 3; i++) {
      var clean = normalizeHex(colors[i]);
      if (!clean) { continue; }
      lines.push((kept + 1) + '. ' + labels[kept] + ': ' + clean);
      kept++;
    }
    lines.push('');
    lines.push('Font: ' + (trimText(font) || 'Arial'));
    var cleanNotes = trimText(notes);
    if (cleanNotes) {
      lines.push('');
      lines.push('Usage notes');
      lines.push(cleanNotes);
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { normalizeHex: normalizeHex, trimText: trimText, validateStyleGuide: validateStyleGuide, buildStyleGuide: buildStyleGuide };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="brand-style-guide-template"]');
    if (!root) { return; }
    var brandField = root.querySelector('#brand-style-guide-template-brand');
    var fontField = root.querySelector('#brand-style-guide-template-font');
    var notesField = root.querySelector('#brand-style-guide-template-notes');
    var result = root.querySelector('#brand-style-guide-template-result');
    var status = root.querySelector('#brand-style-guide-template-status');
    var visual = root.querySelector('#brand-style-guide-template-visual');
    if (!brandField || !fontField || !notesField || !result) { return; }

    var colorFields = [];
    var hexFields = [];
    for (var i = 1; i <= 3; i++) {
      colorFields.push(root.querySelector('#brand-style-guide-template-color' + i));
      hexFields.push(root.querySelector('#brand-style-guide-template-hex' + i));
    }

    var lastGuide = '';

    function readColors() {
      var out = [];
      for (var i = 0; i < 3; i++) {
        out.push(hexFields[i].value);
      }
      return out;
    }

    function renderVisual(colors) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var shown = 0;
      for (var i = 0; i < colors.length; i++) {
        var clean = normalizeHex(colors[i]);
        if (!clean) { continue; }
        shown++;
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = colourLabels()[shown - 1] + ': ' + clean;
        row.appendChild(label);
        var swatch = document.createElement('div');
        swatch.className = 'brand-style-guide-template-swatch';
        swatch.style.backgroundColor = clean;
        swatch.setAttribute('role', 'img');
        swatch.setAttribute('aria-label', colourLabels()[shown - 1] + ' colour ' + clean);
        row.appendChild(swatch);
        visual.appendChild(row);
      }
      if (shown === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Your colours will appear here as swatches.';
        visual.appendChild(emptyLine);
      }
    }

    function build() {
      var colors = readColors();
      var error = validateStyleGuide(brandField.value, colors);
      if (error) {
        result.textContent = error;
        lastGuide = '';
        renderVisual(colors);
        return;
      }
      lastGuide = buildStyleGuide(brandField.value, colors, fontField.value, notesField.value);
      result.textContent = lastGuide + '\n\nThis guide was made in your browser. Nothing was sent anywhere.';
      renderVisual(colors);
    }

    function syncHex(index) {
      var clean = normalizeHex(hexFields[index].value);
      if (clean) { colorFields[index].value = clean; }
    }

    for (var j = 0; j < 3; j++) {
      (function (index) {
        hexFields[index].addEventListener('input', function () {
          syncHex(index);
          build();
        });
        colorFields[index].addEventListener('input', function () {
          hexFields[index].value = colorFields[index].value;
          build();
        });
      })(j);
    }

    brandField.addEventListener('input', build);
    fontField.addEventListener('change', build);
    notesField.addEventListener('input', build);

    root.querySelector('#brand-style-guide-template-example').addEventListener('click', function () {
      brandField.value = 'Sunrise Bakery';
      hexFields[0].value = '#2563eb';
      colorFields[0].value = '#2563eb';
      hexFields[1].value = '#7c3aed';
      colorFields[1].value = '#7c3aed';
      hexFields[2].value = '#facc15';
      colorFields[2].value = '#facc15';
      fontField.value = 'Georgia';
      notesField.value = 'Use the primary colour for headings and buttons. Use the font for all text on the site and on signs.';
      build();
      if (status) { status.textContent = 'Example loaded. Sunrise Bakery style guide is ready.'; }
    });

    root.querySelector('#brand-style-guide-template-copy').addEventListener('click', function () {
      if (!lastGuide) { if (status) { status.textContent = 'Nothing to copy yet. Enter a brand name and a colour first.'; } return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastGuide).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastGuide;
      }
    });

    root.querySelector('#brand-style-guide-template-download').addEventListener('click', function () {
      if (!lastGuide) { if (status) { status.textContent = 'Nothing to download yet. Enter a brand name and a colour first.'; } return; }
      var blob = new Blob([lastGuide + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'brand-style-guide-template-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    function clearAll() {
      brandField.value = '';
      hexFields[0].value = '#2563eb';
      colorFields[0].value = '#2563eb';
      hexFields[1].value = '#7c3aed';
      colorFields[1].value = '#7c3aed';
      hexFields[2].value = '#facc15';
      colorFields[2].value = '#facc15';
      fontField.value = 'Arial';
      notesField.value = '';
      lastGuide = '';
      result.textContent = 'Enter a brand name and at least one colour to build your style guide.';
      if (status) { status.textContent = ''; }
      renderVisual([]);
    }

    root.querySelector('#brand-style-guide-template-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    build();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
