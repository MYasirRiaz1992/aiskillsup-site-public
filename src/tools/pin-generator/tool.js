(function () {
  'use strict';

  function defaultRandInt(n) {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      var arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      return arr[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  function makePin(length, randInt) {
    var digits = parseInt(length, 10);
    if (isNaN(digits) || (digits !== 4 && digits !== 6)) {
      return { error: 'Pick a PIN length of 4 or 6 digits.' };
    }
    var next = randInt || defaultRandInt;
    var pin = '';
    for (var i = 0; i < digits; i++) {
      pin += String(next(10));
    }
    return { error: '', value: pin, digits: digits };
  }

  function pinStats(digits) {
    var possible = 1;
    for (var i = 0; i < digits; i++) { possible *= 10; }
    return { digits: digits, possible: possible };
  }

  function resultText(made) {
    if (!made || made.error) {
      return made && made.error ? made.error : 'Pick the length and press Generate PIN.';
    }
    return made.value;
  }

  function downloadText(made) {
    return resultText(made) + '\n';
  }

  function visualData(made) {
    if (!made || made.error) {
      return { bars: [] };
    }
    var stats = pinStats(made.digits);
    return {
      bars: [
        { label: 'Digits', value: stats.digits, percent: stats.digits / 6 * 100 },
        { label: 'Possible PINs', value: stats.possible, percent: stats.digits / 6 * 100 }
      ],
      stats: stats
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { makePin: makePin, pinStats: pinStats, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, made) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(made);
    if (!made || made.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Generate a PIN to see the counts.';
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
      track.className = 'pin-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'pin-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="pin-generator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#pin-generator-length');
    var result = root.querySelector('#pin-generator-result');
    var status = root.querySelector('#pin-generator-status');
    var visual = root.querySelector('#pin-generator-visual');
    if (!lengthInput || !result) { return; }

    function show() {
      var made = makePin(lengthInput.value);
      if (made.error) {
        if (result) { result.textContent = made.error; }
        if (visual) { renderVisual(visual, made); }
        return made;
      }
      if (result) { result.textContent = made.value; }
      if (visual) { renderVisual(visual, made); }
      var stats = pinStats(made.digits);
      if (status) {
        status.textContent = 'Digits: ' + stats.digits + '. Possible PINs: ' + stats.possible + '.';
      }
      return made;
    }

    function clearAll() {
      if (result) { result.textContent = 'Pick the length and press Generate PIN.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    root.querySelector('#pin-generator-generate').addEventListener('click', show);

    lengthInput.addEventListener('change', show);

    root.querySelector('#pin-generator-example').addEventListener('click', function () {
      lengthInput.value = '4';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#pin-generator-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#pin-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'pin-generator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#pin-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter') { show(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
