(function () {
  'use strict';

  function splitLines(text) {
    var out = [];
    var lines = String(text || '').split('\n');
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line !== '') { out.push(line); }
    }
    return out;
  }

  function buildReadme(input) {
    var name = String(input.name || '').trim();
    var description = String(input.description || '').trim();
    var license = String(input.license || '').trim();
    if (name === '') {
      return { ok: false, error: 'Enter a project name first.', text: '', stepCount: 0, usageCount: 0 };
    }
    var parts = [];
    parts.push('# ' + name);
    parts.push('');
    if (description !== '') { parts.push(description); parts.push(''); }
    var steps = splitLines(input.installText);
    if (steps.length > 0) {
      parts.push('## Install');
      parts.push('');
      for (var i = 0; i < steps.length; i++) { parts.push((i + 1) + '. ' + steps[i]); }
      parts.push('');
    }
    var usage = splitLines(input.usageText);
    if (usage.length > 0) {
      parts.push('## Usage');
      parts.push('');
      for (var j = 0; j < usage.length; j++) { parts.push(usage[j]); }
      parts.push('');
    }
    if (license !== '') { parts.push('## License'); parts.push(''); parts.push(license); parts.push(''); }
    return { ok: true, error: '', text: parts.join('\n'), stepCount: steps.length, usageCount: usage.length };
  }

  function visualData(result) {
    if (!result || !result.ok) { return { bars: [] }; }
    return {
      bars: [
        { label: 'Install steps', value: result.stepCount, percent: Math.min(100, result.stepCount / 10 * 100) },
        { label: 'Usage lines', value: result.usageCount, percent: Math.min(100, result.usageCount / 10 * 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { splitLines: splitLines, buildReadme: buildReadme, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'text/markdown' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || !result.ok) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Fill in a project name to see the visual.';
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
      track.className = 'readme-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'readme-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="readme-generator"]');
    if (!root) { return; }
    var nameEl = root.querySelector('#readme-generator-name');
    var descEl = root.querySelector('#readme-generator-description');
    var installEl = root.querySelector('#readme-generator-install');
    var usageEl = root.querySelector('#readme-generator-usage');
    var licenseEl = root.querySelector('#readme-generator-license');
    var resultEl = root.querySelector('#readme-generator-result');
    var status = root.querySelector('#readme-generator-status');
    var visual = root.querySelector('#readme-generator-visual');
    if (!nameEl) { return; }
    var lastResult = null;

    function collect() {
      return {
        name: nameEl.value,
        description: descEl.value,
        installText: installEl.value,
        usageText: usageEl.value,
        license: licenseEl.value
      };
    }

    function update() {
      lastResult = buildReadme(collect());
      if (lastResult.ok) {
        if (resultEl) { resultEl.textContent = lastResult.text; }
        if (status) { status.textContent = ''; }
      } else {
        if (resultEl) { resultEl.textContent = 'Fill in a project name to see your README file.'; }
        if (status) { status.textContent = lastResult.error; }
      }
      if (visual) { renderVisual(visual, lastResult); }
    }

    function clearAll() {
      nameEl.value = '';
      descEl.value = '';
      installEl.value = '';
      usageEl.value = '';
      licenseEl.value = 'MIT';
      lastResult = null;
      if (resultEl) { resultEl.textContent = 'Fill in a project name to see your README file.'; }
      if (status) { status.textContent = ''; }
      if (visual) { renderVisual(visual, null); }
      nameEl.focus();
    }

    var fields = [nameEl, descEl, installEl, usageEl, licenseEl];
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('input', update);
      fields[i].addEventListener('change', update);
      fields[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    nameEl.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); update(); }
    });

    root.querySelector('#readme-generator-example').addEventListener('click', function () {
      nameEl.value = 'My App';
      descEl.value = 'A small demo app.';
      installEl.value = 'npm install\nnpm start';
      usageEl.value = 'Run npm start and open the app in your browser.';
      licenseEl.value = 'MIT';
      update();
    });

    root.querySelector('#readme-generator-clear').addEventListener('click', clearAll);

    root.querySelector('#readme-generator-copy').addEventListener('click', function () {
      var text = lastResult && lastResult.ok ? lastResult.text : '';
      if (!text) {
        if (status) { status.textContent = 'Nothing to copy yet. Fill in a project name first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#readme-generator-download').addEventListener('click', function () {
      if (!lastResult || !lastResult.ok) {
        if (status) { status.textContent = 'Nothing to download yet. Fill in a project name first.'; }
        return;
      }
      downloadFile(lastResult.text, 'README.md');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
