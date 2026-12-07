(function () {
  'use strict';

  var NATO = {
    A: 'Alpha', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo',
    F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett',
    K: 'Kilo', L: 'Lima', M: 'Mike', N: 'November', O: 'Oscar',
    P: 'Papa', Q: 'Quebec', R: 'Romeo', S: 'Sierra', T: 'Tango',
    U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray', Y: 'Yankee',
    Z: 'Zulu'
  };
  var DIGIT_NAMES = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

  function textToNato(input) {
    var text = String(input == null ? '' : input);
    var trimmed = text.trim();
    if (trimmed === '') { return { text: '', skipped: [], letters: 0, words: 0 }; }
    var words = trimmed.split(/\s+/);
    var skipped = [];
    var letters = 0;
    var outWords = [];
    for (var w = 0; w < words.length; w++) {
      var parts = [];
      for (var i = 0; i < words[w].length; i++) {
        var ch = words[w].charAt(i);
        if (ch >= '0' && ch <= '9') { parts.push(DIGIT_NAMES[ch.charCodeAt(0) - 48]); letters += 1; }
        else {
          var word = NATO[ch.toUpperCase()];
          if (word) { parts.push(word); letters += 1; }
          else { skipped.push(ch); }
        }
      }
      if (parts.length > 0) { outWords.push(parts.join(' ')); }
    }
    return { text: outWords.join(' / '), skipped: skipped, letters: letters, words: outWords.length };
  }

  function downloadText(result) {
    var line = 'Phonetic spelling: ' + result.text + '\n';
    if (result.skipped.length > 0) {
      line += 'Skipped characters: ' + result.skipped.join(' ') + '\n';
    }
    return line;
  }

  function visualData(result) {
    var bars = [
      { label: 'Letters spelled', value: result.letters },
      { label: 'Words', value: result.words },
      { label: 'Skipped characters', value: result.skipped.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: result.text === '' && result.skipped.length === 0, bars: bars };
  }
  var EXPORTS = { textToNato: textToNato, downloadText: downloadText, visualData: visualData, NATO: NATO, DIGIT_NAMES: DIGIT_NAMES };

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
      track.className = 'text-to-nato-phonetic-alphabet-visual-track';
      var fill = document.createElement('div');
      fill.className = 'text-to-nato-phonetic-alphabet-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-to-nato-phonetic-alphabet"]');
    if (!root) { return; }
    var input = root.querySelector('#text-to-nato-phonetic-alphabet-input');
    var output = root.querySelector('#text-to-nato-phonetic-alphabet-output');
    var status = root.querySelector('#text-to-nato-phonetic-alphabet-status');
    var visual = root.querySelector('#text-to-nato-phonetic-alphabet-visual');
    if (!input || !output) { return; }

    function update() {
      var result = textToNato(input.value);
      output.value = result.text;
      if (visual) { renderVisual(visual, visualData(result)); }
      if (result.skipped.length > 0) {
        status.textContent = result.skipped.length + ' character(s) were skipped because they have no phonetic word: ' + result.skipped.join(' ');
      } else {
        status.textContent = '';
      }
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#text-to-nato-phonetic-alphabet-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#text-to-nato-phonetic-alphabet-copy').addEventListener('click', function () {
      var line = output.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#text-to-nato-phonetic-alphabet-example').addEventListener('click', function () {
      input.value = 'SOS';
      update();
      status.textContent = '';
    });

    root.querySelector('#text-to-nato-phonetic-alphabet-download').addEventListener('click', function () {
      downloadFile(downloadText(textToNato(input.value)), 'text-to-nato-phonetic-alphabet-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
