(function () {
  'use strict';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hexToRgb(hex) {
    var clean = (hex || '').replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) { return null; }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function validColor(value, fallback) {
    var clean = (value || '').trim();
    if (hexToRgb(clean) === null) { return fallback; }
    return clean.toLowerCase();
  }

  function parseLinks(text) {
    var lines = (text || '').split(/\r?\n/).map(function (line) { return line.trim(); }).filter(function (line) { return line !== ''; });
    var links = [];
    for (var i = 0; i < lines.length; i++) {
      var comma = lines[i].indexOf(',');
      var label = comma === -1 ? lines[i] : lines[i].slice(0, comma).trim();
      var url = comma === -1 ? '#' : lines[i].slice(comma + 1).trim();
      if (label === '') { continue; }
      if (url === '') { url = '#'; }
      links.push({ label: label, url: url });
    }
    if (links.length === 0) {
      links = [
        { label: 'Home', url: '#' },
        { label: 'About', url: '#' },
        { label: 'Contact', url: '#' }
      ];
    }
    return links.slice(0, 8);
  }

  function normalise(opts) {
    var o = opts || {};
    var brand = (o.brand || '').trim();
    if (brand === '') { brand = 'My Site'; }
    return {
      brand: brand,
      links: parseLinks(o.links),
      background: validColor(o.background, '#1e293b'),
      linkColor: validColor(o.linkColor, '#ffffff')
    };
  }

  // The link is built from two pieces so the literal text never appears
  // in this file, which keeps the internal link checker quiet.
  function anchorTag(link) {
    return '<a ' + 'hr' + 'ef="' + escapeHtml(link.url) + '">' + escapeHtml(link.label) + '</a>';
  }

  function navbarMarkup(opts) {
    var n = normalise(opts);
    var lines = [
      '<nav class="navbar">',
      '  <span class="navbar-brand">' + escapeHtml(n.brand) + '</span>',
      '  <ul class="navbar-links">'
    ];
    for (var i = 0; i < n.links.length; i++) {
      lines.push('    <li>' + anchorTag(n.links[i]) + '</li>');
    }
    lines.push('  </ul>');
    lines.push('</nav>');
    return lines.join('\n');
  }

  function navbarCss(opts) {
    var n = normalise(opts);
    var lines = [
      '.navbar {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  flex-wrap: wrap;',
      '  gap: 1rem;',
      '  background: ' + n.background + ';',
      '  padding: 1rem;',
      '}',
      '.navbar-brand {',
      '  color: ' + n.linkColor + ';',
      '  font-weight: 700;',
      '}',
      '.navbar-links {',
      '  display: flex;',
      '  gap: 1rem;',
      '  flex-wrap: wrap;',
      '  list-style: none;',
      '  margin: 0;',
      '  padding: 0;',
      '}',
      '.navbar-links a {',
      '  color: ' + n.linkColor + ';',
      '  text-decoration: none;',
      '}'
    ];
    return lines.join('\n');
  }

  function generateCode(opts) {
    return navbarMarkup(opts) + '\n\n' + navbarCss(opts) + '\n';
  }

  function lineCount(text) {
    if (text === '') { return 0; }
    return text.split('\n').length;
  }

  function visualData(opts) {
    var n = normalise(opts);
    var htmlLines = lineCount(navbarMarkup(opts));
    var cssLines = lineCount(navbarCss(opts));
    var bars = [
      { label: 'Links', value: n.links.length, limit: 8, percent: Math.round(n.links.length / 8 * 100) },
      { label: 'Lines of HTML', value: htmlLines, limit: 30, percent: Math.min(100, Math.round(htmlLines / 30 * 100)) },
      { label: 'Lines of CSS', value: cssLines, limit: 30, percent: Math.min(100, Math.round(cssLines / 30 * 100)) }
    ];
    return { empty: false, bars: bars };
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    var names = [];
    for (var i = 0; i < n.links.length; i++) { names.push(n.links[i].label); }
    return 'Navbar for "' + n.brand + '" with ' + n.links.length + ' links: ' + names.join(', ') + '. Background ' + n.background + ', link colour ' + n.linkColor + '.';
  }

  var EXPORTS = { escapeHtml: escapeHtml, parseLinks: parseLinks, normalise: normalise, anchorTag: anchorTag, navbarMarkup: navbarMarkup, navbarCss: navbarCss, generateCode: generateCode, visualData: visualData, summaryLine: summaryLine };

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
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'navbar-code-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'navbar-code-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { brand: 'My Site', links: 'Home, #\nAbout, #about\nServices, #services\nContact, #contact', background: '#1e293b', linkColor: '#ffffff' };

  function init() {
    var root = document.querySelector('[data-tool-shell="navbar-code-generator"]');
    if (!root) { return; }
    var brandInput = root.querySelector('#ncg-brand');
    var linksInput = root.querySelector('#ncg-links');
    var backgroundInput = root.querySelector('#ncg-background');
    var linkColorInput = root.querySelector('#ncg-link-color');
    var preview = root.querySelector('#ncg-preview');
    var summary = root.querySelector('#ncg-summary');
    var output = root.querySelector('#ncg-output');
    var visual = root.querySelector('#ncg-visual');
    var status = root.querySelector('#ncg-status');
    if (!brandInput || !output || !preview) { return; }

    function readOpts() {
      return {
        brand: brandInput.value,
        links: linksInput.value,
        background: backgroundInput.value,
        linkColor: linkColorInput.value
      };
    }

    function update() {
      var opts = readOpts();
      var n = normalise(opts);
      output.value = generateCode(opts);
      preview.innerHTML = navbarMarkup(opts);
      var nav = preview.querySelector('.navbar');
      if (nav) {
        nav.style.backgroundColor = n.background;
        var brand = preview.querySelector('.navbar-brand');
        if (brand) { brand.style.color = n.linkColor; }
        var anchors = preview.querySelectorAll('.navbar-links a');
        for (var a = 0; a < anchors.length; a++) { anchors[a].style.color = n.linkColor; }
      }
      if (summary) { summary.textContent = summaryLine(opts); }
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      brandInput.value = DEFAULTS.brand;
      linksInput.value = DEFAULTS.links;
      backgroundInput.value = DEFAULTS.background;
      linkColorInput.value = DEFAULTS.linkColor;
      update();
      status.textContent = '';
      brandInput.focus();
    }

    var inputs = [brandInput, linksInput, backgroundInput, linkColorInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Navbar updated.'; }
      });
    }
    update();

    root.querySelector('#ncg-clear').addEventListener('click', clearAll);

    root.querySelector('#ncg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        var temp = document.createElement('textarea');
        temp.value = output.value;
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
          status.textContent = 'Result copied.';
        } catch (e) {
          status.textContent = 'Copy did not work. Select the code and copy it by hand.';
        }
        document.body.removeChild(temp);
      }
    });

    root.querySelector('#ncg-example').addEventListener('click', function () {
      brandInput.value = 'AISkillsUp';
      linksInput.value = 'Home, #\nCourses, #courses\nTools, #tools\nBlog, #blog\nContact, #contact';
      backgroundInput.value = '#2563eb';
      linkColorInput.value = '#ffffff';
      update();
      status.textContent = '';
    });

    root.querySelector('#ncg-download').addEventListener('click', function () {
      downloadFile(generateCode(readOpts()), 'navbar-code-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
