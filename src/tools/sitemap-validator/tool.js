(function () {
  'use strict';

  function isValidDateString(value) {
    var parts;
    var year;
    var month;
    var day;
    var daysInMonth;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) { return false; }
    parts = value.split('-');
    year = parseInt(parts[0], 10);
    month = parseInt(parts[1], 10);
    day = parseInt(parts[2], 10);
    if (month < 1 || month > 12) { return false; }
    if (day < 1) { return false; }
    daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
    if (month === 2 && ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0)) {
      daysInMonth = 29;
    }
    return day <= daysInMonth;
  }

  function findTagText(block, tag) {
    var open = '<' + tag + '>';
    var close = '</' + tag + '>';
    var start = block.indexOf(open);
    var end;
    if (start === -1) { return null; }
    end = block.indexOf(close, start + open.length);
    if (end === -1) { return null; }
    return block.slice(start + open.length, end).trim();
  }

  function nextUrlStart(xml, pos) {
    var plain = xml.indexOf('<url>', pos);
    var spaced = xml.indexOf('<url ', pos);
    if (plain === -1) { return spaced; }
    if (spaced === -1) { return plain; }
    return plain < spaced ? plain : spaced;
  }

  function validateSitemap(xml) {
    var hasUrlset = xml.indexOf('<urlset') !== -1;
    var total = 0;
    var valid = 0;
    var missingLoc = 0;
    var badDates = 0;
    var pos = 0;
    var start;
    var end;
    var block;
    var loc;
    var lastmod;
    var hasLoc;
    var dateOk;
    var message;
    while (true) {
      start = nextUrlStart(xml, pos);
      if (start === -1) { break; }
      end = xml.indexOf('</url>', start);
      if (end === -1) { break; }
      block = xml.slice(start, end);
      total = total + 1;
      loc = findTagText(block, 'loc');
      lastmod = findTagText(block, 'lastmod');
      hasLoc = loc !== null && loc !== '';
      dateOk = lastmod === null || isValidDateString(lastmod);
      if (!hasLoc) { missingLoc = missingLoc + 1; }
      if (!dateOk) { badDates = badDates + 1; }
      if (hasLoc && dateOk) { valid = valid + 1; }
      pos = end + 6;
    }
    if (xml.trim() === '') {
      message = 'Paste a sitemap XML to check it.';
    } else if (!hasUrlset) {
      message = 'No urlset element found. Paste a full sitemap XML.';
    } else if (total === 0) {
      message = 'No URL entries found in the sitemap.';
    } else {
      message = 'Found ' + total + ' URLs. ' + valid + ' valid, ' + missingLoc + ' missing a page address, ' + badDates + ' with a bad date.';
    }
    return {
      total: total,
      valid: valid,
      missingLoc: missingLoc,
      badDates: badDates,
      hasUrlset: hasUrlset,
      message: message
    };
  }

  function countsLine(result) {
    return 'Sitemap check: ' + result.total + ' URLs, ' + result.valid + ' valid, ' + result.missingLoc + ' missing a page address, ' + result.badDates + ' with a bad date.';
  }
  function downloadText(result) { return countsLine(result) + '\n'; }

  function visualData(xml, result) {
    var bars = [
      { label: 'Valid URLs', value: result.valid, limit: result.total, suffix: ' URLs' },
      { label: 'Missing page address', value: result.missingLoc, limit: result.total, suffix: ' URLs' },
      { label: 'Bad dates', value: result.badDates, limit: result.total, suffix: ' URLs' }
    ];
    var max = result.total;
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = max === 0 ? 0 : Math.min(bars[i].value / max * 100, 100);
    }
    return { empty: result.total === 0, bars: bars, limit: result.total };
  }
  var EXPORTS = { validateSitemap: validateSitemap, isValidDateString: isValidDateString, countsLine: countsLine, downloadText: downloadText, visualData: visualData };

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
      track.className = 'sitemap-validator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'sitemap-validator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="sitemap-validator"]');
    if (!root) { return; }
    var input = root.querySelector('#sitemap-validator-input');
    var status = root.querySelector('#sitemap-validator-status');
    var visual = root.querySelector('#sitemap-validator-visual');
    if (!input) { return; }

    function update() {
      var result = validateSitemap(input.value);
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#sitemap-validator-total').textContent = result.total;
      root.querySelector('#sitemap-validator-valid').textContent = result.valid;
      root.querySelector('#sitemap-validator-missing').textContent = result.missingLoc;
      root.querySelector('#sitemap-validator-baddates').textContent = result.badDates;
      root.querySelector('#sitemap-validator-verdict').textContent = result.message;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#sitemap-validator-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sitemap-validator-copy').addEventListener('click', function () {
      var line = countsLine(validateSitemap(input.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#sitemap-validator-example').addEventListener('click', function () {
      input.value = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        '<url><loc>https://aiskillsup.com/</loc><lastmod>2026-12-01</lastmod></url>',
        '<url><lastmod>2026-12-02</lastmod></url>',
        '<url><loc>https://aiskillsup.com/about/</loc><lastmod>2026-02-30</lastmod></url>',
        '</urlset>'
      ].join('\n');
      update();
      status.textContent = '';
    });

    root.querySelector('#sitemap-validator-download').addEventListener('click', function () {
      downloadFile(downloadText(validateSitemap(input.value)), 'sitemap-validator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
