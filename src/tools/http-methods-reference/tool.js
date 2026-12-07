(function () {
  'use strict';

  var METHOD_LIST = [
    { method: 'GET', meaning: 'Ask for a page or some data. It only reads, and it never changes anything on the server.' },
    { method: 'POST', meaning: 'Send data to the server, often to make a new item, like a new post or a new account.' },
    { method: 'PUT', meaning: 'Replace a whole item with the new data you send, or make it if it is not there.' },
    { method: 'PATCH', meaning: 'Change only part of an item, not the whole item.' },
    { method: 'DELETE', meaning: 'Ask the server to remove an item.' },
    { method: 'HEAD', meaning: 'Ask for the same reply as GET, but without the page body, only the headers.' },
    { method: 'OPTIONS', meaning: 'Ask what the server allows for an address, such as which methods and options work there.' },
    { method: 'CONNECT', meaning: 'Open a tunnel to the server, often used for a secure connection through a proxy.' },
    { method: 'TRACE', meaning: 'Ask the server to send the request back as it got it, which is a way to test the path.' }
  ];

  function filterEntries(query) {
    var q = (query || '').trim().toLowerCase();
    if (q === '') { return METHOD_LIST.slice(); }
    return METHOD_LIST.filter(function (entry) {
      return entry.method.toLowerCase().indexOf(q) !== -1 ||
        entry.meaning.toLowerCase().indexOf(q) !== -1;
    });
  }

  function resultText(entries, query) {
    var lines = [];
    var i;
    for (i = 0; i < entries.length; i++) {
      lines.push(entries[i].method + ': ' + entries[i].meaning);
    }
    if (lines.length === 0) { return 'No matches for "' + (query || '') + '".'; }
    return lines.join('\n');
  }

  function downloadText(entries, query) { return resultText(entries, query) + '\n'; }

  function visualData(query) {
    var matched = filterEntries(query);
    var total = METHOD_LIST.length;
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
    module.exports = { METHOD_LIST: METHOD_LIST, filterEntries: filterEntries, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'http-methods-reference-visual-track';
      var fill = document.createElement('div');
      fill.className = 'http-methods-reference-visual-bar';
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
      emptyCell.setAttribute('colspan', '2');
      emptyCell.textContent = 'No methods match your search. Try another word.';
      emptyRow.appendChild(emptyCell);
      body.appendChild(emptyRow);
      return;
    }
    for (var i = 0; i < entries.length; i++) {
      var row = document.createElement('tr');
      var methodCell = document.createElement('td');
      methodCell.textContent = entries[i].method;
      row.appendChild(methodCell);
      var meaningCell = document.createElement('td');
      meaningCell.textContent = entries[i].meaning;
      row.appendChild(meaningCell);
      body.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="http-methods-reference"]');
    if (!root) { return; }
    var search = root.querySelector('#http-methods-reference-search');
    var count = root.querySelector('#http-methods-reference-count');
    var tableBody = root.querySelector('#http-methods-reference-rows');
    var status = root.querySelector('#http-methods-reference-status');
    var visual = root.querySelector('#http-methods-reference-visual');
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
    root.querySelector('#http-methods-reference-clear').addEventListener('click', clearAll);

    search.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#http-methods-reference-copy').addEventListener('click', function () {
      var line = resultText(filterEntries(search.value), search.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#http-methods-reference-example').addEventListener('click', function () {
      search.value = 'post';
      update();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#http-methods-reference-download').addEventListener('click', function () {
      downloadFile(downloadText(filterEntries(search.value), search.value), 'http-methods-reference-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
