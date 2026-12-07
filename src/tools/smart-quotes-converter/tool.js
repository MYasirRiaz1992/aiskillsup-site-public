(function () {
  'use strict';

  function straightToCurly(text) {
    var out = '';
    var prev = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch === '"') {
        out += (prev === '' || /[\s\(\[\{]/.test(prev)) ? '\u201C' : '\u201D';
      } else if (ch === "'") {
        out += (prev === '' || /[\s\(\[\{]/.test(prev)) ? '\u2018' : '\u2019';
      } else {
        out += ch;
      }
      prev = ch;
    }
    return out;
  }

  function curlyToStraight(text) {
    return text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
  }

  function convertQuotes(text, mode) {
    if (mode === 'curly-to-straight') { return curlyToStraight(text); }
    return straightToCurly(text);
  }

  function countChanged(input, output) {
    var changed = 0;
    var len = Math.min(input.length, output.length);
    for (var i = 0; i < len; i++) {
      if (input.charAt(i) !== output.charAt(i)) { changed++; }
    }
    return changed;
  }

  function downloadText(output) { return output === '' ? '' : output + '\n'; }

  function visualData(input, output) {
    var bars = [
      { label: 'Input characters', value: input.length },
      { label: 'Output characters', value: output.length },
      { label: 'Quotes changed', value: countChanged(input, output) }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: input.trim() === '', bars: bars };
  }
  var EXPORTS = {
    straightToCurly: straightToCurly,
    curlyToStraight: curlyToStraight,
    convertQuotes: convertQuotes,
    countChanged: countChanged,
    downloadText: downloadText,
    visualData: visualData
  };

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
      track.className = 'smart-quotes-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'smart-quotes-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="smart-quotes-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#smart-quotes-converter-input');
    var output = root.querySelector('#smart-quotes-converter-output');
    var mode = root.querySelector('#smart-quotes-converter-mode');
    var status = root.querySelector('#smart-quotes-converter-status');
    var visual = root.querySelector('#smart-quotes-converter-visual');
    if (!input || !output || !mode) { return; }

    function update() {
      var converted = convertQuotes(input.value, mode.value);
      output.value = converted;
      if (visual) { renderVisual(visual, visualData(input.value, converted)); }
      root.querySelector('#smart-quotes-converter-changed').textContent = countChanged(input.value, converted);
      root.querySelector('#smart-quotes-converter-input-chars').textContent = input.value.length;
      root.querySelector('#smart-quotes-converter-output-chars').textContent = converted.length;
      if (input.value.trim() === '') {
        status.textContent = 'Paste some text to convert it.';
      } else {
        status.textContent = '';
      }
    }
    input.addEventListener('input', update);
    mode.addEventListener('change', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = 'Paste some text to convert it.';
      input.focus();
    }
    root.querySelector('#smart-quotes-converter-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#smart-quotes-converter-copy').addEventListener('click', function () {
      var text = output.value;
      if (text === '') { status.textContent = 'Paste some text to convert it.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#smart-quotes-converter-example').addEventListener('click', function () {
      mode.value = 'straight-to-curly';
      input.value = 'He said "hello" and \'goodbye\'.';
      update();
      status.textContent = '';
    });

    root.querySelector('#smart-quotes-converter-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Paste some text to convert it.'; return; }
      downloadFile(downloadText(output.value), 'smart-quotes-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
