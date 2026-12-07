(function () {
  'use strict';

  var FAMILIES = [
    { name: 'Red', base: '#F44336' },
    { name: 'Pink', base: '#E91E63' },
    { name: 'Purple', base: '#9C27B0' },
    { name: 'Deep Purple', base: '#673AB7' },
    { name: 'Indigo', base: '#3F51B5' },
    { name: 'Blue', base: '#2196F3' },
    { name: 'Light Blue', base: '#03A9F4' },
    { name: 'Cyan', base: '#00BCD4' },
    { name: 'Teal', base: '#009688' },
    { name: 'Green', base: '#4CAF50' },
    { name: 'Light Green', base: '#8BC34A' },
    { name: 'Lime', base: '#CDDC39' },
    { name: 'Yellow', base: '#FFEB3B' },
    { name: 'Amber', base: '#FFC107' },
    { name: 'Orange', base: '#FF9800' },
    { name: 'Deep Orange', base: '#FF5722' },
    { name: 'Brown', base: '#795548' },
    { name: 'Grey', base: '#9E9E9E' },
    { name: 'Blue Grey', base: '#607D8B' }
  ];

  var SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];

  function hexToRgb(hex) {
    if (typeof hex !== 'string') { return null; }
    var clean = hex.replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) { return null; }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    function part(n) {
      var s = Math.round(n).toString(16).toUpperCase();
      return s.length === 1 ? '0' + s : s;
    }
    return '#' + part(r) + part(g) + part(b);
  }

  function mixWith(hex, target, amount) {
    var rgb = hexToRgb(hex);
    if (!rgb) { return null; }
    var targetRgb = hexToRgb(target);
    var r = rgb.r + (targetRgb.r - rgb.r) * amount;
    var g = rgb.g + (targetRgb.g - rgb.g) * amount;
    var b = rgb.b + (targetRgb.b - rgb.b) * amount;
    return rgbToHex(r, g, b);
  }

  function shadeHex(base, shade) {
    var key = String(shade);
    if (key === '500') { return base.toUpperCase(); }
    if (key === '50') { return mixWith(base, '#FFFFFF', 0.9); }
    if (key === '100') { return mixWith(base, '#FFFFFF', 0.8); }
    if (key === '200') { return mixWith(base, '#FFFFFF', 0.6); }
    if (key === '300') { return mixWith(base, '#FFFFFF', 0.4); }
    if (key === '400') { return mixWith(base, '#FFFFFF', 0.2); }
    if (key === '600') { return mixWith(base, '#000000', 0.15); }
    if (key === '700') { return mixWith(base, '#000000', 0.3); }
    if (key === '800') { return mixWith(base, '#000000', 0.45); }
    if (key === '900') { return mixWith(base, '#000000', 0.6); }
    return null;
  }

  function shadesFor(familyName) {
    if (typeof familyName !== 'string') { return null; }
    var found = null;
    for (var i = 0; i < FAMILIES.length; i++) {
      if (FAMILIES[i].name.toLowerCase() === familyName.trim().toLowerCase()) { found = FAMILIES[i]; }
    }
    if (!found) { return null; }
    var out = {};
    for (var j = 0; j < SHADES.length; j++) {
      out[SHADES[j]] = shadeHex(found.base, SHADES[j]);
    }
    return { name: found.name, base: found.base.toUpperCase(), shades: out };
  }

  function searchFamilies(query) {
    var text = (query || '').trim().toLowerCase();
    if (!text) { return FAMILIES.slice(); }
    var out = [];
    for (var i = 0; i < FAMILIES.length; i++) {
      if (FAMILIES[i].name.toLowerCase().indexOf(text) !== -1) { out.push(FAMILIES[i]); }
    }
    return out;
  }

  function resultSummary(query) {
    var matches = searchFamilies(query);
    if (!matches.length) { return 'No colour family matches that search. Try another name, for example Red or Blue.'; }
    var parts = [];
    for (var i = 0; i < matches.length; i++) {
      parts.push(matches[i].name + ' 500: ' + matches[i].base.toUpperCase());
    }
    return matches.length + ' famil' + (matches.length === 1 ? 'y' : 'ies') + ' found. ' + parts.join(', ') + '. The 500 shade is the standard colour. The other shades are lighter and darker steps made from it.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { families: FAMILIES, shades: SHADES, hexToRgb: hexToRgb, rgbToHex: rgbToHex, mixWith: mixWith, shadeHex: shadeHex, shadesFor: shadesFor, searchFamilies: searchFamilies, resultSummary: resultSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="material-design-palette-reference"]');
    if (!root) { return; }
    var searchField = root.querySelector('#material-design-palette-reference-search');
    var result = root.querySelector('#material-design-palette-reference-result');
    var status = root.querySelector('#material-design-palette-reference-status');
    var visual = root.querySelector('#material-design-palette-reference-visual');
    if (!searchField || !result) { return; }

    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var matches = searchFamilies(searchField.value);
      if (!matches.length) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'No colour family matches that search.';
        visual.appendChild(emptyLine);
        return;
      }
      for (var i = 0; i < matches.length; i++) {
        var family = matches[i];
        var details = shadesFor(family.name);
        var heading = document.createElement('p');
        heading.textContent = family.name + ' 500: ' + family.base.toUpperCase();
        visual.appendChild(heading);
        var row = document.createElement('div');
        for (var j = 0; j < SHADES.length; j++) {
          var shade = SHADES[j];
          var swatch = document.createElement('div');
          swatch.className = 'material-design-palette-reference-swatch';
          swatch.style.backgroundColor = details.shades[shade];
          swatch.textContent = shade + ' ' + details.shades[shade];
          row.appendChild(swatch);
        }
        visual.appendChild(row);
        var bar = document.createElement('div');
        bar.className = 'material-design-palette-reference-visual-track';
        var fill = document.createElement('div');
        fill.className = 'material-design-palette-reference-visual-bar';
        fill.style.width = '100%';
        bar.appendChild(fill);
        visual.appendChild(bar);
      }
    }

    function runTool() {
      lastSummary = resultSummary(searchField.value);
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadExample() {
      searchField.value = 'red';
      runTool();
      if (status) { status.textContent = 'Example loaded: search for red.'; }
    }

    function clearAll() {
      searchField.value = '';
      lastSummary = '';
      result.textContent = 'Type a family name to search the palette, for example Red.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    searchField.addEventListener('input', runTool);

    root.querySelector('#material-design-palette-reference-example').addEventListener('click', loadExample);

    root.querySelector('#material-design-palette-reference-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#material-design-palette-reference-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Search the palette first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'material-design-palette-reference-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#material-design-palette-reference-clear').addEventListener('click', clearAll);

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
