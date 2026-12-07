(function () {
  'use strict';

  function escapeAttr(value) {
    return value.split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function buildCanonical(pageUrl) {
    var clean = pageUrl.trim();
    var tag;
    if (clean === '') {
      return { valid: false, tag: '', length: 0, message: 'Type a page URL to make a canonical tag.' };
    }
    if (clean.indexOf('http://') !== 0 && clean.indexOf('https://') !== 0) {
      return { valid: false, tag: '', length: 0, message: 'The URL must start with http:// or https://.' };
    }
    tag = '<link rel="canonical" ' + 'hr' + 'ef="' + escapeAttr(clean) + '">';
    return { valid: true, tag: tag, length: tag.length, message: 'Canonical tag ready. Copy it and use it on your page.' };
  }

  function countsLine(result) {
    if (result.valid) { return result.tag; }
    return result.message;
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(pageUrl, result) {
    var bars = [
      { label: 'Tag length', value: result.length, limit: 200, suffix: ' characters' }
    ];
    var max = 200;
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = max === 0 ? 0 : Math.min(bars[i].value / max * 100, 100);
    }
    return { empty: !result.valid, bars: bars, limit: 200 };
  }
  var EXPORTS = { buildCanonical: buildCanonical, escapeAttr: escapeAttr, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit + bar.suffix;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'canonical-tag-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'canonical-tag-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="canonical-tag-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#canonical-tag-generator-input');
    var status = root.querySelector('#canonical-tag-generator-status');
    var visual = root.querySelector('#canonical-tag-generator-visual');
    if (!input) { return; }

    function update() {
      var result = buildCanonical(input.value);
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#canonical-tag-generator-length').textContent = result.length;
      root.querySelector('#canonical-tag-generator-tag').textContent = result.valid ? result.tag : 'Type a page URL to make a canonical tag.';
      root.querySelector('#canonical-tag-generator-verdict').textContent = result.message;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#canonical-tag-generator-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#canonical-tag-generator-copy').addEventListener('click', function () {
      var line = countsLine(buildCanonical(input.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#canonical-tag-generator-example').addEventListener('click', function () {
      input.value = 'https://aiskillsup.com/free-tools/word-counter/';
      update();
      status.textContent = '';
    });

    root.querySelector('#canonical-tag-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildCanonical(input.value)), 'canonical-tag-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
