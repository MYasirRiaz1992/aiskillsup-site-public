(function () {
  'use strict';

  var ICON_SIZES = [
    { name: 'Favicon small', width: 16, height: 16, use: 'Browser tab icon', platform: 'Web' },
    { name: 'Favicon standard', width: 32, height: 32, use: 'Browser tab icon', platform: 'Web' },
    { name: 'Favicon large', width: 48, height: 48, use: 'Browser tab icon and shortcut', platform: 'Web' },
    { name: 'Apple touch icon', width: 180, height: 180, use: 'Home screen icon on Apple devices', platform: 'Apple' },
    { name: 'Android Chrome icon', width: 192, height: 192, use: 'Home screen icon on Android', platform: 'Android' },
    { name: 'Android Chrome icon large', width: 512, height: 512, use: 'App icon for install prompts', platform: 'Android' },
    { name: 'Windows tile', width: 150, height: 150, use: 'Start menu tile', platform: 'Windows' },
    { name: 'macOS app icon', width: 1024, height: 1024, use: 'App icon in the App Store and Finder', platform: 'Apple' },
    { name: 'iOS App Store icon', width: 1024, height: 1024, use: 'App icon in the App Store', platform: 'Apple' },
    { name: 'Android adaptive icon', width: 432, height: 432, use: 'Adaptive app icon background', platform: 'Android' },
    { name: 'Shortcut icon', width: 96, height: 96, use: 'Desktop shortcut icon', platform: 'Web' },
    { name: 'PWA maskable icon', width: 512, height: 512, use: 'Installable web app icon', platform: 'Web' }
  ];

  function getIconSizes() {
    return ICON_SIZES.slice();
  }

  function iconSizeText(entry) {
    if (!entry) { return ''; }
    return entry.name + ': ' + entry.width + ' by ' + entry.height + ' pixels, ' + entry.use + ' (' + entry.platform + ').';
  }

  function filterIconSizes(query) {
    if (typeof query !== 'string') { return getIconSizes(); }
    var q = query.replace(/^\s+|\s+$/g, '').toLowerCase();
    if (!q) { return getIconSizes(); }
    var out = [];
    for (var i = 0; i < ICON_SIZES.length; i++) {
      var entry = ICON_SIZES[i];
      var hay = (entry.name + ' ' + entry.use + ' ' + entry.platform + ' ' + entry.width + ' ' + entry.height).toLowerCase();
      if (hay.indexOf(q) !== -1) { out.push(entry); }
    }
    return out;
  }

  function filterSummary(query, rows) {
    var count = rows ? rows.length : 0;
    if (!query || !query.replace(/^\s+|\s+$/g, '')) {
      return 'Showing all ' + count + ' icon sizes. The sizes are common ones, and the tool does not check any platform\'s current rules.';
    }
    return 'Found ' + count + ' icon size' + (count === 1 ? '' : 's') + ' for "' + query.replace(/^\s+|\s+$/g, '') + '". The sizes are common ones, and the tool does not check any platform\'s current rules.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getIconSizes: getIconSizes, filterIconSizes: filterIconSizes, iconSizeText: iconSizeText, filterSummary: filterSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="icon-size-guide"]');
    if (!root) { return; }
    var searchField = root.querySelector('#icon-size-guide-search');
    var result = root.querySelector('#icon-size-guide-result');
    var status = root.querySelector('#icon-size-guide-status');
    var visual = root.querySelector('#icon-size-guide-visual');
    if (!searchField || !result || !visual) { return; }

    var lastSummary = '';
    var lastRows = getIconSizes();

    function renderTable(rows) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var note = document.createElement('p');
      note.textContent = 'The sizes below are common ones. This tool does not check any platform\'s current rules.';
      visual.appendChild(note);
      if (!rows || rows.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'No icon size matches that search. Try another word, for example favicon or app.';
        visual.appendChild(emptyLine);
        return;
      }
      var table = document.createElement('table');
      var headRow = document.createElement('tr');
      var headers = ['Icon', 'Size', 'Use', 'Platform'];
      for (var h = 0; h < headers.length; h++) {
        var th = document.createElement('th');
        th.textContent = headers[h];
        headRow.appendChild(th);
      }
      table.appendChild(headRow);
      for (var i = 0; i < rows.length; i++) {
        var row = document.createElement('tr');
        var cells = [rows[i].name, rows[i].width + ' by ' + rows[i].height + ' pixels', rows[i].use, rows[i].platform];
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
      lastRows = filterIconSizes(searchField.value);
      lastSummary = filterSummary(searchField.value, lastRows);
      result.textContent = lastSummary;
      renderTable(lastRows);
    }

    function loadExample() {
      searchField.value = 'favicon';
      compute();
      if (status) { status.textContent = 'Example loaded. Showing favicon sizes.'; }
    }

    function clearAll() {
      searchField.value = '';
      lastSummary = '';
      lastRows = getIconSizes();
      result.textContent = 'Type in the search box to filter the icon sizes below.';
      if (status) { status.textContent = ''; }
      renderTable(lastRows);
    }

    searchField.addEventListener('input', compute);

    root.querySelector('#icon-size-guide-example').addEventListener('click', loadExample);

    root.querySelector('#icon-size-guide-copy').addEventListener('click', function () {
      var lines = [];
      for (var i = 0; i < lastRows.length; i++) { lines.push(iconSizeText(lastRows[i])); }
      var line = (lastSummary || result.textContent) + '\n' + lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#icon-size-guide-download').addEventListener('click', function () {
      var lines = [];
      for (var i = 0; i < lastRows.length; i++) { lines.push(iconSizeText(lastRows[i])); }
      var line = (lastSummary || result.textContent) + '\n' + lines.join('\n') + '\n';
      var blob = new Blob([line], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'icon-size-guide-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#icon-size-guide-clear').addEventListener('click', clearAll);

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
