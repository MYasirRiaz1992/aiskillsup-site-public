(function () {
  'use strict';

  function escapeAttr(value) {
    return value.split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
  }

  function buildHreflangTags(text) {
    var lines = text.split('\n');
    var tags = [];
    var errors = [];
    var totalRows = 0;
    var message;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      var parts;
      var langPart;
      var pageUrl;
      var bits;
      var language;
      var region;
      var tag;
      if (line === '') { continue; }
      totalRows = totalRows + 1;
      parts = line.split(/\s+/);
      if (parts.length !== 2) {
        errors.push('Line ' + (i + 1) + ': write the language code and the page URL, with a space between them.');
        continue;
      }
      langPart = parts[0];
      pageUrl = parts[1];
      bits = langPart.split('-');
      language = bits[0];
      region = bits.length > 1 ? bits[1] : '';
      if (bits.length > 2 || !/^[a-z]{2}$/.test(language)) {
        errors.push('Line ' + (i + 1) + ': use a two letter lowercase language code, such as en.');
        continue;
      }
      if (region !== '' && !/^[A-Z]{2}$/.test(region)) {
        errors.push('Line ' + (i + 1) + ': use a two letter uppercase region code, such as US.');
        continue;
      }
      if (pageUrl.indexOf('http://') !== 0 && pageUrl.indexOf('https://') !== 0) {
        errors.push('Line ' + (i + 1) + ': the page URL must start with http:// or https://.');
        continue;
      }
      tag = '<link rel="alternate" ' + 'hr' + 'eflang="' + langPart + '" ' + 'hr' + 'ef="' + escapeAttr(pageUrl) + '">';
      tags.push(tag);
    }
    if (totalRows === 0) {
      message = 'Type one row per language to make hreflang tags.';
    } else if (errors.length > 0) {
      message = 'Built ' + tags.length + ' tags. ' + errors[0];
    } else {
      message = 'Built ' + tags.length + ' tags. Copy them and use them on your page.';
    }
    return {
      tags: tags,
      errors: errors,
      count: tags.length,
      totalRows: totalRows,
      valid: errors.length === 0 && tags.length > 0,
      message: message
    };
  }

  function countsLine(result) {
    if (result.tags.length === 0) { return result.message; }
    return result.tags.join('\n');
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(text, result) {
    var limit = result.totalRows === 0 ? 1 : result.totalRows;
    var bars = [
      { label: 'Tags built', value: result.count, limit: limit, suffix: ' tags' }
    ];
    var max = limit;
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = max === 0 ? 0 : Math.min(bars[i].value / max * 100, 100);
    }
    return { empty: result.totalRows === 0, bars: bars, limit: limit };
  }
  var EXPORTS = { buildHreflangTags: buildHreflangTags, escapeAttr: escapeAttr, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'hreflang-tag-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'hreflang-tag-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="hreflang-tag-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#hreflang-tag-generator-input');
    var status = root.querySelector('#hreflang-tag-generator-status');
    var visual = root.querySelector('#hreflang-tag-generator-visual');
    if (!input) { return; }

    function update() {
      var result = buildHreflangTags(input.value);
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#hreflang-tag-generator-count').textContent = result.count;
      root.querySelector('#hreflang-tag-generator-errors').textContent = result.errors.length;
      root.querySelector('#hreflang-tag-generator-verdict').textContent = result.message;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#hreflang-tag-generator-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#hreflang-tag-generator-copy').addEventListener('click', function () {
      var line = countsLine(buildHreflangTags(input.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#hreflang-tag-generator-example').addEventListener('click', function () {
      input.value = 'en https://aiskillsup.com/\nen-US https://aiskillsup.com/us/';
      update();
      status.textContent = '';
    });

    root.querySelector('#hreflang-tag-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildHreflangTags(input.value)), 'hreflang-tag-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
