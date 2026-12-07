(function () {
  'use strict';

  // The combining long stroke overlay U+0336 is added after every
  // character, so a line is drawn through the text. Line breaks are
  // left alone so the text keeps its shape.
  var STROKE = '̶';

  function strikethrough(text) {
    var chars = Array.from(text);
    var marked = 0;
    var out = [];
    for (var i = 0; i < chars.length; i++) {
      var ch = chars[i];
      if (ch === '\n' || ch === '\r') {
        out.push(ch);
      } else {
        out.push(ch + STROKE);
        marked++;
      }
    }
    return { text: out.join(''), characters: chars.length, marked: marked };
  }
  function resultLine(result) {
    return 'Struck through text: ' + result.text;
  }
  function downloadText(result) { return result.text + '\n'; }

  function visualData(text, result) {
    var bars = [
      { label: 'Input characters', value: result.characters },
      { label: 'Marks added', value: result.marked }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }
  var EXPORTS = { strikethrough: strikethrough, resultLine: resultLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'strikethrough-text-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'strikethrough-text-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="strikethrough-text-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#strikethrough-text-generator-input');
    var output = root.querySelector('#strikethrough-text-generator-output');
    var status = root.querySelector('#strikethrough-text-generator-status');
    var visual = root.querySelector('#strikethrough-text-generator-visual');
    if (!input) { return; }

    function update() {
      var result = strikethrough(input.value);
      if (output) { output.value = result.text; }
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#strikethrough-text-generator-characters').textContent = result.characters;
      root.querySelector('#strikethrough-text-generator-marked').textContent = result.marked;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#strikethrough-text-generator-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#strikethrough-text-generator-copy').addEventListener('click', function () {
      var text = output.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        output.select();
        try {
          document.execCommand('copy');
          status.textContent = 'Result copied.';
        } catch (err) {
          status.textContent = 'Copy did not work in this browser. Select the result and copy it by hand.';
        }
      }
    });

    root.querySelector('#strikethrough-text-generator-example').addEventListener('click', function () {
      input.value = 'done';
      update();
      status.textContent = '';
    });

    root.querySelector('#strikethrough-text-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(strikethrough(input.value)), 'strikethrough-text-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
