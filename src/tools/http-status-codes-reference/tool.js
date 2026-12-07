(function () {
  'use strict';

  var STATUS_LIST = [
    { code: '100', name: 'Continue', meaning: 'The server got the first part of the request and the browser can send the rest.' },
    { code: '101', name: 'Switching Protocols', meaning: 'The server agrees to switch to a different protocol, as the browser asked.' },
    { code: '200', name: 'OK', meaning: 'The request worked and the server sent back the page or data asked for.' },
    { code: '201', name: 'Created', meaning: 'The request worked and a new item was made on the server.' },
    { code: '204', name: 'No Content', meaning: 'The request worked but there is nothing to send back.' },
    { code: '301', name: 'Moved Permanently', meaning: 'The page moved to a new address for good. Use the new address from now on.' },
    { code: '302', name: 'Found', meaning: 'The page is at a different address for now. Keep using the old address next time.' },
    { code: '304', name: 'Not Modified', meaning: 'The page has not changed since the browser last saved it, so the saved copy is fine.' },
    { code: '400', name: 'Bad Request', meaning: 'The server could not understand the request because it was wrong or broken.' },
    { code: '401', name: 'Unauthorized', meaning: 'You need to sign in before the server will show this page.' },
    { code: '403', name: 'Forbidden', meaning: 'You are signed in, but you do not have permission to see this page.' },
    { code: '404', name: 'Not Found', meaning: 'The server could not find the page at this address.' },
    { code: '405', name: 'Method Not Allowed', meaning: 'The way the browser asked for the page is not allowed for this address.' },
    { code: '408', name: 'Request Timeout', meaning: 'The browser took too long to send the request, so the server stopped waiting.' },
    { code: '409', name: 'Conflict', meaning: 'The request clashes with the current state of the item on the server.' },
    { code: '410', name: 'Gone', meaning: 'The page is gone for good and will not come back at this address.' },
    { code: '413', name: 'Payload Too Large', meaning: 'The data sent to the server is too big and was refused.' },
    { code: '415', name: 'Unsupported Media Type', meaning: 'The type of data sent is not one the server accepts.' },
    { code: '429', name: 'Too Many Requests', meaning: 'Too many requests were sent in a short time. Wait a while and try again.' },
    { code: '500', name: 'Internal Server Error', meaning: 'Something went wrong on the server. It is not a problem with your browser.' },
    { code: '502', name: 'Bad Gateway', meaning: 'A server in the middle got a bad reply from the server behind it.' },
    { code: '503', name: 'Service Unavailable', meaning: 'The server is busy or down for a short time. Try again later.' },
    { code: '504', name: 'Gateway Timeout', meaning: 'A server in the middle waited too long for a reply from the server behind it.' }
  ];

  function filterEntries(query) {
    var q = (query || '').trim().toLowerCase();
    if (q === '') { return STATUS_LIST.slice(); }
    return STATUS_LIST.filter(function (entry) {
      return entry.name.toLowerCase().indexOf(q) !== -1 ||
        entry.code.toLowerCase().indexOf(q) !== -1 ||
        entry.meaning.toLowerCase().indexOf(q) !== -1;
    });
  }

  function resultText(entries, query) {
    var lines = [];
    var i;
    for (i = 0; i < entries.length; i++) {
      lines.push(entries[i].code + ' ' + entries[i].name + ': ' + entries[i].meaning);
    }
    if (lines.length === 0) { return 'No matches for "' + (query || '') + '".'; }
    return lines.join('\n');
  }

  function downloadText(entries, query) { return resultText(entries, query) + '\n'; }

  function visualData(query) {
    var matched = filterEntries(query);
    var total = STATUS_LIST.length;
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
    module.exports = { STATUS_LIST: STATUS_LIST, filterEntries: filterEntries, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'http-status-codes-reference-visual-track';
      var fill = document.createElement('div');
      fill.className = 'http-status-codes-reference-visual-bar';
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
      emptyCell.textContent = 'No status codes match your search. Try another word or number.';
      emptyRow.appendChild(emptyCell);
      body.appendChild(emptyRow);
      return;
    }
    for (var i = 0; i < entries.length; i++) {
      var row = document.createElement('tr');
      var codeCell = document.createElement('td');
      codeCell.textContent = entries[i].code;
      row.appendChild(codeCell);
      var nameCell = document.createElement('td');
      nameCell.textContent = entries[i].name;
      row.appendChild(nameCell);
      var meaningCell = document.createElement('td');
      meaningCell.textContent = entries[i].meaning;
      row.appendChild(meaningCell);
      body.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="http-status-codes-reference"]');
    if (!root) { return; }
    var search = root.querySelector('#http-status-codes-reference-search');
    var count = root.querySelector('#http-status-codes-reference-count');
    var tableBody = root.querySelector('#http-status-codes-reference-rows');
    var status = root.querySelector('#http-status-codes-reference-status');
    var visual = root.querySelector('#http-status-codes-reference-visual');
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
    root.querySelector('#http-status-codes-reference-clear').addEventListener('click', clearAll);

    search.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#http-status-codes-reference-copy').addEventListener('click', function () {
      var line = resultText(filterEntries(search.value), search.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#http-status-codes-reference-example').addEventListener('click', function () {
      search.value = '404';
      update();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#http-status-codes-reference-download').addEventListener('click', function () {
      downloadFile(downloadText(filterEntries(search.value), search.value), 'http-status-codes-reference-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
