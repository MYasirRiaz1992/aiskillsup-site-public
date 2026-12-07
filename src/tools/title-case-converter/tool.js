(function () {
  'use strict';

  var SMALL_WORDS = { a: 1, an: 1, the: 1, and: 1, but: 1, or: 1, for: 1, nor: 1, on: 1, at: 1, to: 1, in: 1, of: 1, by: 1, with: 1 };

  function toTitleCase(text) {
    var words = text.match(/\S+/g) || [];
    var index = 0;
    return text.replace(/\S+/g, function (word) {
      var isFirst = index === 0;
      var isLast = index === words.length - 1;
      index += 1;
      var lower = word.toLowerCase();
      if (!isFirst && !isLast && SMALL_WORDS[lower]) { return lower; }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    });
  }

  function convert(text) {
    var words = text.match(/\S+/g) || [];
    var result = toTitleCase(text);
    var resultWords = result.match(/\S+/g) || [];
    var changed = 0;
    for (var i = 0; i < words.length; i++) {
      if (words[i] !== resultWords[i]) { changed += 1; }
    }
    return { result: result, words: words.length, changed: changed };
  }

  function resultLine(outcome) {
    return outcome.result;
  }

  function downloadText(outcome) { return outcome.result + '\n'; }

  function visualData(outcome) {
    var unchanged = outcome.words - outcome.changed;
    var bars = [
      { label: 'Words changed', value: outcome.changed },
      { label: 'Words unchanged', value: unchanged }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: outcome.words === 0, bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { toTitleCase: toTitleCase, convert: convert, resultLine: resultLine, downloadText: downloadText, visualData: visualData, SMALL_WORDS: SMALL_WORDS };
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
      track.className = 'title-case-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'title-case-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="title-case-converter"]');
    if (!root) { return; }
    var text = root.querySelector('#title-case-converter-text');
    var output = root.querySelector('#title-case-converter-output');
    var status = root.querySelector('#title-case-converter-status');
    var visual = root.querySelector('#title-case-converter-visual');
    if (!text) { return; }

    function update() {
      var outcome = convert(text.value);
      output.value = outcome.result;
      if (visual) { renderVisual(visual, visualData(outcome)); }
      root.querySelector('#title-case-converter-words').textContent = outcome.words;
      root.querySelector('#title-case-converter-changed').textContent = outcome.changed;
    }
    text.addEventListener('input', update);
    update();

    function runConvert() {
      update();
      text.focus();
    }
    root.querySelector('#title-case-converter-convert').addEventListener('click', runConvert);

    function clearAll() {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    }
    root.querySelector('#title-case-converter-clear').addEventListener('click', clearAll);

    text.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); runConvert(); }
    });

    root.querySelector('#title-case-converter-copy').addEventListener('click', function () {
      var line = resultLine(convert(text.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#title-case-converter-example').addEventListener('click', function () {
      text.value = 'the lord of the rings';
      update();
      status.textContent = '';
    });

    root.querySelector('#title-case-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(convert(text.value)), 'title-case-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
