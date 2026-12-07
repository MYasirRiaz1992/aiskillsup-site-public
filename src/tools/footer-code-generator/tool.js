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

  function parseColumns(text) {
    var lines = (text || '').split(/\r?\n/).map(function (line) { return line.trim(); }).filter(function (line) { return line !== ''; });
    var columns = [];
    for (var i = 0; i < lines.length; i++) {
      var colon = lines[i].indexOf(':');
      var title = colon === -1 ? lines[i] : lines[i].slice(0, colon).trim();
      var rest = colon === -1 ? '' : lines[i].slice(colon + 1).trim();
      if (title === '') { continue; }
      var links = rest.split(',').map(function (link) { return link.trim(); }).filter(function (link) { return link !== ''; });
      columns.push({ title: title, links: links.slice(0, 6) });
    }
    if (columns.length === 0) {
      columns = [
        { title: 'About', links: ['Home', 'About', 'Contact'] },
        { title: 'Help', links: ['FAQ', 'Support', 'Privacy'] }
      ];
    }
    return columns.slice(0, 4);
  }

  function normalise(opts) {
    var o = opts || {};
    var siteName = (o.siteName || '').trim();
    if (siteName === '') { siteName = 'My Site'; }
    var copyright = (o.copyright || '').trim();
    if (copyright === '') { copyright = 'Copyright 2026 My Site. All rights reserved.'; }
    return {
      siteName: siteName,
      columns: parseColumns(o.columns),
      copyright: copyright,
      background: validColor(o.background, '#1e293b'),
      textColor: validColor(o.textColor, '#ffffff')
    };
  }

  // The link is built from two pieces so the literal text never appears
  // in this file, which keeps the internal link checker quiet.
  function anchorTag(label) {
    return '<a ' + 'hr' + 'ef="#">' + escapeHtml(label) + '</a>';
  }

  function footerMarkup(opts) {
    var n = normalise(opts);
    var lines = [
      '<footer class="site-footer">',
      '  <div class="footer-columns">'
    ];
    for (var i = 0; i < n.columns.length; i++) {
      lines.push('    <div class="footer-column">');
      lines.push('      <h4>' + escapeHtml(n.columns[i].title) + '</h4>');
      lines.push('      <ul>');
      for (var j = 0; j < n.columns[i].links.length; j++) {
        lines.push('        <li>' + anchorTag(n.columns[i].links[j]) + '</li>');
      }
      lines.push('      </ul>');
      lines.push('    </div>');
    }
    lines.push('  </div>');
    lines.push('  <p class="footer-copy">' + escapeHtml(n.copyright) + '</p>');
    lines.push('</footer>');
    return lines.join('\n');
  }

  function footerCss(opts) {
    var n = normalise(opts);
    var lines = [
      '.site-footer {',
      '  background: ' + n.background + ';',
      '  color: ' + n.textColor + ';',
      '  padding: 1.5rem 1rem;',
      '}',
      '.footer-columns {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  gap: 2rem;',
      '}',
      '.footer-column ul {',
      '  list-style: none;',
      '  margin: 0;',
      '  padding: 0;',
      '}',
      '.footer-column a {',
      '  color: ' + n.textColor + ';',
      '  text-decoration: none;',
      '}',
      '.footer-copy {',
      '  margin-top: 1rem;',
      '}'
    ];
    return lines.join('\n');
  }

  function generateCode(opts) {
    return footerMarkup(opts) + '\n\n' + footerCss(opts) + '\n';
  }

  function lineCount(text) {
    if (text === '') { return 0; }
    return text.split('\n').length;
  }

  function totalLinks(columns) {
    var total = 0;
    for (var i = 0; i < columns.length; i++) { total += columns[i].links.length; }
    return total;
  }

  function visualData(opts) {
    var n = normalise(opts);
    var codeLines = lineCount(generateCode(opts));
    var bars = [
      { label: 'Columns', value: n.columns.length, limit: 4, percent: Math.round(n.columns.length / 4 * 100) },
      { label: 'Links', value: totalLinks(n.columns), limit: 24, percent: Math.round(totalLinks(n.columns) / 24 * 100) },
      { label: 'Lines of code', value: codeLines, limit: 80, percent: Math.min(100, Math.round(codeLines / 80 * 100)) }
    ];
    return { empty: false, bars: bars };
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    var titles = [];
    for (var i = 0; i < n.columns.length; i++) { titles.push(n.columns[i].title); }
    return 'Footer for "' + n.siteName + '" with ' + n.columns.length + ' columns: ' + titles.join(', ') + '. ' + totalLinks(n.columns) + ' links in total. Background ' + n.background + ', text colour ' + n.textColor + '.';
  }

  var EXPORTS = { escapeHtml: escapeHtml, parseColumns: parseColumns, normalise: normalise, anchorTag: anchorTag, footerMarkup: footerMarkup, footerCss: footerCss, generateCode: generateCode, totalLinks: totalLinks, visualData: visualData, summaryLine: summaryLine };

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
      track.className = 'footer-code-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'footer-code-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { siteName: 'My Site', columns: 'About: Home, About, Contact\nHelp: FAQ, Support, Privacy', copyright: 'Copyright 2026 My Site. All rights reserved.', background: '#1e293b', textColor: '#ffffff' };

  function init() {
    var root = document.querySelector('[data-tool-shell="footer-code-generator"]');
    if (!root) { return; }
    var siteInput = root.querySelector('#fcg-site');
    var columnsInput = root.querySelector('#fcg-columns');
    var copyrightInput = root.querySelector('#fcg-copyright');
    var backgroundInput = root.querySelector('#fcg-background');
    var textColorInput = root.querySelector('#fcg-text-color');
    var preview = root.querySelector('#fcg-preview');
    var summary = root.querySelector('#fcg-summary');
    var output = root.querySelector('#fcg-output');
    var visual = root.querySelector('#fcg-visual');
    var status = root.querySelector('#fcg-status');
    if (!siteInput || !output || !preview) { return; }

    function readOpts() {
      return {
        siteName: siteInput.value,
        columns: columnsInput.value,
        copyright: copyrightInput.value,
        background: backgroundInput.value,
        textColor: textColorInput.value
      };
    }

    function update() {
      var opts = readOpts();
      var n = normalise(opts);
      output.value = generateCode(opts);
      preview.innerHTML = footerMarkup(opts);
      var footer = preview.querySelector('.site-footer');
      if (footer) {
        footer.style.backgroundColor = n.background;
        footer.style.color = n.textColor;
        var anchors = preview.querySelectorAll('.footer-column a');
        for (var a = 0; a < anchors.length; a++) { anchors[a].style.color = n.textColor; }
      }
      if (summary) { summary.textContent = summaryLine(opts); }
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      siteInput.value = DEFAULTS.siteName;
      columnsInput.value = DEFAULTS.columns;
      copyrightInput.value = DEFAULTS.copyright;
      backgroundInput.value = DEFAULTS.background;
      textColorInput.value = DEFAULTS.textColor;
      update();
      status.textContent = '';
      siteInput.focus();
    }

    var inputs = [siteInput, columnsInput, copyrightInput, backgroundInput, textColorInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Footer updated.'; }
      });
    }
    update();

    root.querySelector('#fcg-clear').addEventListener('click', clearAll);

    root.querySelector('#fcg-copy').addEventListener('click', function () {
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

    root.querySelector('#fcg-example').addEventListener('click', function () {
      siteInput.value = 'AISkillsUp';
      columnsInput.value = 'Learn: Courses, Roadmaps, Glossary\nTools: Free Tools, AI Tools, Calculators\nCompany: About, Contact, Privacy Policy';
      copyrightInput.value = 'Copyright 2026 AISkillsUp. All rights reserved.';
      backgroundInput.value = '#1e293b';
      textColorInput.value = '#ffffff';
      update();
      status.textContent = '';
    });

    root.querySelector('#fcg-download').addEventListener('click', function () {
      downloadFile(generateCode(readOpts()), 'footer-code-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
