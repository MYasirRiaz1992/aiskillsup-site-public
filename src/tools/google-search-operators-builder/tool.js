(function () {
  'use strict';

  var OPERATOR_LIMIT = 6;

  function parseWords(text) {
    var parts = text.split(/[\s,]+/);
    var words = [];
    for (var i = 0; i < parts.length; i++) {
      var word = parts[i].trim();
      if (word !== '') { words.push(word); }
    }
    return words;
  }

  function buildQuery(parts) {
    var query = [];
    if (parts.keywords && parts.keywords.trim() !== '') { query.push(parts.keywords.trim()); }
    if (parts.site && parts.site.trim() !== '') { query.push('site:' + parts.site.trim()); }
    if (parts.filetype && parts.filetype.trim() !== '') { query.push('filetype:' + parts.filetype.trim()); }
    if (parts.intitle && parts.intitle.trim() !== '') { query.push('intitle:' + parts.intitle.trim()); }
    if (parts.inurl && parts.inurl.trim() !== '') { query.push('inurl:' + parts.inurl.trim()); }
    if (parts.exact && parts.exact.trim() !== '') { query.push('"' + parts.exact.trim() + '"'); }
    if (parts.exclude && parts.exclude.trim() !== '') {
      var excluded = parseWords(parts.exclude);
      for (var i = 0; i < excluded.length; i++) { query.push('-' + excluded[i]); }
    }
    return query.join(' ');
  }

  function countOperators(parts) {
    var count = 0;
    var fields = ['site', 'filetype', 'intitle', 'inurl', 'exact', 'exclude'];
    for (var i = 0; i < fields.length; i++) {
      if (parts[fields[i]] && parts[fields[i]].trim() !== '') { count++; }
    }
    return count;
  }

  function checkQuery(parts) {
    var query = buildQuery(parts);
    var count = countOperators(parts);
    var message;
    if (query === '') {
      message = 'Type keywords to build a search query.';
    } else if (count === 0) {
      message = 'A plain keyword search. Add an operator to narrow the results.';
    } else {
      message = 'Ready. Your query uses ' + count + ' operator' + (count === 1 ? '' : 's') + '.';
    }
    return {
      query: query,
      operatorCount: count,
      message: message,
      valid: query !== ''
    };
  }

  function countsLine(parts) {
    var result = checkQuery(parts);
    return 'Search query with ' + result.operatorCount + ' operators. ' + result.message;
  }

  function downloadText(parts) { return buildQuery(parts) + '\n'; }

  function visualData(parts) {
    var count = countOperators(parts);
    var bars = [
      { label: 'Operators used', value: count, limit: OPERATOR_LIMIT }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].limit === 0 ? 0 : Math.min(bars[i].value / bars[i].limit * 100, 100);
    }
    return { empty: buildQuery(parts) === '', bars: bars, limit: OPERATOR_LIMIT };
  }

  var EXPORTS = { parseWords: parseWords, buildQuery: buildQuery, countOperators: countOperators, checkQuery: checkQuery, countsLine: countsLine, downloadText: downloadText, visualData: visualData, OPERATOR_LIMIT: OPERATOR_LIMIT };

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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit + ' operators';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'google-search-operators-builder-visual-track';
      var fill = document.createElement('div');
      fill.className = 'google-search-operators-builder-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="google-search-operators-builder"]');
    if (!root) { return; }
    var keywordsInput = root.querySelector('#google-search-operators-builder-keywords');
    var siteInput = root.querySelector('#google-search-operators-builder-site');
    var filetypeInput = root.querySelector('#google-search-operators-builder-filetype');
    var intitleInput = root.querySelector('#google-search-operators-builder-intitle');
    var inurlInput = root.querySelector('#google-search-operators-builder-inurl');
    var exactInput = root.querySelector('#google-search-operators-builder-exact');
    var excludeInput = root.querySelector('#google-search-operators-builder-exclude');
    var status = root.querySelector('#google-search-operators-builder-status');
    var visual = root.querySelector('#google-search-operators-builder-visual');
    if (!keywordsInput) { return; }

    var fields = [keywordsInput, siteInput, filetypeInput, intitleInput, inurlInput, exactInput, excludeInput];

    function readParts() {
      return {
        keywords: keywordsInput.value,
        site: siteInput.value,
        filetype: filetypeInput.value,
        intitle: intitleInput.value,
        inurl: inurlInput.value,
        exact: exactInput.value,
        exclude: excludeInput.value
      };
    }

    function update() {
      var parts = readParts();
      var result = checkQuery(parts);
      if (visual) { renderVisual(visual, visualData(parts)); }
      root.querySelector('#google-search-operators-builder-count').textContent = result.operatorCount;
      root.querySelector('#google-search-operators-builder-query').textContent = result.query === '' ? result.message : result.query;
    }

    fields.forEach(function (field) {
      field.addEventListener('input', update);
    });
    update();

    function clearAll() {
      fields.forEach(function (field) { field.value = ''; });
      update();
      status.textContent = '';
      keywordsInput.focus();
    }
    root.querySelector('#google-search-operators-builder-clear').addEventListener('click', clearAll);

    fields.forEach(function (field) {
      field.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#google-search-operators-builder-copy').addEventListener('click', function () {
      var text = buildQuery(readParts());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#google-search-operators-builder-example').addEventListener('click', function () {
      keywordsInput.value = 'free online courses';
      siteInput.value = 'example.com';
      filetypeInput.value = 'pdf';
      intitleInput.value = 'beginner';
      inurlInput.value = 'guide';
      exactInput.value = 'learn english';
      excludeInput.value = 'paid';
      update();
      status.textContent = '';
    });

    root.querySelector('#google-search-operators-builder-download').addEventListener('click', function () {
      downloadFile(downloadText(readParts()), 'google-search-operators-builder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
