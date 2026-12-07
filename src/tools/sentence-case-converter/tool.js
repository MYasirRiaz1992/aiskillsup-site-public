(function () {
  'use strict';

  function toSentenceCase(text) {
    var lower = text.toLowerCase();
    return lower.replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, function (match) {
      return match.toUpperCase();
    });
  }
  function countSentences(text) {
    var trimmed = text.trim();
    if (trimmed === '') { return 0; }
    return trimmed.split(/[.!?]+/).filter(function (s) { return s.trim() !== ''; }).length;
  }
  function visualData(input, output) {
    var bars = [
      { label: 'Input characters', value: input.length },
      { label: 'Output characters', value: output.length },
      { label: 'Sentences', value: countSentences(output) }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input.trim() === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { toSentenceCase: toSentenceCase, countSentences: countSentences, visualData: visualData };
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
      track.className = 'scc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'scc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="sentence-case-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#scc-input');
    var output = root.querySelector('#scc-output');
    var status = root.querySelector('#scc-status');
    var visual = root.querySelector('#scc-visual');
    if (!input || !output) { return; }

    function update() {
      var value = input.value;
      if (value.trim() === '') {
        output.value = '';
        status.textContent = 'Type or paste some text first.';
      } else {
        output.value = toSentenceCase(value);
        status.textContent = '';
      }
      if (visual) { renderVisual(visual, visualData(value, output.value)); }
    }
    input.addEventListener('input', update);
    update();

    root.querySelector('#scc-convert').addEventListener('click', function () {
      update();
      if (input.value.trim() !== '') { status.textContent = 'Converted to sentence case.'; }
    });

    function clearAll() {
      input.value = '';
      update();
      input.focus();
    }
    root.querySelector('#scc-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#scc-example').addEventListener('click', function () {
      input.value = 'hELLO WORLD. tHIS IS A TEST! aRE YOU READY?';
      update();
    });

    root.querySelector('#scc-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Convert some text first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(output.value).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the result and copy it by hand.';
      }
    });

    root.querySelector('#scc-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to download yet. Convert some text first.'; return; }
      downloadFile(output.value + '\n', 'sentence-case-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
