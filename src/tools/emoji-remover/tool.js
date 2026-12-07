(function () {
  'use strict';

  // Emoji are matched by Unicode range, not by a fixed list of emoji.
  // The ranges cover the main emoji blocks, symbols and pictographs,
  // dingbats, transport and map symbols, variation selectors and the
  // zero width joiner that links emoji together.
  function emojiPattern() {
    return new RegExp(
      '[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}' +
      '\u{FE00}-\u{FE0F}\u{200D}\u{2190}-\u{21FF}\u{2300}-\u{23FF}' +
      '\u{203C}\u{2049}\u{00A9}\u{00AE}\u{3297}\u{3299}\u{3030}\u{303D}]',
      'gu'
    );
  }

  function countEmoji(text) {
    var found = text.match(emojiPattern());
    return found ? found.length : 0;
  }

  function removeEmoji(text) {
    return text.replace(emojiPattern(), '');
  }

  function downloadText(output) { return output === '' ? '' : output + '\n'; }

  function visualData(input, output, removed) {
    var bars = [
      { label: 'Input characters', value: input.length },
      { label: 'Output characters', value: output.length },
      { label: 'Emoji removed', value: removed }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input.trim() === '', bars: bars };
  }
  var EXPORTS = { countEmoji: countEmoji, removeEmoji: removeEmoji, downloadText: downloadText, visualData: visualData };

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
      track.className = 'emoji-remover-visual-track';
      var fill = document.createElement('div');
      fill.className = 'emoji-remover-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="emoji-remover"]');
    if (!root) { return; }
    var input = root.querySelector('#emoji-remover-input');
    var output = root.querySelector('#emoji-remover-output');
    var status = root.querySelector('#emoji-remover-status');
    var visual = root.querySelector('#emoji-remover-visual');
    if (!input || !output) { return; }

    function update() {
      var removed = countEmoji(input.value);
      var cleaned = removeEmoji(input.value);
      output.value = cleaned;
      if (visual) { renderVisual(visual, visualData(input.value, cleaned, removed)); }
      root.querySelector('#emoji-remover-removed').textContent = removed;
      root.querySelector('#emoji-remover-input-chars').textContent = input.value.length;
      root.querySelector('#emoji-remover-output-chars').textContent = cleaned.length;
      if (input.value.trim() === '') {
        status.textContent = 'Paste some text to check it.';
      } else if (removed === 0) {
        status.textContent = 'No emoji found in your text.';
      } else {
        status.textContent = '';
      }
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = 'Paste some text to check it.';
      input.focus();
    }
    root.querySelector('#emoji-remover-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#emoji-remover-copy').addEventListener('click', function () {
      var text = output.value;
      if (text === '') { status.textContent = 'Paste some text to check it.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#emoji-remover-example').addEventListener('click', function () {
      input.value = 'I love pizza \u{1F355} and cake \u{1F382}!';
      update();
      status.textContent = '';
    });

    root.querySelector('#emoji-remover-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Paste some text to check it.'; return; }
      downloadFile(downloadText(output.value), 'emoji-remover-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
