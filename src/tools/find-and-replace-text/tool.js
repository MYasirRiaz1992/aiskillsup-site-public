(function () {
  'use strict';

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function findReplace(text, find, replacement, caseSensitive) {
    if (text === '' || text === null || typeof text === 'undefined') {
      return { error: 'Type or paste some text first.', result: '', count: 0 };
    }
    if (find === '' || find === null || typeof find === 'undefined') {
      return { error: 'Type the word or phrase to find first.', result: '', count: 0 };
    }
    var rep = replacement === null || typeof replacement === 'undefined' ? '' : replacement;
    var count = 0;
    var result;
    if (caseSensitive) {
      var parts = text.split(find);
      count = parts.length - 1;
      result = parts.join(rep);
    } else {
      var pattern = new RegExp(escapeRegExp(find), 'gi');
      var matches = text.match(pattern);
      count = matches ? matches.length : 0;
      result = text.replace(pattern, function () { return rep; });
    }
    return { error: '', result: result, count: count };
  }

  function visualData(text, result, count) {
    var bars = [
      { label: 'Input length', value: text.length },
      { label: 'Output length', value: result.length },
      { label: 'Replacements made', value: count }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text === '' || result === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { findReplace: findReplace, visualData: visualData };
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
      track.className = 'fr-visual-track';
      var fill = document.createElement('div');
      fill.className = 'fr-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="find-and-replace-text"]');
    if (!root) { return; }
    var text = root.querySelector('#fr-text');
    var find = root.querySelector('#fr-find');
    var replace = root.querySelector('#fr-replace');
    var caseBox = root.querySelector('#fr-case');
    var output = root.querySelector('#fr-output');
    var countLine = root.querySelector('#fr-count');
    var status = root.querySelector('#fr-status');
    var visual = root.querySelector('#fr-visual');
    if (!text || !output) { return; }

    function run() {
      var done = findReplace(text.value, find.value, replace.value, caseBox.checked);
      if (done.error) {
        status.textContent = done.error;
        output.value = '';
        countLine.textContent = '';
        if (visual) { renderVisual(visual, visualData('', '', 0)); }
        return;
      }
      output.value = done.result;
      countLine.textContent = done.count === 1 ? '1 replacement made.' : done.count + ' replacements made.';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData(text.value, done.result, done.count)); }
    }

    function clearAll() {
      text.value = '';
      find.value = '';
      replace.value = '';
      caseBox.checked = false;
      output.value = '';
      countLine.textContent = '';
      status.textContent = '';
      if (visual) { renderVisual(visual, visualData('', '', 0)); }
      text.focus();
    }

    root.querySelector('#fr-run').addEventListener('click', run);
    root.querySelector('#fr-clear').addEventListener('click', clearAll);

    [find, replace].forEach(function (field) {
      field.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { run(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });
    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fr-example').addEventListener('click', function () {
      text.value = 'The cat sat on the cat mat.';
      find.value = 'cat';
      replace.value = 'dog';
      caseBox.checked = false;
      run();
    });

    root.querySelector('#fr-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Change some text first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#fr-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Change some text first.'; return; }
      downloadFile(output.value, 'find-and-replace-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
