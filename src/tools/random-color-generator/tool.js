(function () {
  'use strict';

  function randomByte() {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      var bytes = new Uint8Array(1);
      crypto.getRandomValues(bytes);
      return bytes[0];
    }
    return Math.floor(Math.random() * 256);
  }

  function byteToHex(n) {
    var h = n.toString(16);
    return h.length === 1 ? '0' + h : h;
  }

  function randomHex() {
    return '#' + byteToHex(randomByte()) + byteToHex(randomByte()) + byteToHex(randomByte());
  }

  function isValidHex(input) {
    if (typeof input !== 'string') { return false; }
    return /^#[0-9a-f]{6}$/.test(input);
  }

  function randomPalette(count) {
    var n = parseInt(count, 10);
    if (isNaN(n) || n < 1) { return []; }
    if (n > 20) { n = 20; }
    var out = [];
    for (var i = 0; i < n; i++) {
      out.push(randomHex());
    }
    return out;
  }

  function resultSummary(list) {
    if (!list || list.length === 0) { return ''; }
    if (list.length === 1) {
      return 'Your random colour is ' + list[0] + '. It was made in your browser, and nothing was sent anywhere.';
    }
    return 'Your random palette of ' + list.length + ' colours is: ' + list.join(', ') + '. The colours were made in your browser, and nothing was sent anywhere.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { randomHex: randomHex, randomPalette: randomPalette, isValidHex: isValidHex, resultSummary: resultSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="random-color-generator"]');
    if (!root) { return; }
    var countField = root.querySelector('#random-color-generator-count');
    var result = root.querySelector('#random-color-generator-result');
    var status = root.querySelector('#random-color-generator-status');
    var visual = root.querySelector('#random-color-generator-visual');
    if (!countField || !result) { return; }

    var lastSummary = '';
    var lastList = [];

    function renderVisual(list) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (list.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Press Try an example to make some random colours.';
        visual.appendChild(emptyLine);
        return;
      }
      for (var i = 0; i < list.length; i++) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = 'Colour ' + (i + 1) + ': ' + list[i];
        row.appendChild(label);
        var swatch = document.createElement('div');
        swatch.className = 'random-color-generator-swatch';
        swatch.style.backgroundColor = list[i];
        swatch.setAttribute('role', 'img');
        swatch.setAttribute('aria-label', 'Colour ' + (i + 1) + ' ' + list[i]);
        row.appendChild(swatch);
        visual.appendChild(row);
      }
    }

    function generate() {
      var count = parseInt(countField.value, 10);
      if (isNaN(count) || count < 1) { count = 5; }
      lastList = randomPalette(count);
      lastSummary = resultSummary(lastList);
      result.textContent = lastSummary;
      renderVisual(lastList);
    }

    function loadExample() {
      countField.value = '5';
      generate();
      if (status) { status.textContent = 'Example palette made. Five random colours, made in your browser.'; }
    }

    function clearAll() {
      lastList = [];
      lastSummary = '';
      result.textContent = 'Press Try an example to make some random colours.';
      if (status) { status.textContent = ''; }
      renderVisual([]);
    }

    countField.addEventListener('change', generate);

    root.querySelector('#random-color-generator-example').addEventListener('click', loadExample);

    root.querySelector('#random-color-generator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#random-color-generator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'random-color-generator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#random-color-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    generate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
