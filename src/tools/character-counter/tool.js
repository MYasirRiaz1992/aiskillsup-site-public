(function () {
  'use strict';

  function countChars(text) {
    var trimmed = text.trim();
    var words = trimmed === '' ? 0 : trimmed.split(/\s+/).length;
    var lines = text === '' ? 0 : text.split(/\n/).length;
    var bytes = 0;
    if (typeof TextEncoder !== 'undefined') {
      bytes = new TextEncoder().encode(text).length;
    } else {
      bytes = unescape(encodeURIComponent(text)).length;
    }
    return {
      characters: text.length,
      withoutSpaces: text.replace(/\s/g, '').length,
      words: words,
      lines: lines,
      bytes: bytes
    };
  }

  function visualData(text, r) {
    var bars = [
      { label: 'Characters', value: r.characters },
      { label: 'Characters without spaces', value: r.withoutSpaces },
      { label: 'Words', value: r.words },
      { label: 'Lines', value: r.lines }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countChars: countChars, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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
      track.className = 'cc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'cc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="character-counter"]');
    if (!root) { return; }
    var text = root.querySelector('#cc-text');
    var status = root.querySelector('#cc-status');
    var visual = root.querySelector('#cc-visual');
    if (!text) { return; }

    function update() {
      var r = countChars(text.value);
      if (visual) { renderVisual(visual, visualData(text.value, r)); }
      root.querySelector('#cc-chars').textContent = r.characters;
      root.querySelector('#cc-chars-nospace').textContent = r.withoutSpaces;
      root.querySelector('#cc-words').textContent = r.words;
      root.querySelector('#cc-lines').textContent = r.lines;
      root.querySelector('#cc-bytes').textContent = r.bytes;
    }
    text.addEventListener('input', update);
    update();

    root.querySelector('#cc-clear').addEventListener('click', function () {
      text.value = '';
      update();
      status.textContent = '';
      text.focus();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();