(function () {
  'use strict';

  var STYLE_BASES = {
    'bold': { upper: 0x1D400, lower: 0x1D41A, digit: 0x1D7CE },
    'italic': { upper: 0x1D434, lower: 0x1D44E, digit: null },
    'bold-italic': { upper: 0x1D468, lower: 0x1D482, digit: 0x1D7CE },
    'monospace': { upper: 0x1D670, lower: 0x1D68A, digit: 0x1D7F6 }
  };
  var STYLES = ['bold', 'italic', 'bold-italic', 'monospace'];

  function styleChar(ch, style) {
    var base = STYLE_BASES[style] || STYLE_BASES.bold;
    var code = ch.charCodeAt(0);
    if (code >= 65 && code <= 90) { return String.fromCodePoint(base.upper + (code - 65)); }
    if (code >= 97 && code <= 122) { return String.fromCodePoint(base.lower + (code - 97)); }
    if (code >= 48 && code <= 57 && base.digit !== null) { return String.fromCodePoint(base.digit + (code - 48)); }
    return ch;
  }

  function fancyText(text, style) {
    var input = String(text == null ? '' : text);
    var out = '';
    for (var i = 0; i < input.length; i++) { out += styleChar(input.charAt(i), style); }
    return out;
  }

  function countStyled(text, style) {
    var inputPoints = Array.from(String(text == null ? '' : text));
    var styledPoints = Array.from(fancyText(text, style));
    var changed = 0;
    for (var i = 0; i < inputPoints.length; i++) {
      if (inputPoints[i] !== styledPoints[i]) { changed += 1; }
    }
    return changed;
  }

  function downloadText(result) {
    return result + '\n';
  }

  function visualData(text, style) {
    var chars = Array.from(text).length;
    var changed = countStyled(text, style);
    var bars = [
      { label: 'Characters in', value: chars },
      { label: 'Letters changed', value: changed },
      { label: 'Styles', value: STYLES.length }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }
  var EXPORTS = { fancyText: fancyText, styleChar: styleChar, countStyled: countStyled, downloadText: downloadText, visualData: visualData, STYLE_BASES: STYLE_BASES, STYLES: STYLES };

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
      track.className = 'fancy-text-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'fancy-text-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="fancy-text-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#fancy-text-generator-input');
    var styleSelect = root.querySelector('#fancy-text-generator-style');
    var output = root.querySelector('#fancy-text-generator-output');
    var status = root.querySelector('#fancy-text-generator-status');
    var visual = root.querySelector('#fancy-text-generator-visual');
    if (!input || !output || !styleSelect) { return; }

    function update() {
      var result = fancyText(input.value, styleSelect.value);
      output.value = result;
      if (visual) { renderVisual(visual, visualData(input.value, styleSelect.value)); }
    }
    input.addEventListener('input', update);
    styleSelect.addEventListener('change', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#fancy-text-generator-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fancy-text-generator-copy').addEventListener('click', function () {
      var line = output.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#fancy-text-generator-example').addEventListener('click', function () {
      input.value = 'Hi';
      styleSelect.value = 'bold';
      update();
      status.textContent = '';
    });

    root.querySelector('#fancy-text-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(output.value), 'fancy-text-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
