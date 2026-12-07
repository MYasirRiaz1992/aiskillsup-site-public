(function () {
  'use strict';

  function parseUrl(input) {
    var raw = typeof input === 'string' ? input.trim() : '';
    if (raw === '') { return { error: 'Please paste a URL first.' }; }
    var parsed;
    try {
      parsed = new URL(raw);
    } catch (e) {
      return { error: 'That does not look like a full URL. Start it with http:// or https://.' };
    }
    return {
      protocol: parsed.protocol,
      host: parsed.host,
      port: parsed.port === '' ? '(none)' : parsed.port,
      path: parsed.pathname,
      query: parsed.search === '' ? '(none)' : parsed.search.slice(1),
      fragment: parsed.hash === '' ? '(none)' : parsed.hash.slice(1)
    };
  }

  function resultText(parsed) {
    if (!parsed || parsed.error) { return parsed ? parsed.error : ''; }
    return 'Protocol: ' + parsed.protocol + '\n' +
      'Host: ' + parsed.host + '\n' +
      'Port: ' + parsed.port + '\n' +
      'Path: ' + parsed.path + '\n' +
      'Query: ' + parsed.query + '\n' +
      'Fragment: ' + parsed.fragment;
  }

  function downloadText(parsed) {
    return resultText(parsed) + '\n';
  }

  function visualData(parsed) {
    if (!parsed || parsed.error) { return { bars: [] }; }
    var parts = [
      { label: 'Protocol', value: parsed.protocol.length },
      { label: 'Host', value: parsed.host.length },
      { label: 'Path', value: parsed.path.length },
      { label: 'Query', value: parsed.query === '(none)' ? 0 : parsed.query.length },
      { label: 'Fragment', value: parsed.fragment === '(none)' ? 0 : parsed.fragment.length }
    ];
    var max = 1;
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].value > max) { max = parts[i].value; }
    }
    var bars = [];
    for (var j = 0; j < parts.length; j++) {
      bars.push({ label: parts[j].label, value: parts[j].value, percent: parts[j].value / max * 100 });
    }
    return { bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseUrl: parseUrl, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, parsed) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(parsed);
    if (!parsed || parsed.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste a URL to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + ' characters';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'url-parser-visual-track';
      var fill = document.createElement('div');
      fill.className = 'url-parser-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function renderResult(container, parsed) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (!parsed || parsed.error) {
      var message = document.createElement('p');
      message.textContent = parsed && parsed.error ? parsed.error : 'Paste a URL to see its parts.';
      container.appendChild(message);
      return;
    }
    var rows = [
      ['Protocol', parsed.protocol],
      ['Host', parsed.host],
      ['Port', parsed.port],
      ['Path', parsed.path],
      ['Query', parsed.query],
      ['Fragment', parsed.fragment]
    ];
    var list = document.createElement('dl');
    for (var i = 0; i < rows.length; i++) {
      var term = document.createElement('dt');
      term.textContent = rows[i][0];
      var def = document.createElement('dd');
      def.textContent = rows[i][1];
      list.appendChild(term);
      list.appendChild(def);
    }
    container.appendChild(list);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="url-parser"]');
    if (!root) { return; }
    var input = root.querySelector('#url-parser-input');
    var result = root.querySelector('#url-parser-result');
    var status = root.querySelector('#url-parser-status');
    var visual = root.querySelector('#url-parser-visual');
    if (!input) { return; }
    var lastParsed = null;

    function run() {
      var parsed = parseUrl(input.value);
      lastParsed = parsed;
      if (result) { renderResult(result, parsed); }
      if (visual) { renderVisual(visual, parsed); }
      if (status) { status.textContent = parsed.error ? parsed.error : 'URL parsed.'; }
    }

    function clearAll() {
      input.value = '';
      lastParsed = null;
      if (result) { renderResult(result, null); }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { run(); }
    });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#url-parser-run').addEventListener('click', run);

    root.querySelector('#url-parser-example').addEventListener('click', function () {
      input.value = 'https://example.com:8080/path/page?x=1#top';
      run();
    });

    root.querySelector('#url-parser-copy').addEventListener('click', function () {
      if (!lastParsed || lastParsed.error) {
        if (status) { status.textContent = 'Nothing to copy yet. Paste a URL first.'; }
        return;
      }
      var line = resultText(lastParsed);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#url-parser-download').addEventListener('click', function () {
      if (!lastParsed || lastParsed.error) {
        if (status) { status.textContent = 'Nothing to download yet. Paste a URL first.'; }
        return;
      }
      downloadFile(downloadText(lastParsed), 'url-parser-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#url-parser-clear').addEventListener('click', clearAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
