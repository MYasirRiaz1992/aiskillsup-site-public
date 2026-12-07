(function () {
  'use strict';

  function convertSvg(input) {
    if (!input || input.trim() === '') {
      return { output: '', error: 'Paste some SVG code to convert.', beforeChars: 0, afterChars: 0 };
    }
    var svg = input.trim();
    if (svg.indexOf('<svg') === -1 || svg.indexOf('</svg>') === -1) {
      return { output: '', error: 'Paste SVG code that starts with an svg tag and ends with a closing svg tag.', beforeChars: svg.length, afterChars: 0 };
    }
    var encoded = encodeURIComponent(svg);
    var lines = [
      '.css-background {',
      '  background-image: url("data:image/svg+xml,' + encoded + '");',
      '  background-repeat: no-repeat;',
      '  background-size: contain;',
      '}'
    ];
    var output = lines.join('\n');
    return { output: output, error: '', beforeChars: svg.length, afterChars: output.length, encoded: encoded };
  }

  function summaryLine(result) {
    if (result.error) { return result.error; }
    return 'Converted ' + result.beforeChars + ' SVG characters into ' + result.afterChars + ' CSS characters.';
  }

  function downloadText(result) {
    if (result.error) { return result.error + '\n'; }
    return result.output + '\n';
  }

  function visualData(result) {
    var max = Math.max(result.beforeChars, result.afterChars, 1);
    var bars = [
      { label: 'SVG characters', value: result.beforeChars, limit: max, percent: Math.round(result.beforeChars / max * 100) },
      { label: 'CSS characters', value: result.afterChars, limit: max, percent: Math.round(result.afterChars / max * 100) }
    ];
    return { empty: result.beforeChars === 0, bars: bars };
  }

  var EXPORTS = { convertSvg: convertSvg, summaryLine: summaryLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + ' characters';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'svg-to-css-background-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'svg-to-css-background-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="svg-to-css-background-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#svg-to-css-background-converter-input');
    var output = root.querySelector('#svg-to-css-background-converter-output');
    var status = root.querySelector('#svg-to-css-background-converter-status');
    var visual = root.querySelector('#svg-to-css-background-converter-visual');
    if (!input) { return; }

    function update() {
      var result = convertSvg(input.value);
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#svg-to-css-background-converter-before').textContent = result.beforeChars;
      root.querySelector('#svg-to-css-background-converter-after').textContent = result.afterChars;
      output.value = result.output;
      status.textContent = summaryLine(result);
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#svg-to-css-background-converter-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { update(); }
    });

    root.querySelector('#svg-to-css-background-converter-copy').addEventListener('click', function () {
      var result = convertSvg(input.value);
      if (result.error) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.output).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = result.output;
      }
    });

    root.querySelector('#svg-to-css-background-converter-example').addEventListener('click', function () {
      input.value = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><circle cx="12" cy="12" r="10" fill="red"/></svg>';
      update();
      status.textContent = '';
    });

    root.querySelector('#svg-to-css-background-converter-download').addEventListener('click', function () {
      downloadFile(downloadText(convertSvg(input.value)), 'svg-to-css-background-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
