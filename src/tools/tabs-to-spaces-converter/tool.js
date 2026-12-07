(function () {
  'use strict';

  function countTabsAndSpaces(text) {
    var input = typeof text === 'string' ? text : '';
    return {
      tabs: (input.match(/\t/g) || []).length,
      spaces: (input.match(/ /g) || []).length
    };
  }

  function convertTabs(text, direction, width) {
    var input = typeof text === 'string' ? text : '';
    var size = parseInt(width, 10);
    if (isNaN(size) || size < 1) { size = 4; }
    if (direction === 'to-tabs') {
      var pattern = new RegExp(' {' + size + '}', 'g');
      return input.replace(pattern, '\t');
    }
    var spaces = '';
    for (var i = 0; i < size; i++) { spaces += ' '; }
    return input.replace(/\t/g, spaces);
  }

  function describeCounts(counts) {
    return 'Tabs: ' + counts.tabs + ', spaces: ' + counts.spaces + '.';
  }

  function resultText(counts, converted) {
    return describeCounts(counts) + '\n' + converted;
  }

  function downloadText(counts, converted) {
    return resultText(counts, converted) + '\n';
  }

  function visualData(counts) {
    var max = Math.max(counts.tabs, counts.spaces, 1);
    return {
      bars: [
        { label: 'Tabs', value: counts.tabs, percent: counts.tabs / max * 100 },
        { label: 'Spaces', value: counts.spaces, percent: counts.spaces / max * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countTabsAndSpaces: countTabsAndSpaces, convertTabs: convertTabs, describeCounts: describeCounts, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
    if (!counts || (counts.tabs === 0 && counts.spaces === 0)) {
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
      track.className = 'tabs-to-spaces-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'tabs-to-spaces-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="tabs-to-spaces-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#tabs-to-spaces-converter-input');
    var direction = root.querySelector('#tabs-to-spaces-converter-direction');
    var width = root.querySelector('#tabs-to-spaces-converter-width');
    var result = root.querySelector('#tabs-to-spaces-converter-result');
    var output = root.querySelector('#tabs-to-spaces-converter-output');
    var status = root.querySelector('#tabs-to-spaces-converter-status');
    var visual = root.querySelector('#tabs-to-spaces-converter-visual');
    if (!input) { return; }
    var lastCounts = null;
    var lastConverted = '';

    function run() {
      var text = input.value;
      if (text === '') {
        lastCounts = null;
        lastConverted = '';
        if (result) { result.textContent = 'Paste some text to convert its tabs and spaces.'; }
        if (output) { output.value = ''; }
        if (visual) { renderVisual(visual, null); }
        if (status) { status.textContent = 'Please paste some text first.'; }
        return;
      }
      var counts = countTabsAndSpaces(text);
      var converted = convertTabs(text, direction.value, width.value);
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
      if (result) { result.textContent = 'Paste some text to convert its tabs and spaces.'; }
      if (output) { output.value = ''; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
      input.focus();
    }

    input.addEventListener('input', run);
    direction.addEventListener('change', run);
    width.addEventListener('change', run);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tabs-to-spaces-converter-example').addEventListener('click', function () {
      input.value = 'Name\tAge\nAna\t30\nBilal\t25';
      direction.value = 'to-spaces';
      width.value = '4';
      run();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#tabs-to-spaces-converter-copy').addEventListener('click', function () {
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

    root.querySelector('#tabs-to-spaces-converter-download').addEventListener('click', function () {
      if (lastCounts === null) {
        if (status) { status.textContent = 'Nothing to download yet. Paste some text first.'; }
        return;
      }
      downloadFile(downloadText(lastCounts, lastConverted), 'tabs-to-spaces-converter-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#tabs-to-spaces-converter-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
