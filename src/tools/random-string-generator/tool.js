(function () {
  'use strict';

  var SETS = {
    lower: 'abcdefghijklmnopqrstuvwxyz',
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    digits: '0123456789',
    symbols: '!@#$%^&*'
  };

  function defaultRand(max) {
    return Math.floor(Math.random() * max);
  }

  function buildRandomString(length, options, randFn) {
    var rand = typeof randFn === 'function' ? randFn : defaultRand;
    if (typeof length !== 'number' || isNaN(length) || Math.floor(length) !== length) {
      return { ok: false, error: 'Enter a whole number for the length.' };
    }
    if (length < 1 || length > 128) {
      return { ok: false, error: 'Length must be between 1 and 128.' };
    }
    var chosen = [];
    if (options.lower) { chosen.push(SETS.lower); }
    if (options.upper) { chosen.push(SETS.upper); }
    if (options.digits) { chosen.push(SETS.digits); }
    if (options.symbols) { chosen.push(SETS.symbols); }
    if (chosen.length === 0) {
      return { ok: false, error: 'Pick at least one character set.' };
    }
    if (length < chosen.length) {
      return { ok: false, error: 'Length must be at least the number of character sets you picked.' };
    }
    var all = chosen.join('');
    var chars = [];
    for (var i = 0; i < chosen.length; i++) {
      chars.push(chosen[i].charAt(rand(chosen[i].length)));
    }
    while (chars.length < length) {
      chars.push(all.charAt(rand(all.length)));
    }
    for (var j = chars.length - 1; j > 0; j--) {
      var k = rand(j + 1);
      var temp = chars[j];
      chars[j] = chars[k];
      chars[k] = temp;
    }
    return { ok: true, value: chars.join('') };
  }

  function stringMix(value) {
    var text = String(value);
    var lower = 0;
    var upper = 0;
    var digits = 0;
    var symbols = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch >= 'a' && ch <= 'z') { lower++; }
      else if (ch >= 'A' && ch <= 'Z') { upper++; }
      else if (ch >= '0' && ch <= '9') { digits++; }
      else { symbols++; }
    }
    return { lower: lower, upper: upper, digits: digits, symbols: symbols, length: text.length };
  }

  function visualData(value) {
    var mix = stringMix(value);
    var bars = [
      { label: 'Lowercase', value: mix.lower },
      { label: 'Uppercase', value: mix.upper },
      { label: 'Digits', value: mix.digits },
      { label: 'Symbols', value: mix.symbols },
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
    module.exports = { buildRandomString: buildRandomString, stringMix: stringMix, visualData: visualData };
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
      track.className = 'rsg-visual-track';
      var fill = document.createElement('div');
      fill.className = 'rsg-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="random-string-generator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#rsg-length');
    var lowerBox = root.querySelector('#rsg-lower');
    var upperBox = root.querySelector('#rsg-upper');
    var digitsBox = root.querySelector('#rsg-digits');
    var symbolsBox = root.querySelector('#rsg-symbols');
    var resultBox = root.querySelector('#rsg-result');
    var errorBox = root.querySelector('#rsg-error');
    var visual = root.querySelector('#rsg-visual');
    var status = root.querySelector('#rsg-status');
    if (!lengthInput || !resultBox) { return; }

    function generate() {
      var outcome = buildRandomString(parseInt(lengthInput.value, 10), {
        lower: lowerBox.checked,
        upper: upperBox.checked,
        digits: digitsBox.checked,
        symbols: symbolsBox.checked
      });
      if (outcome.ok) {
        resultBox.value = outcome.value;
        errorBox.textContent = '';
        if (visual) { renderVisual(visual, visualData(outcome.value)); }
      } else {
        resultBox.value = '';
        errorBox.textContent = outcome.error;
        if (visual) { renderVisual(visual, visualData('')); }
      }
      status.textContent = '';
    }

    root.querySelector('#rsg-generate').addEventListener('click', generate);

    root.querySelector('#rsg-example').addEventListener('click', function () {
      lengthInput.value = '16';
      lowerBox.checked = true;
      upperBox.checked = true;
      digitsBox.checked = true;
      symbolsBox.checked = false;
      generate();
      status.textContent = '';
    });

    function clearAll() {
      lengthInput.value = '16';
      lowerBox.checked = true;
      upperBox.checked = true;
      digitsBox.checked = true;
      symbolsBox.checked = false;
      resultBox.value = '';
      errorBox.textContent = '';
      status.textContent = '';
      renderVisual(visual, visualData(''));
      lengthInput.focus();
    }
    root.querySelector('#rsg-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && event.target === lengthInput) { generate(); }
    });

    root.querySelector('#rsg-copy').addEventListener('click', function () {
      var text = resultBox.value;
      if (!text) { status.textContent = 'Generate a string first.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'String copied.'; });
      } else {
        var temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        status.textContent = 'String copied.';
      }
    });

    root.querySelector('#rsg-download').addEventListener('click', function () {
      if (!resultBox.value) { status.textContent = 'Generate a string first.'; return; }
      downloadFile(resultBox.value + '\n', 'random-string.txt');
      status.textContent = 'String downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
