(function () {
  'use strict';

  var SOCIAL_IMAGE_SIZES = [
    { platform: 'Instagram', name: 'Post', width: 1080, height: 1080, use: 'Square feed post' },
    { platform: 'Instagram', name: 'Story', width: 1080, height: 1920, use: 'Full screen story' },
    { platform: 'Instagram', name: 'Profile picture', width: 320, height: 320, use: 'Round profile picture' },
    { platform: 'Facebook', name: 'Post', width: 1200, height: 630, use: 'Shared post and link preview' },
    { platform: 'Facebook', name: 'Cover photo', width: 820, height: 312, use: 'Page cover at the top' },
    { platform: 'Facebook', name: 'Profile picture', width: 170, height: 170, use: 'Page profile picture' },
    { platform: 'X', name: 'Post image', width: 1600, height: 900, use: 'Image in a post' },
    { platform: 'X', name: 'Header', width: 1500, height: 500, use: 'Profile header banner' },
    { platform: 'X', name: 'Profile picture', width: 400, height: 400, use: 'Round profile picture' },
    { platform: 'LinkedIn', name: 'Post image', width: 1200, height: 627, use: 'Image in a post' },
    { platform: 'LinkedIn', name: 'Cover photo', width: 1584, height: 396, use: 'Profile cover banner' },
    { platform: 'YouTube', name: 'Video thumbnail', width: 1280, height: 720, use: 'Thumbnail for a video' },
    { platform: 'YouTube', name: 'Channel art', width: 2560, height: 1440, use: 'Channel banner art' },
    { platform: 'Pinterest', name: 'Pin', width: 1000, height: 1500, use: 'Tall pin image' }
  ];

  function getSocialSizes() {
    return SOCIAL_IMAGE_SIZES.slice();
  }

  function socialSizeText(entry) {
    if (!entry) { return ''; }
    return entry.platform + ' ' + entry.name + ': ' + entry.width + ' by ' + entry.height + ' pixels, ' + entry.use + '.';
  }

  function filterSocialSizes(query) {
    if (typeof query !== 'string') { return getSocialSizes(); }
    var q = query.replace(/^\s+|\s+$/g, '').toLowerCase();
    if (!q) { return getSocialSizes(); }
    var out = [];
    for (var i = 0; i < SOCIAL_IMAGE_SIZES.length; i++) {
      var entry = SOCIAL_IMAGE_SIZES[i];
      var hay = (entry.platform + ' ' + entry.name + ' ' + entry.use + ' ' + entry.width + ' ' + entry.height).toLowerCase();
      if (hay.indexOf(q) !== -1) { out.push(entry); }
    }
    return out;
  }

  function filterSummary(query, rows) {
    var count = rows ? rows.length : 0;
    if (!query || !query.replace(/^\s+|\s+$/g, '')) {
      return 'Showing all ' + count + ' social media image sizes. The sizes are common ones, and the tool does not check any platform\'s current rules.';
    }
    return 'Found ' + count + ' image size' + (count === 1 ? '' : 's') + ' for "' + query.replace(/^\s+|\s+$/g, '') + '". The sizes are common ones, and the tool does not check any platform\'s current rules.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getSocialSizes: getSocialSizes, filterSocialSizes: filterSocialSizes, socialSizeText: socialSizeText, filterSummary: filterSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="social-media-image-size-guide"]');
    if (!root) { return; }
    var searchField = root.querySelector('#social-media-image-size-guide-search');
    var result = root.querySelector('#social-media-image-size-guide-result');
    var status = root.querySelector('#social-media-image-size-guide-status');
    var visual = root.querySelector('#social-media-image-size-guide-visual');
    if (!searchField || !result || !visual) { return; }

    var lastSummary = '';
    var lastRows = getSocialSizes();

    function renderTable(rows) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var note = document.createElement('p');
      note.textContent = 'The sizes below are common ones. This tool does not check any platform\'s current rules.';
      visual.appendChild(note);
      if (!rows || rows.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'No image size matches that search. Try another word, for example Instagram or cover.';
        visual.appendChild(emptyLine);
        return;
      }
      var table = document.createElement('table');
      var headRow = document.createElement('tr');
      var headers = ['Platform', 'Image', 'Size', 'Use'];
      for (var h = 0; h < headers.length; h++) {
        var th = document.createElement('th');
        th.textContent = headers[h];
        headRow.appendChild(th);
      }
      table.appendChild(headRow);
      for (var i = 0; i < rows.length; i++) {
        var row = document.createElement('tr');
        var cells = [rows[i].platform, rows[i].name, rows[i].width + ' by ' + rows[i].height + ' pixels', rows[i].use];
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
      lastRows = filterSocialSizes(searchField.value);
      lastSummary = filterSummary(searchField.value, lastRows);
      result.textContent = lastSummary;
      renderTable(lastRows);
    }

    function loadExample() {
      searchField.value = 'Instagram';
      compute();
      if (status) { status.textContent = 'Example loaded. Showing Instagram image sizes.'; }
    }

    function clearAll() {
      searchField.value = '';
      lastSummary = '';
      lastRows = getSocialSizes();
      result.textContent = 'Type in the search box to filter the image sizes below.';
      if (status) { status.textContent = ''; }
      renderTable(lastRows);
    }

    searchField.addEventListener('input', compute);

    root.querySelector('#social-media-image-size-guide-example').addEventListener('click', loadExample);

    root.querySelector('#social-media-image-size-guide-copy').addEventListener('click', function () {
      var lines = [];
      for (var i = 0; i < lastRows.length; i++) { lines.push(socialSizeText(lastRows[i])); }
      var line = (lastSummary || result.textContent) + '\n' + lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#social-media-image-size-guide-download').addEventListener('click', function () {
      var lines = [];
      for (var i = 0; i < lastRows.length; i++) { lines.push(socialSizeText(lastRows[i])); }
      var line = (lastSummary || result.textContent) + '\n' + lines.join('\n') + '\n';
      var blob = new Blob([line], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'social-media-image-size-guide-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#social-media-image-size-guide-clear').addEventListener('click', clearAll);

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
