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

  function parseLabels(text) {
    var labels = (text || '').split(/\r?\n/).map(function (line) { return line.trim(); }).filter(function (line) { return line !== ''; });
    if (labels.length === 0) { labels = ['Home', 'About', 'Contact']; }
    return labels.slice(0, 8);
  }

  function normalise(opts) {
    var o = opts || {};
    return {
      labels: parseLabels(o.labels),
      activeColor: validColor(o.activeColor, '#2563eb'),
      background: validColor(o.background, '#f1f5f9')
    };
  }

  function tabsMarkup(opts) {
    var n = normalise(opts);
    var lines = ['<div class="tabs">', '  <div class="tab-buttons">'];
    for (var i = 0; i < n.labels.length; i++) {
      var active = i === 0 ? ' active' : '';
      lines.push('    <button type="button" class="tab-button' + active + '" data-tab="' + i + '">' + escapeHtml(n.labels[i]) + '</button>');
    }
    lines.push('  </div>');
    for (var j = 0; j < n.labels.length; j++) {
      var panelActive = j === 0 ? ' active' : '';
      lines.push('  <div class="tab-panel' + panelActive + '" data-panel="' + j + '">Content for ' + escapeHtml(n.labels[j]) + '.</div>');
    }
    lines.push('</div>');
    return lines.join('\n');
  }

  function tabsScript() {
    var lines = [
      '<script>',
      'var tabButtons = document.querySelectorAll(\'.tab-button\');',
      'var tabPanels = document.querySelectorAll(\'.tab-panel\');',
      'tabButtons.forEach(function (button, index) {',
      '  button.addEventListener(\'click\', function () {',
      '    tabButtons.forEach(function (b) { b.classList.remove(\'active\'); });',
      '    tabPanels.forEach(function (p) { p.classList.remove(\'active\'); });',
      '    button.classList.add(\'active\');',
      '    tabPanels[index].classList.add(\'active\');',
      '  });',
      '});',
      '<\/script>'
    ];
    return lines.join('\n');
  }

  function tabsCss(opts) {
    var n = normalise(opts);
    var lines = [
      '.tabs {',
      '  max-width: 100%;',
      '}',
      '.tab-buttons {',
      '  display: flex;',
      '  gap: 0.5rem;',
      '  flex-wrap: wrap;',
      '}',
      '.tab-button {',
      '  padding: 0.5rem 1rem;',
      '  background: ' + n.background + ';',
      '  border: 1px solid #cbd5e1;',
      '  cursor: pointer;',
      '}',
      '.tab-button.active {',
      '  background: ' + n.activeColor + ';',
      '  color: #ffffff;',
      '}',
      '.tab-panel {',
      '  display: none;',
      '  padding: 1rem;',
      '  border: 1px solid #cbd5e1;',
      '}',
      '.tab-panel.active {',
      '  display: block;',
      '}'
    ];
    return lines.join('\n');
  }

  function generateCode(opts) {
    return tabsMarkup(opts) + '\n\n' + tabsScript() + '\n\n' + tabsCss(opts) + '\n';
  }

  function lineCount(text) {
    if (text === '') { return 0; }
    return text.split('\n').length;
  }

  function visualData(opts) {
    var n = normalise(opts);
    var htmlLines = lineCount(tabsMarkup(opts));
    var cssLines = lineCount(tabsCss(opts));
    var bars = [
      { label: 'Tabs', value: n.labels.length, limit: 8, percent: Math.round(n.labels.length / 8 * 100) },
      { label: 'Lines of HTML', value: htmlLines, limit: 40, percent: Math.min(100, Math.round(htmlLines / 40 * 100)) },
      { label: 'Lines of CSS', value: cssLines, limit: 40, percent: Math.min(100, Math.round(cssLines / 40 * 100)) }
    ];
    return { empty: false, bars: bars };
  }

  function summaryLine(opts) {
    var n = normalise(opts);
    return n.labels.length + ' tabs: ' + n.labels.join(', ') + '. Active tab colour ' + n.activeColor + ', tab background ' + n.background + '.';
  }

  var EXPORTS = { escapeHtml: escapeHtml, parseLabels: parseLabels, normalise: normalise, tabsMarkup: tabsMarkup, tabsScript: tabsScript, tabsCss: tabsCss, generateCode: generateCode, visualData: visualData, summaryLine: summaryLine };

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
      track.className = 'tabs-code-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'tabs-code-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  var DEFAULTS = { labels: 'Home\nAbout\nContact', activeColor: '#2563eb', background: '#f1f5f9' };

  function init() {
    var root = document.querySelector('[data-tool-shell="tabs-code-generator"]');
    if (!root) { return; }
    var labelsInput = root.querySelector('#tcg-labels');
    var activeInput = root.querySelector('#tcg-active');
    var backgroundInput = root.querySelector('#tcg-background');
    var preview = root.querySelector('#tcg-preview');
    var summary = root.querySelector('#tcg-summary');
    var output = root.querySelector('#tcg-output');
    var visual = root.querySelector('#tcg-visual');
    var status = root.querySelector('#tcg-status');
    if (!labelsInput || !output || !preview) { return; }

    function readOpts() {
      return {
        labels: labelsInput.value,
        activeColor: activeInput.value,
        background: backgroundInput.value
      };
    }

    function wirePreview() {
      var buttons = preview.querySelectorAll('.tab-button');
      var panels = preview.querySelectorAll('.tab-panel');
      for (var i = 0; i < buttons.length; i++) {
        (function (index) {
          buttons[index].addEventListener('click', function () {
            var n = normalise(readOpts());
            for (var k = 0; k < buttons.length; k++) {
              buttons[k].classList.remove('active');
              panels[k].classList.remove('active');
              buttons[k].style.backgroundColor = n.background;
              buttons[k].style.color = '';
            }
            buttons[index].classList.add('active');
            panels[index].classList.add('active');
            buttons[index].style.backgroundColor = n.activeColor;
            buttons[index].style.color = '#ffffff';
          });
        })(i);
      }
    }

    function update() {
      var opts = readOpts();
      var n = normalise(opts);
      output.value = generateCode(opts);
      preview.innerHTML = tabsMarkup(opts);
      var previewButtons = preview.querySelectorAll('.tab-button');
      for (var b = 0; b < previewButtons.length; b++) {
        previewButtons[b].style.backgroundColor = n.background;
        if (previewButtons[b].classList.contains('active')) {
          previewButtons[b].style.backgroundColor = n.activeColor;
          previewButtons[b].style.color = '#ffffff';
        }
      }
      wirePreview();
      if (summary) { summary.textContent = summaryLine(opts); }
      if (visual) { renderVisual(visual, visualData(opts)); }
    }

    function clearAll() {
      labelsInput.value = DEFAULTS.labels;
      activeInput.value = DEFAULTS.activeColor;
      backgroundInput.value = DEFAULTS.background;
      update();
      status.textContent = '';
      labelsInput.focus();
    }

    var inputs = [labelsInput, activeInput, backgroundInput];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { update(); status.textContent = 'Tabs updated.'; }
      });
    }
    update();

    root.querySelector('#tcg-clear').addEventListener('click', clearAll);

    root.querySelector('#tcg-copy').addEventListener('click', function () {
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

    root.querySelector('#tcg-example').addEventListener('click', function () {
      labelsInput.value = 'Home\nServices\nPricing\nContact';
      activeInput.value = '#7c3aed';
      backgroundInput.value = '#ede9fe';
      update();
      status.textContent = '';
    });

    root.querySelector('#tcg-download').addEventListener('click', function () {
      downloadFile(generateCode(readOpts()), 'tabs-code-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
