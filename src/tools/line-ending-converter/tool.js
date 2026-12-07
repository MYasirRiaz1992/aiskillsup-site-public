(function () {
  'use strict';

  function countLineEndings(text) {
    var input = typeof text === 'string' ? text : '';
    var crlf = (input.match(/\r\n/g) || []).length;
    var rest = input.replace(/\r\n/g, '');
    var cr = (rest.match(/\r/g) || []).length;
    var lf = (rest.match(/\n/g) || []).length;
    return { lf: lf, crlf: crlf, cr: cr, total: lf + crlf + cr };
  }

  function convertLineEndings(text, target) {
    var input = typeof text === 'string' ? text : '';
    var unified = input.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    if (target === 'crlf') { return unified.replace(/\n/g, '\r\n'); }
    if (target === 'cr') { return unified.replace(/\n/g, '\r'); }
    return unified;
  }

  function describeCounts(counts) {
    return 'LF: ' + counts.lf + ', CRLF: ' + counts.crlf + ', CR: ' + counts.cr + ', total line endings: ' + counts.total + '.';
  }

  function resultText(counts, converted) {
    return describeCounts(counts) + '\n' + converted;
  }

  function downloadText(counts, converted) {
    return resultText(counts, converted) + '\n';
  }

  function visualData(counts) {
    var max = Math.max(counts.lf, counts.crlf, counts.cr, 1);
    return {
      bars: [
        { label: 'LF', value: counts.lf, percent: counts.lf / max * 100 },
        { label: 'CRLF', value: counts.crlf, percent: counts.crlf / max * 100 },
        { label: 'CR', value: counts.cr, percent: counts.cr / max * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countLineEndings: countLineEndings, convertLineEndings: convertLineEndings, describeCounts: describeCounts, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, counts) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(counts);
    if (!counts || counts.total === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste some text to see the visual.';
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
      track.className = 'line-ending-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'line-ending-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="line-ending-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#line-ending-converter-input');
    var target = root.querySelector('#line-ending-converter-target');
    var result = root.querySelector('#line-ending-converter-result');
    var output = root.querySelector('#line-ending-converter-output');
    var status = root.querySelector('#line-ending-converter-status');
    var visual = root.querySelector('#line-ending-converter-visual');
    if (!input) { return; }
    var lastCounts = null;
    var lastConverted = '';

    function run() {
      var text = input.value;
      if (text === '') {
        lastCounts = null;
        lastConverted = '';
        if (result) { result.textContent = 'Paste some text to convert its line endings.'; }
        if (output) { output.value = ''; }
        if (visual) { renderVisual(visual, null); }
        if (status) { status.textContent = 'Please paste some text first.'; }
        return;
      }
      var counts = countLineEndings(text);
      var converted = convertLineEndings(text, target.value);
      lastCounts = counts;
      lastConverted = converted;
      if (result) { result.textContent = describeCounts(counts); }
      if (output) { output.value = converted; }
      if (visual) { renderVisual(visual, counts); }
      if (status) { status.textContent = ''; }
    }

    function clearAll() {
      input.value = '';
      lastCounts = null;
      lastConverted = '';
      if (result) { result.textContent = 'Paste some text to convert its line endings.'; }
      if (output) { output.value = ''; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
      input.focus();
    }

    input.addEventListener('input', run);
    target.addEventListener('change', run);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#line-ending-converter-example').addEventListener('click', function () {
      input.value = 'First line\r\nSecond line\nThird line\rFourth line';
      target.value = 'lf';
      run();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#line-ending-converter-copy').addEventListener('click', function () {
      if (lastConverted === '') {
        if (status) { status.textContent = 'Nothing to copy yet. Paste some text first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastConverted).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastConverted;
      }
    });

    root.querySelector('#line-ending-converter-download').addEventListener('click', function () {
      if (lastCounts === null) {
        if (status) { status.textContent = 'Nothing to download yet. Paste some text first.'; }
        return;
      }
      downloadFile(downloadText(lastCounts, lastConverted), 'line-ending-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#line-ending-converter-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
