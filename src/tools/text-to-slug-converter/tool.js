(function () {
  'use strict';

  function toSlug(text) {
    if (text === '' || text === null || typeof text === 'undefined') {
      return { error: 'Type or paste some text first.', result: '' };
    }
    var plain = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    var slug = plain
      .toLowerCase()
      .replace(/_/g, ' ')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/[\s_-]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (slug === '') {
      return { error: 'That text has no letters or numbers to make a slug from.', result: '' };
    }
    return { error: '', result: slug };
  }

  function visualData(text, result) {
    var bars = [
      { label: 'Input length', value: text.length },
      { label: 'Slug length', value: result.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text === '' || result === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { toSlug: toSlug, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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
      track.className = 'ts-visual-track';
      var fill = document.createElement('div');
      fill.className = 'ts-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-to-slug-converter"]');
    if (!root) { return; }
    var text = root.querySelector('#ts-text');
    var output = root.querySelector('#ts-output');
    var status = root.querySelector('#ts-status');
    var visual = root.querySelector('#ts-visual');
    if (!text || !output) { return; }

    function run() {
      var done = toSlug(text.value);
      if (done.error) {
        status.textContent = done.error;
        output.value = '';
        if (visual) { renderVisual(visual, visualData('', '')); }
        return;
      }
      output.value = done.result;
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData(text.value, done.result)); }
    }

    function clearAll() {
      text.value = '';
      output.value = '';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', '')); }
      text.focus();
    }

    root.querySelector('#ts-run').addEventListener('click', run);
    root.querySelector('#ts-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { run(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ts-example').addEventListener('click', function () {
      text.value = 'Hello World! My First Blog Post';
      run();
    });

    root.querySelector('#ts-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Make a slug first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#ts-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Make a slug first.'; return; }
      downloadFile(output.value, 'text-to-slug-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
