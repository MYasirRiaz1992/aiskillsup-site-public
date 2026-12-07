(function () {
  'use strict';

  function wordsOf(text) {
    return text.replace(/[^A-Za-z0-9]+/g, ' ').trim().split(/\s+/).filter(function (w) { return w !== ''; });
  }
  function cap(word) {
    if (word === '') { return ''; }
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }
  function toUpper(text) { return text.toUpperCase(); }
  function toLower(text) { return text.toLowerCase(); }
  function toTitle(text) {
    return text.toLowerCase().replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); });
  }
  function toSentence(text) {
    var lower = text.toLowerCase();
    return lower.replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, function (c) { return c.toUpperCase(); });
  }
  function toCamel(text) {
    var words = wordsOf(text);
    if (words.length === 0) { return ''; }
    var out = words[0].toLowerCase();
    for (var i = 1; i < words.length; i++) { out += cap(words[i]); }
    return out;
  }
  function toSnake(text) {
    return wordsOf(text).map(function (w) { return w.toLowerCase(); }).join('_');
  }
  function toKebab(text) {
    return wordsOf(text).map(function (w) { return w.toLowerCase(); }).join('-');
  }

  function visualData(text) {
    var trimmed = text.trim();
    var words = trimmed === '' ? 0 : trimmed.split(/\s+/).length;
    var lines = text === '' ? 0 : text.split(/\n/).length;
    var bars = [
      { label: 'Words', value: words },
      { label: 'Characters', value: text.length },
      { label: 'Lines', value: lines }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      toUpper: toUpper, toLower: toLower, toTitle: toTitle,
      toSentence: toSentence, toCamel: toCamel, toSnake: toSnake, toKebab: toKebab,
      visualData: visualData
    };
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
      track.className = 'tcc-visual-track';
      var fill = document.createElement('div');
      fill.className = 'tcc-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-case-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#tcc-input');
    var output = root.querySelector('#tcc-output');
    var status = root.querySelector('#tcc-status');
    if (!input || !output) { return; }
    var visual = root.querySelector('#tcc-visual');
    if (visual) { renderVisual(visual, visualData('')); }

    function run(fn) {
      output.value = fn(input.value);
      if (visual) { renderVisual(visual, visualData(output.value)); }
      status.textContent = '';
    }
    root.querySelector('#tcc-upper').addEventListener('click', function () { run(toUpper); });
    root.querySelector('#tcc-lower').addEventListener('click', function () { run(toLower); });
    root.querySelector('#tcc-title').addEventListener('click', function () { run(toTitle); });
    root.querySelector('#tcc-sentence').addEventListener('click', function () { run(toSentence); });
    root.querySelector('#tcc-camel').addEventListener('click', function () { run(toCamel); });
    root.querySelector('#tcc-snake').addEventListener('click', function () { run(toSnake); });
    root.querySelector('#tcc-kebab').addEventListener('click', function () { run(toKebab); });

    root.querySelector('#tcc-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Convert some text first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Converted text copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();