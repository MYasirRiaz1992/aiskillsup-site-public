(function () {
  'use strict';

  var HEADERS = [
    { name: 'Strict-Transport-Security', meaning: 'Tells the browser to use only HTTPS for this site, so plain HTTP cannot be used by mistake.' },
    { name: 'Content-Security-Policy', meaning: 'Lists which sources the page may load scripts, styles and images from, to block harmful code.' },
    { name: 'X-Content-Type-Options', meaning: 'Stops the browser from guessing a file type, so a plain text file is not run as a script.' },
    { name: 'X-Frame-Options', meaning: 'Stops other sites from showing this page inside a frame, which helps block click tricks.' },
    { name: 'Referrer-Policy', meaning: 'Controls how much of the page address is sent to other sites when a link is clicked.' },
    { name: 'Permissions-Policy', meaning: 'Lists which browser features, such as the camera or location, the page may use.' },
    { name: 'Cross-Origin-Opener-Policy', meaning: 'Keeps this page in its own browser process, separate from pages it opens.' },
    { name: 'Cross-Origin-Embedder-Policy', meaning: 'Asks the page to load only resources that allow cross origin use, for stronger isolation.' },
    { name: 'Cross-Origin-Resource-Policy', meaning: 'Controls which other sites may read this resource, such as an image or a script.' },
    { name: 'X-XSS-Protection', meaning: 'An older browser setting that tries to stop simple cross site scripting attacks.' },
    { name: 'Content-Security-Policy-Report-Only', meaning: 'A test form of the content security policy that reports problems without blocking anything.' },
    { name: 'Expect-CT', meaning: 'Tells the browser to check that the site certificate is listed in public transparency logs.' },
    { name: 'Clear-Site-Data', meaning: 'Tells the browser to clear stored data for the site, such as cookies and cache, on the next visit.' },
    { name: 'Cache-Control', meaning: 'Tells the browser and shared caches how long a page or file may be stored before it is checked again.' },
    { name: 'Access-Control-Allow-Origin', meaning: 'Lists which other sites may read data from this site through a browser request.' },
    { name: 'Set-Cookie', meaning: 'Sets a cookie, and can mark it secure, so the browser sends it only over HTTPS.' },
    { name: 'X-Permitted-Cross-Domain-Policies', meaning: 'Controls whether other sites may load this site data in plugins such as Flash or PDF readers.' }
  ];

  function filterHeaders(query) {
    var q = (query || '').trim().toLowerCase();
    if (q === '') {
      return HEADERS.slice();
    }
    var out = [];
    for (var i = 0; i < HEADERS.length; i++) {
      var item = HEADERS[i];
      if (item.name.toLowerCase().indexOf(q) !== -1 || item.meaning.toLowerCase().indexOf(q) !== -1) {
        out.push(item);
      }
    }
    return out;
  }

  function resultText(list) {
    var items = list || HEADERS;
    if (items.length === 0) {
      return 'No header matches that search. Try another word.';
    }
    var lines = [];
    for (var i = 0; i < items.length; i++) {
      lines.push(items[i].name + ': ' + items[i].meaning);
    }
    return lines.join('\n');
  }

  function downloadText(list) {
    return resultText(list) + '\n';
  }

  function visualData(list) {
    var shown = list ? list.length : HEADERS.length;
    return {
      bars: [
        { label: 'Headers shown', value: shown, percent: HEADERS.length === 0 ? 0 : shown / HEADERS.length * 100 },
        { label: 'Headers in total', value: HEADERS.length, percent: 100 }
      ],
      shown: shown,
      total: HEADERS.length
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { HEADERS: HEADERS, filterHeaders: filterHeaders, resultText: resultText, downloadText: downloadText, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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

  function renderVisual(container, list) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(list);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'security-headers-reference-visual-track';
      var fill = document.createElement('div');
      fill.className = 'security-headers-reference-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderTable(container, list) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (list.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'No header matches that search. Try another word.';
      container.appendChild(emptyLine);
      return;
    }
    var table = document.createElement('table');
    var head = document.createElement('thead');
    var headRow = document.createElement('tr');
    var nameHead = document.createElement('th');
    nameHead.textContent = 'Header';
    headRow.appendChild(nameHead);
    var meaningHead = document.createElement('th');
    meaningHead.textContent = 'What it means';
    headRow.appendChild(meaningHead);
    head.appendChild(headRow);
    table.appendChild(head);
    var body = document.createElement('tbody');
    for (var i = 0; i < list.length; i++) {
      var row = document.createElement('tr');
      var nameCell = document.createElement('td');
      nameCell.textContent = list[i].name;
      row.appendChild(nameCell);
      var meaningCell = document.createElement('td');
      meaningCell.textContent = list[i].meaning;
      row.appendChild(meaningCell);
      body.appendChild(row);
    }
    table.appendChild(body);
    container.appendChild(table);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="security-headers-reference"]');
    if (!root) { return; }
    var input = root.querySelector('#security-headers-reference-input');
    var result = root.querySelector('#security-headers-reference-result');
    var status = root.querySelector('#security-headers-reference-status');
    var visual = root.querySelector('#security-headers-reference-visual');
    if (!input || !result) { return; }

    function show() {
      var list = filterHeaders(input.value);
      renderTable(result, list);
      if (visual) { renderVisual(visual, list); }
      return list;
    }

    function clearAll() {
      input.value = '';
      show();
      if (status) { status.textContent = ''; }
    }

    input.addEventListener('input', show);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        show();
      }
    });

    root.querySelector('#security-headers-reference-example').addEventListener('click', function () {
      input.value = 'Content-Security-Policy';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#security-headers-reference-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#security-headers-reference-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'security-headers-reference-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#security-headers-reference-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    show();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
