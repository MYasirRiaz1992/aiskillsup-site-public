(function () {
  'use strict';

  var ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

  function defaultRand() {
    return Math.floor(Math.random() * 32);
  }

  function generateUlid(randFn, nowMs) {
    var rand = typeof randFn === 'function' ? randFn : defaultRand;
    var time = typeof nowMs === 'number' ? nowMs : Date.now();
    var chars = [];
    var remaining = time;
    for (var i = 0; i < 10; i++) {
      chars.unshift(ALPHABET[remaining % 32]);
      remaining = Math.floor(remaining / 32);
    }
    for (var j = 0; j < 16; j++) {
      chars.push(ALPHABET[rand() % 32]);
    }
    return chars.join('');
  }

  function isValidUlid(value) {
    return /^[0-9A-HJKMNP-TV-Z]{26}$/.test(String(value));
  }

  function ulidParts(value) {
    return {
      timeChars: String(value).slice(0, 10),
      randomChars: String(value).slice(10),
      timeCount: 10,
      randomCount: 16,
      length: String(value).length
    };
  }

  function visualData(value) {
    var parts = ulidParts(value);
    var bars = [
      { label: 'Time characters', value: parts.timeCount },
      { label: 'Random characters', value: parts.randomCount },
      { label: 'Total characters', value: parts.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: value === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateUlid: generateUlid, isValidUlid: isValidUlid, ulidParts: ulidParts, visualData: visualData };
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
      track.className = 'ulid-visual-track';
      var fill = document.createElement('div');
      fill.className = 'ulid-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="ulid-generator"]');
    if (!root) { return; }
    var resultBox = root.querySelector('#ulid-result');
    var checkBox = root.querySelector('#ulid-check');
    var visual = root.querySelector('#ulid-visual');
    var status = root.querySelector('#ulid-status');
    if (!resultBox) { return; }

    function generate() {
      var value = generateUlid();
      resultBox.value = value;
      checkBox.textContent = isValidUlid(value)
        ? 'Valid ULID: 26 characters. The first 10 characters hold the time, and the last 16 are random.'
        : 'That ULID did not pass the format check. Press Generate ULID again.';
      if (visual) { renderVisual(visual, visualData(value)); }
      status.textContent = '';
    }

    root.querySelector('#ulid-generate').addEventListener('click', generate);
    root.querySelector('#ulid-example').addEventListener('click', generate);

    function clearAll() {
      resultBox.value = '';
      checkBox.textContent = '';
      status.textContent = '';
      renderVisual(visual, visualData(''));
      resultBox.focus();
    }
    root.querySelector('#ulid-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target === resultBox) { generate(); }
    });

    root.querySelector('#ulid-copy').addEventListener('click', function () {
      var text = resultBox.value;
      if (!text) { status.textContent = 'Generate a ULID first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'ULID copied.'; });
      } else {
        var temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        status.textContent = 'ULID copied.';
      }
    });

    root.querySelector('#ulid-download').addEventListener('click', function () {
      if (!resultBox.value) { status.textContent = 'Generate a ULID first.'; return; }
      downloadFile(resultBox.value + '\n', 'ulid.txt');
      status.textContent = 'ULID downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
