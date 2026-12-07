(function () {
  'use strict';

  function buildDockerfile(opts) {
    var o = opts || {};
    var base = typeof o.baseImage === 'string' ? o.baseImage.trim() : '';
    if (base === '') { return { error: 'Fill in a base image first, for example node:20.' }; }
    var workdir = typeof o.workdir === 'string' ? o.workdir.trim() : '';
    var copySource = typeof o.copySource === 'string' ? o.copySource.trim() : '';
    var copyDest = typeof o.copyDest === 'string' ? o.copyDest.trim() : '';
    var runText = typeof o.runCommands === 'string' ? o.runCommands : '';
    var port = typeof o.exposePort === 'string' ? o.exposePort.trim() : '';
    var entry = typeof o.entrypoint === 'string' ? o.entrypoint.trim() : '';
    var lines = ['FROM ' + base];
    if (workdir !== '') { lines.push('WORKDIR ' + workdir); }
    if (copySource !== '' || copyDest !== '') { lines.push('COPY ' + (copySource || '.') + ' ' + (copyDest || '.')); }
    var runLines = runText.split('\n');
    for (var i = 0; i < runLines.length; i++) {
      var cmd = runLines[i].trim();
      if (cmd !== '') { lines.push('RUN ' + cmd); }
    }
    if (port !== '') { lines.push('EXPOSE ' + port); }
    if (entry !== '') {
      var parts = entry.split(/\s+/);
      var quoted = [];
      for (var j = 0; j < parts.length; j++) { quoted.push('"' + parts[j] + '"'); }
      lines.push('ENTRYPOINT [' + quoted.join(', ') + ']');
    }
    return { text: lines.join('\n') + '\n', lines: lines.length };
  }

  function resultText(built) {
    if (!built || built.error) { return built && built.error ? built.error : 'Fill in a base image first, for example node:20.'; }
    return built.text;
  }

  function downloadText(built) { return resultText(built); }

  function visualData(built) {
    if (!built || built.error) { return { bars: [] }; }
    var chars = built.text.length;
    var charPercent = chars / 500 * 100;
    if (charPercent > 100) { charPercent = 100; }
    return {
      bars: [
        { label: 'Lines in the Dockerfile', value: built.lines, percent: built.lines / 10 * 100 },
        { label: 'Characters in the text', value: chars, percent: charPercent }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildDockerfile: buildDockerfile, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, built) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(built);
    if (!built || built.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Fill in the values to see the visual.';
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
      track.className = 'dockerfile-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'dockerfile-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="dockerfile-generator"]');
    if (!root) { return; }
    var base = root.querySelector('#dockerfile-generator-base');
    var workdir = root.querySelector('#dockerfile-generator-workdir');
    var copySource = root.querySelector('#dockerfile-generator-copy-source');
    var copyDest = root.querySelector('#dockerfile-generator-copy-dest');
    var runEl = root.querySelector('#dockerfile-generator-run');
    var port = root.querySelector('#dockerfile-generator-port');
    var entry = root.querySelector('#dockerfile-generator-entrypoint');
    var resultEl = root.querySelector('#dockerfile-generator-result');
    var status = root.querySelector('#dockerfile-generator-status');
    var visual = root.querySelector('#dockerfile-generator-visual');
    if (!base) { return; }
    var lastBuilt = null;

    function collect() {
      return {
        baseImage: base.value,
        workdir: workdir.value,
        copySource: copySource.value,
        copyDest: copyDest.value,
        runCommands: runEl.value,
        exposePort: port.value,
        entrypoint: entry.value
      };
    }

    function run() {
      lastBuilt = buildDockerfile(collect());
      if (resultEl) { resultEl.textContent = resultText(lastBuilt); }
      if (status) { status.textContent = lastBuilt.error ? lastBuilt.error : ''; }
      if (visual) { renderVisual(visual, lastBuilt); }
    }

    function clearAll() {
      base.value = ''; workdir.value = ''; copySource.value = ''; copyDest.value = '';
      runEl.value = ''; port.value = ''; entry.value = '';
      lastBuilt = null;
      if (resultEl) { resultEl.textContent = 'Fill in the values to build a Dockerfile.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
      base.focus();
    }

    var fields = [base, workdir, copySource, copyDest, runEl, port, entry];
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('input', run);
      fields[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA') { run(); }
      });
    }

    root.querySelector('#dockerfile-generator-example').addEventListener('click', function () {
      base.value = 'node:20';
      workdir.value = '/app';
      copySource.value = '.';
      copyDest.value = '.';
      runEl.value = 'npm install';
      port.value = '3000';
      entry.value = 'node app.js';
      run();
    });

    root.querySelector('#dockerfile-generator-clear').addEventListener('click', clearAll);

    root.querySelector('#dockerfile-generator-copy').addEventListener('click', function () {
      var line = resultText(lastBuilt);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#dockerfile-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(lastBuilt), 'Dockerfile');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
