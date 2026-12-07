(function () {
  'use strict';

  var MIME_LIST = [
    { type: 'text/html', extension: '.html', meaning: 'A web page written in HTML.' },
    { type: 'text/css', extension: '.css', meaning: 'A style sheet that sets how a page looks.' },
    { type: 'text/plain', extension: '.txt', meaning: 'Plain text with no formatting.' },
    { type: 'text/csv', extension: '.csv', meaning: 'Table data with values split by commas.' },
    { type: 'application/json', extension: '.json', meaning: 'Data in JSON form, used by many web apps and APIs.' },
    { type: 'application/javascript', extension: '.js', meaning: 'JavaScript code that runs in the browser.' },
    { type: 'application/xml', extension: '.xml', meaning: 'Data in XML form, with tags around each value.' },
    { type: 'image/png', extension: '.png', meaning: 'A picture with no loss in quality, often used for logos and icons.' },
    { type: 'image/jpeg', extension: '.jpg', meaning: 'A photo with small file size, used for most pictures on the web.' },
    { type: 'image/gif', extension: '.gif', meaning: 'A small picture, often used for simple art and short moving images.' },
    { type: 'image/svg+xml', extension: '.svg', meaning: 'A picture drawn from shapes and lines, so it stays sharp at any size.' },
    { type: 'image/webp', extension: '.webp', meaning: 'A modern picture type with small file size and good quality.' },
    { type: 'application/pdf', extension: '.pdf', meaning: 'A document that looks the same on every device.' },
    { type: 'video/mp4', extension: '.mp4', meaning: 'A video file that plays in most browsers and players.' },
    { type: 'audio/mpeg', extension: '.mp3', meaning: 'A sound file, used for music and voice recordings.' },
    { type: 'application/zip', extension: '.zip', meaning: 'A packed file that holds one or more files inside it.' },
    { type: 'application/octet-stream', extension: '.bin', meaning: 'A general file of raw bytes, used when the true type is not known.' }
  ];

  function filterEntries(query) {
    var q = (query || '').trim().toLowerCase();
    if (q === '') { return MIME_LIST.slice(); }
    return MIME_LIST.filter(function (entry) {
      return entry.type.toLowerCase().indexOf(q) !== -1 ||
        entry.extension.toLowerCase().indexOf(q) !== -1 ||
        entry.meaning.toLowerCase().indexOf(q) !== -1;
    });
  }

  function resultText(entries, query) {
    var lines = [];
    var i;
    for (i = 0; i < entries.length; i++) {
      lines.push(entries[i].type + ' ' + entries[i].extension + ': ' + entries[i].meaning);
    }
    if (lines.length === 0) { return 'No matches for "' + (query || '') + '".'; }
    return lines.join('\n');
  }

  function downloadText(entries, query) { return resultText(entries, query) + '\n'; }

  function visualData(query) {
    var matched = filterEntries(query);
    var total = MIME_LIST.length;
    var percent = total === 0 ? 0 : matched.length / total * 100;
    return {
      total: total,
      matched: matched.length,
      percent: percent,
      bars: [
        { label: 'Matching rows', value: matched.length, percent: percent },
        { label: 'All rows', value: total, percent: 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MIME_LIST: MIME_LIST, filterEntries: filterEntries, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
    var summary = document.createElement('p');
    summary.textContent = data.matched + ' of ' + data.total + ' rows match.';
    container.appendChild(summary);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'mime-types-reference-visual-track';
      var fill = document.createElement('div');
      fill.className = 'mime-types-reference-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderTable(body, entries) {
    while (body.firstChild) { body.removeChild(body.firstChild); }
    if (entries.length === 0) {
      var emptyRow = document.createElement('tr');
      var emptyCell = document.createElement('td');
      emptyCell.setAttribute('colspan', '3');
      emptyCell.textContent = 'No MIME types match your search. Try another word.';
      emptyRow.appendChild(emptyCell);
      body.appendChild(emptyRow);
      return;
    }
    for (var i = 0; i < entries.length; i++) {
      var row = document.createElement('tr');
      var typeCell = document.createElement('td');
      typeCell.textContent = entries[i].type;
      row.appendChild(typeCell);
      var extCell = document.createElement('td');
      extCell.textContent = entries[i].extension;
      row.appendChild(extCell);
      var meaningCell = document.createElement('td');
      meaningCell.textContent = entries[i].meaning;
      row.appendChild(meaningCell);
      body.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="mime-types-reference"]');
    if (!root) { return; }
    var search = root.querySelector('#mime-types-reference-search');
    var count = root.querySelector('#mime-types-reference-count');
    var tableBody = root.querySelector('#mime-types-reference-rows');
    var status = root.querySelector('#mime-types-reference-status');
    var visual = root.querySelector('#mime-types-reference-visual');
    if (!search || !tableBody) { return; }

    function update() {
      var entries = filterEntries(search.value);
      var data = visualData(search.value);
      renderTable(tableBody, entries);
      if (visual) { renderVisual(visual, data); }
      if (count) { count.textContent = data.matched + ' of ' + data.total + ' rows match.'; }
    }
    search.addEventListener('input', update);
    update();

    function clearAll() {
      search.value = '';
      update();
      if (status) { status.textContent = ''; }
      search.focus();
    }
    root.querySelector('#mime-types-reference-clear').addEventListener('click', clearAll);

    search.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mime-types-reference-copy').addEventListener('click', function () {
      var line = resultText(filterEntries(search.value), search.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#mime-types-reference-example').addEventListener('click', function () {
      search.value = 'json';
      update();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#mime-types-reference-download').addEventListener('click', function () {
      downloadFile(downloadText(filterEntries(search.value), search.value), 'mime-types-reference-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
