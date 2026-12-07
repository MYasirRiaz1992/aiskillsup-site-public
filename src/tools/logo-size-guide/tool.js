(function () {
  'use strict';

  var LOGO_SIZES = [
    { name: 'Website header logo', width: 250, height: 100, use: 'Logo at the top of a website' },
    { name: 'Website footer logo', width: 200, height: 80, use: 'Small logo at the bottom of a website' },
    { name: 'Favicon logo', width: 32, height: 32, use: 'Logo in a browser tab' },
    { name: 'Favicon logo small', width: 16, height: 16, use: 'Small logo in a browser tab' },
    { name: 'App icon logo', width: 512, height: 512, use: 'Logo as an app icon' },
    { name: 'Social profile logo', width: 400, height: 400, use: 'Logo as a social profile picture' },
    { name: 'Social cover logo', width: 820, height: 312, use: 'Logo on a social cover banner' },
    { name: 'Email signature logo', width: 200, height: 60, use: 'Logo in an email signature' },
    { name: 'Print business card logo', width: 1050, height: 600, use: 'Logo on a printed business card' },
    { name: 'Print letterhead logo', width: 1200, height: 300, use: 'Logo at the top of a printed letter' },
    { name: 'YouTube channel logo', width: 800, height: 800, use: 'Logo as a channel picture' },
    { name: 'Presentation slide logo', width: 400, height: 150, use: 'Logo on a slide' }
  ];

  function getLogoSizes() {
    return LOGO_SIZES.slice();
  }

  function logoSizeText(entry) {
    if (!entry) { return ''; }
    return entry.name + ': ' + entry.width + ' by ' + entry.height + ' pixels, ' + entry.use + '.';
  }

  function filterLogoSizes(query) {
    if (typeof query !== 'string') { return getLogoSizes(); }
    var q = query.replace(/^\s+|\s+$/g, '').toLowerCase();
    if (!q) { return getLogoSizes(); }
    var out = [];
    for (var i = 0; i < LOGO_SIZES.length; i++) {
      var entry = LOGO_SIZES[i];
      var hay = (entry.name + ' ' + entry.use + ' ' + entry.width + ' ' + entry.height).toLowerCase();
      if (hay.indexOf(q) !== -1) { out.push(entry); }
    }
    return out;
  }

  function filterSummary(query, rows) {
    var count = rows ? rows.length : 0;
    if (!query || !query.replace(/^\s+|\s+$/g, '')) {
      return 'Showing all ' + count + ' logo sizes. The sizes are common ones, and the tool does not check any platform\'s current rules.';
    }
    return 'Found ' + count + ' logo size' + (count === 1 ? '' : 's') + ' for "' + query.replace(/^\s+|\s+$/g, '') + '". The sizes are common ones, and the tool does not check any platform\'s current rules.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getLogoSizes: getLogoSizes, filterLogoSizes: filterLogoSizes, logoSizeText: logoSizeText, filterSummary: filterSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="logo-size-guide"]');
    if (!root) { return; }
    var searchField = root.querySelector('#logo-size-guide-search');
    var result = root.querySelector('#logo-size-guide-result');
    var status = root.querySelector('#logo-size-guide-status');
    var visual = root.querySelector('#logo-size-guide-visual');
    if (!searchField || !result || !visual) { return; }

    var lastSummary = '';
    var lastRows = getLogoSizes();

    function renderTable(rows) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var note = document.createElement('p');
      note.textContent = 'The sizes below are common ones. This tool does not check any platform\'s current rules.';
      visual.appendChild(note);
      if (!rows || rows.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'No logo size matches that search. Try another word, for example header or print.';
        visual.appendChild(emptyLine);
        return;
      }
      var table = document.createElement('table');
      var headRow = document.createElement('tr');
      var headers = ['Logo use', 'Size', 'Note'];
      for (var h = 0; h < headers.length; h++) {
        var th = document.createElement('th');
        th.textContent = headers[h];
        headRow.appendChild(th);
      }
      table.appendChild(headRow);
      for (var i = 0; i < rows.length; i++) {
        var row = document.createElement('tr');
        var cells = [rows[i].name, rows[i].width + ' by ' + rows[i].height + ' pixels', rows[i].use];
        for (var c = 0; c < cells.length; c++) {
          var td = document.createElement('td');
          td.textContent = cells[c];
          row.appendChild(td);
        }
        table.appendChild(row);
      }
      visual.appendChild(table);
    }

    function compute() {
      lastRows = filterLogoSizes(searchField.value);
      lastSummary = filterSummary(searchField.value, lastRows);
      result.textContent = lastSummary;
      renderTable(lastRows);
    }

    function loadExample() {
      searchField.value = 'favicon';
      compute();
      if (status) { status.textContent = 'Example loaded. Showing favicon logo sizes.'; }
    }

    function clearAll() {
      searchField.value = '';
      lastSummary = '';
      lastRows = getLogoSizes();
      result.textContent = 'Type in the search box to filter the logo sizes below.';
      if (status) { status.textContent = ''; }
      renderTable(lastRows);
    }

    searchField.addEventListener('input', compute);

    root.querySelector('#logo-size-guide-example').addEventListener('click', loadExample);

    root.querySelector('#logo-size-guide-copy').addEventListener('click', function () {
      var lines = [];
      for (var i = 0; i < lastRows.length; i++) { lines.push(logoSizeText(lastRows[i])); }
      var line = (lastSummary || result.textContent) + '\n' + lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#logo-size-guide-download').addEventListener('click', function () {
      var lines = [];
      for (var i = 0; i < lastRows.length; i++) { lines.push(logoSizeText(lastRows[i])); }
      var line = (lastSummary || result.textContent) + '\n' + lines.join('\n') + '\n';
      var blob = new Blob([line], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'logo-size-guide-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#logo-size-guide-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    compute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
