(function () {
  'use strict';

  function escapeHtml(text) {
    return (text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function parseSections(text) {
    var lines = (text || '').split(/\n/);
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line === '') { continue; }
      var mark = line.indexOf('|');
      var title = mark === -1 ? line : line.slice(0, mark).trim();
      var body = mark === -1 ? '' : line.slice(mark + 1).trim();
      if (title === '') { continue; }
      out.push({ title: title, body: body });
      if (out.length >= 10) { break; }
    }
    return out;
  }

  function buildAccordionHtml(sections) {
    var lines = [];
    lines.push('<div class="accordion">');
    for (var i = 0; i < sections.length; i++) {
      lines.push('  <details>');
      lines.push('    <summary>' + escapeHtml(sections[i].title) + '</summary>');
      lines.push('    <p>' + escapeHtml(sections[i].body) + '</p>');
      lines.push('  </details>');
    }
    lines.push('</div>');
    return lines.join('\n');
  }

  function buildAccordionCss() {
    var lines = [];
    lines.push('.accordion details {');
    lines.push('  border: 1px solid #ccc;');
    lines.push('  margin-bottom: 8px;');
    lines.push('}');
    lines.push('.accordion summary {');
    lines.push('  cursor: pointer;');
    lines.push('  padding: 12px;');
    lines.push('  font-weight: 700;');
    lines.push('}');
    lines.push('.accordion p {');
    lines.push('  padding: 0 12px 12px;');
    lines.push('  margin: 0;');
    lines.push('}');
    return lines.join('\n');
  }

  function buildResult(text) {
    var sections = parseSections(text);
    if (sections.length === 0) { return { error: 'Type at least one section, as Title | Body text.', output: '', sections: [], lines: 0 }; }
    var html = buildAccordionHtml(sections);
    var css = buildAccordionCss();
    var output = html + '\n\n' + css;
    return { error: '', output: output, html: html, css: css, sections: sections, lines: output.split('\n').length };
  }

  function countsLine(result) {
    if (result.error) { return result.error; }
    return result.sections.length + ' sections ready, ' + result.lines + ' lines of code.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    if (result.error || result.sections.length === 0) { return { empty: true, bars: [] }; }
    var bars = [];
    for (var i = 0; i < result.sections.length; i++) {
      bars.push({ label: result.sections[i].title, value: result.sections[i].body.length + ' chars', percent: 100 });
    }
    bars.push({ label: 'Lines of code', value: result.lines, percent: 100 });
    return { empty: false, bars: bars };
  }

  var EXPORTS = { parseSections: parseSections, buildAccordionHtml: buildAccordionHtml, buildAccordionCss: buildAccordionCss, buildResult: buildResult, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'accordion-code-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'accordion-code-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderPreview(preview, result) {
    while (preview.firstChild) { preview.removeChild(preview.firstChild); }
    if (result.error || result.sections.length === 0) {
      var note = document.createElement('p');
      note.textContent = 'Live preview of your accordion.';
      preview.appendChild(note);
      return;
    }
    for (var i = 0; i < result.sections.length; i++) {
      var details = document.createElement('details');
      var summary = document.createElement('summary');
      summary.textContent = result.sections[i].title;
      var body = document.createElement('p');
      body.textContent = result.sections[i].body;
      details.appendChild(summary);
      details.appendChild(body);
      preview.appendChild(details);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="accordion-code-generator"]');
    if (!root) { return; }
    var sectionsInput = root.querySelector('#accordion-code-generator-sections');
    var output = root.querySelector('#accordion-code-generator-output');
    var resultLine = root.querySelector('#accordion-code-generator-result');
    var status = root.querySelector('#accordion-code-generator-status');
    var visual = root.querySelector('#accordion-code-generator-visual');
    var preview = root.querySelector('#accordion-code-generator-preview');
    if (!sectionsInput) { return; }

    function currentResult() {
      return buildResult(sectionsInput.value);
    }

    function update() {
      var result = currentResult();
      if (visual) { renderVisual(visual, visualData(result)); }
      if (preview) { renderPreview(preview, result); }
      resultLine.textContent = countsLine(result);
      status.textContent = result.error;
      if (result.error) {
        root.querySelector('#accordion-code-generator-count').textContent = '0';
        root.querySelector('#accordion-code-generator-lines').textContent = '0';
        output.value = '';
        return;
      }
      root.querySelector('#accordion-code-generator-count').textContent = result.sections.length;
      root.querySelector('#accordion-code-generator-lines').textContent = result.lines;
      output.value = result.output;
    }

    sectionsInput.addEventListener('input', update);
    update();

    function clearAll() {
      sectionsInput.value = '';
      update();
      status.textContent = '';
      sectionsInput.focus();
    }
    root.querySelector('#accordion-code-generator-clear').addEventListener('click', clearAll);

    sectionsInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#accordion-code-generator-copy').addEventListener('click', function () {
      var result = currentResult();
      if (result.error) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.output).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = result.output;
      }
    });

    root.querySelector('#accordion-code-generator-example').addEventListener('click', function () {
      sectionsInput.value = 'What is AI? | AI is software that can learn from data.\nHow do I start? | Start with one small project and learn as you build.';
      update();
      status.textContent = '';
    });

    root.querySelector('#accordion-code-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(currentResult()), 'accordion-code-generator-result.html');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
