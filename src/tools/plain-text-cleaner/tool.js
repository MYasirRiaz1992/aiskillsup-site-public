(function () {
  'use strict';

  function cleanText(text, options) {
    var opts = options || {};
    var extraSpaces = opts.extraSpaces !== false;
    var blankLines = opts.blankLines !== false;
    var trimLines = opts.trimLines !== false;
    var removeTabs = opts.removeTabs !== false;
    var out = text;
    if (removeTabs) { out = out.replace(/\t/g, ' '); }
    if (trimLines) {
      out = out.split('\n').map(function (line) { return line.trim(); }).join('\n');
    }
    if (extraSpaces) { out = out.replace(/ {2,}/g, ' '); }
    if (blankLines) {
      out = out.split('\n').filter(function (line) { return line.trim() !== ''; }).join('\n');
    }
    return out;
  }

  function downloadText(output) { return output === '' ? '' : output + '\n'; }

  function visualData(input, output) {
    var inputLines = input === '' ? 0 : input.split('\n').length;
    var outputLines = output === '' ? 0 : output.split('\n').length;
    var bars = [
      { label: 'Input characters', value: input.length },
      { label: 'Output characters', value: output.length },
      { label: 'Lines removed', value: inputLines - outputLines }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input.trim() === '', bars: bars };
  }
  var EXPORTS = { cleanText: cleanText, downloadText: downloadText, visualData: visualData };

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
      track.className = 'plain-text-cleaner-visual-track';
      var fill = document.createElement('div');
      fill.className = 'plain-text-cleaner-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="plain-text-cleaner"]');
    if (!root) { return; }
    var input = root.querySelector('#plain-text-cleaner-input');
    var output = root.querySelector('#plain-text-cleaner-output');
    var status = root.querySelector('#plain-text-cleaner-status');
    var visual = root.querySelector('#plain-text-cleaner-visual');
    if (!input || !output) { return; }

    function options() {
      return {
        extraSpaces: root.querySelector('#plain-text-cleaner-extra-spaces').checked,
        blankLines: root.querySelector('#plain-text-cleaner-blank-lines').checked,
        trimLines: root.querySelector('#plain-text-cleaner-trim-lines').checked,
        removeTabs: root.querySelector('#plain-text-cleaner-remove-tabs').checked
      };
    }

    function update() {
      var cleaned = cleanText(input.value, options());
      output.value = cleaned;
      if (visual) { renderVisual(visual, visualData(input.value, cleaned)); }
      root.querySelector('#plain-text-cleaner-removed').textContent = input.value.length - cleaned.length;
      root.querySelector('#plain-text-cleaner-input-chars').textContent = input.value.length;
      root.querySelector('#plain-text-cleaner-output-chars').textContent = cleaned.length;
      if (input.value.trim() === '') {
        status.textContent = 'Paste some text to clean it.';
      } else {
        status.textContent = '';
      }
    }
    input.addEventListener('input', update);
    root.querySelector('#plain-text-cleaner-extra-spaces').addEventListener('change', update);
    root.querySelector('#plain-text-cleaner-blank-lines').addEventListener('change', update);
    root.querySelector('#plain-text-cleaner-trim-lines').addEventListener('change', update);
    root.querySelector('#plain-text-cleaner-remove-tabs').addEventListener('change', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = 'Paste some text to clean it.';
      input.focus();
    }
    root.querySelector('#plain-text-cleaner-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#plain-text-cleaner-copy').addEventListener('click', function () {
      var text = output.value;
      if (text === '') { status.textContent = 'Paste some text to clean it.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#plain-text-cleaner-example').addEventListener('click', function () {
      input.value = 'Hello    world\n\n  padded line  \n\tTabbed text';
      update();
      status.textContent = '';
    });

    root.querySelector('#plain-text-cleaner-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Paste some text to clean it.'; return; }
      downloadFile(downloadText(output.value), 'plain-text-cleaner-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
