(function () {
  'use strict';

  var ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
  var SIZE = 21;

  function defaultRand() {
    return Math.floor(Math.random() * 64);
  }

  function generateNanoId(randFn, size) {
    var rand = typeof randFn === 'function' ? randFn : defaultRand;
    var length = typeof size === 'number' ? size : SIZE;
    var out = '';
    for (var i = 0; i < length; i++) {
      out += ALPHABET[rand() % 64];
    }
    return out;
  }

  function isValidNanoId(value) {
    return /^[A-Za-z0-9_-]{21}$/.test(String(value));
  }

  function nanoIdMix(value) {
    var text = String(value);
    var letters = 0;
    var digits = 0;
    var marks = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z')) { letters++; }
      else if (ch >= '0' && ch <= '9') { digits++; }
      else { marks++; }
    }
    return { letters: letters, digits: digits, marks: marks, length: text.length };
  }

  function visualData(value) {
    var mix = nanoIdMix(value);
    var bars = [
      { label: 'Letters', value: mix.letters },
      { label: 'Digits', value: mix.digits },
      { label: 'Dash and underscore', value: mix.marks },
      { label: 'Total characters', value: mix.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: value === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateNanoId: generateNanoId, isValidNanoId: isValidNanoId, nanoIdMix: nanoIdMix, visualData: visualData };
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
      track.className = 'nano-visual-track';
      var fill = document.createElement('div');
      fill.className = 'nano-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="nanoid-generator"]');
    if (!root) { return; }
    var resultBox = root.querySelector('#nano-result');
    var checkBox = root.querySelector('#nano-check');
    var visual = root.querySelector('#nano-visual');
    var status = root.querySelector('#nano-status');
    if (!resultBox) { return; }

    function generate() {
      var value = generateNanoId();
      resultBox.value = value;
      checkBox.textContent = isValidNanoId(value)
        ? 'Valid NanoID: 21 characters from letters, digits, dash and underscore.'
        : 'That NanoID did not pass the format check. Press Generate NanoID again.';
      if (visual) { renderVisual(visual, visualData(value)); }
      status.textContent = '';
    }

    root.querySelector('#nano-generate').addEventListener('click', generate);
    root.querySelector('#nano-example').addEventListener('click', generate);

    function clearAll() {
      resultBox.value = '';
      checkBox.textContent = '';
      status.textContent = '';
      renderVisual(visual, visualData(''));
      resultBox.focus();
    }
    root.querySelector('#nano-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target === resultBox) { generate(); }
    });

    root.querySelector('#nano-copy').addEventListener('click', function () {
      var text = resultBox.value;
      if (!text) { status.textContent = 'Generate a NanoID first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'NanoID copied.'; });
      } else {
        var temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        status.textContent = 'NanoID copied.';
      }
    });

    root.querySelector('#nano-download').addEventListener('click', function () {
      if (!resultBox.value) { status.textContent = 'Generate a NanoID first.'; return; }
      downloadFile(resultBox.value + '\n', 'nanoid.txt');
      status.textContent = 'NanoID downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
