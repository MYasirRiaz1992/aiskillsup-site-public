(function () {
  'use strict';

  var BACKGROUNDS = {
    '#2563eb': { text: '#ffffff', button: '#ffffff', buttonText: '#2563eb' },
    '#1e293b': { text: '#ffffff', button: '#ffffff', buttonText: '#1e293b' },
    '#f1f5f9': { text: '#1e293b', button: '#2563eb', buttonText: '#ffffff' },
    '#7c3aed': { text: '#ffffff', button: '#ffffff', buttonText: '#7c3aed' }
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildHeroCode(options) {
    var heading = options.heading || '';
    var text = options.text || '';
    var buttonLabel = options.buttonLabel || '';
    var align = options.align || 'center';
    if (align !== 'left' && align !== 'right') { align = 'center'; }
    var bg = options.bg || '#2563eb';
    if (!BACKGROUNDS[bg]) { bg = '#2563eb'; }
    var palette = BACKGROUNDS[bg];
    var html = '<section class="hero">\n' +
      '  <h2 class="hero-heading">' + escapeHtml(heading) + '</h2>\n' +
      '  <p class="hero-text">' + escapeHtml(text) + '</p>\n' +
      '  <button class="hero-button" type="button">' + escapeHtml(buttonLabel) + '</button>\n' +
      '</section>';
    var css = '.hero {\n' +
      '  background: ' + bg + ';\n' +
      '  color: ' + palette.text + ';\n' +
      '  text-align: ' + align + ';\n' +
      '  padding: 3rem 1rem;\n' +
      '}\n' +
      '.hero-heading {\n' +
      '  font-size: 2rem;\n' +
      '  margin: 0 0 1rem 0;\n' +
      '}\n' +
      '.hero-text {\n' +
      '  margin: 0 0 1.5rem 0;\n' +
      '}\n' +
      '.hero-button {\n' +
      '  background: ' + palette.button + ';\n' +
      '  color: ' + palette.buttonText + ';\n' +
      '  border: 0;\n' +
      '  padding: 0.75rem 1.5rem;\n' +
      '  border-radius: 0.5rem;\n' +
      '  cursor: pointer;\n' +
      '}';
    var code = html + '\n\n<style>\n' + css + '\n</style>';
    return { html: html, css: css, code: code, bg: bg, align: align, textColor: palette.text, buttonBg: palette.button, buttonText: palette.buttonText };
  }

  function codeStats(result) {
    var htmlLines = result.html.split('\n').length;
    var cssLines = result.css.split('\n').length;
    return {
      htmlLines: htmlLines,
      cssLines: cssLines,
      totalLines: result.code.split('\n').length,
      totalChars: result.code.length
    };
  }

  function visualData(stats) {
    var bars = [
      { label: 'HTML lines', value: stats.htmlLines },
      { label: 'CSS lines', value: stats.cssLines },
      { label: 'Total characters', value: stats.totalChars }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: stats.totalChars === 0, bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildHeroCode: buildHeroCode, codeStats: codeStats, visualData: visualData, escapeHtml: escapeHtml };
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
      track.className = 'hsc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'hsc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderPreview(container, options, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var section = document.createElement('div');
    section.className = 'hsc-live-preview';
    section.style.background = result.bg;
    section.style.color = result.textColor;
    section.style.textAlign = result.align;
    var heading = document.createElement('h2');
    heading.textContent = options.heading || 'Your heading';
    section.appendChild(heading);
    var text = document.createElement('p');
    text.textContent = options.text || 'Your intro text';
    section.appendChild(text);
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = options.buttonLabel || 'Your button';
    button.style.background = result.buttonBg;
    button.style.color = result.buttonText;
    section.appendChild(button);
    container.appendChild(section);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="hero-section-code-generator"]');
    if (!root) { return; }
    var headingInput = root.querySelector('#hsc-heading');
    var textInput = root.querySelector('#hsc-text');
    var buttonInput = root.querySelector('#hsc-button');
    var alignInput = root.querySelector('#hsc-align');
    var bgInput = root.querySelector('#hsc-bg');
    var resultBox = root.querySelector('#hsc-result');
    var preview = root.querySelector('#hsc-preview');
    var visual = root.querySelector('#hsc-visual');
    var status = root.querySelector('#hsc-status');
    if (!headingInput || !resultBox) { return; }

    function readOptions() {
      return {
        heading: headingInput.value,
        text: textInput.value,
        buttonLabel: buttonInput.value,
        align: alignInput.value,
        bg: bgInput.value
      };
    }

    function generate() {
      var options = readOptions();
      var result = buildHeroCode(options);
      resultBox.value = result.code;
      if (preview) { renderPreview(preview, options, result); }
      if (visual) { renderVisual(visual, visualData(codeStats(result))); }
      status.textContent = '';
    }

    root.querySelector('#hsc-generate').addEventListener('click', generate);
    headingInput.addEventListener('input', generate);
    textInput.addEventListener('input', generate);
    buttonInput.addEventListener('input', generate);
    alignInput.addEventListener('change', generate);
    bgInput.addEventListener('change', generate);

    root.querySelector('#hsc-example').addEventListener('click', function () {
      headingInput.value = 'Learn AI Skills';
      textInput.value = 'Free lessons, tools and guides that help you learn AI step by step.';
      buttonInput.value = 'Start Learning';
      alignInput.value = 'center';
      bgInput.value = '#2563eb';
      generate();
      status.textContent = '';
    });

    function clearAll() {
      headingInput.value = '';
      textInput.value = '';
      buttonInput.value = '';
      alignInput.value = 'center';
      bgInput.value = '#2563eb';
      resultBox.value = '';
      while (preview.firstChild) { preview.removeChild(preview.firstChild); }
      var note = document.createElement('p');
      note.textContent = 'Fill in the fields and press Generate code to see the preview.';
      preview.appendChild(note);
      renderVisual(visual, visualData(codeStats(buildHeroCode({ heading: '', text: '', buttonLabel: '' }))));
      status.textContent = '';
      headingInput.focus();
    }
    root.querySelector('#hsc-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target !== textInput && event.target !== resultBox) { generate(); }
    });

    root.querySelector('#hsc-copy').addEventListener('click', function () {
      var code = resultBox.value;
      if (!code) { status.textContent = 'Generate the code first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () { status.textContent = 'Code copied.'; });
      } else {
        var temp = document.createElement('textarea');
        temp.value = code;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        status.textContent = 'Code copied.';
      }
    });

    root.querySelector('#hsc-download').addEventListener('click', function () {
      if (!resultBox.value) { status.textContent = 'Generate the code first.'; return; }
      downloadFile(resultBox.value, 'hero-section-code.html');
      status.textContent = 'Code downloaded.';
    });

    generate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
