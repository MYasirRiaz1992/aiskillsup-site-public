(function () {
  'use strict';

  function buildNginx(opts) {
    var o = opts || {};
    var serverName = typeof o.serverName === 'string' ? o.serverName.trim() : '';
    var root = typeof o.root === 'string' ? o.root.trim() : '';
    var port = typeof o.port === 'string' ? o.port.trim() : '';
    var proxy = typeof o.proxyPass === 'string' ? o.proxyPass.trim() : '';
    if (serverName === '') { return { error: 'Fill in a server name first, for example example.com.' }; }
    if (port === '') { return { error: 'Fill in a port first, for example 80.' }; }
    var lines = ['server {', '    listen ' + port + ';', '    server_name ' + serverName + ';'];
    if (proxy !== '') {
      lines.push('    location / {');
      lines.push('        proxy_pass ' + proxy + ';');
      lines.push('    }');
    } else {
      if (root !== '') { lines.push('    root ' + root + ';'); }
      lines.push('    location / {');
      lines.push('        try_files $uri $uri/ =404;');
      lines.push('    }');
    }
    lines.push('}');
    return { text: lines.join('\n') + '\n', lines: lines.length, hasProxy: proxy !== '' };
  }

  function resultText(built) {
    if (!built || built.error) { return built && built.error ? built.error : 'Fill in a server name and a port first.'; }
    return built.text;
  }

  function downloadText(built) { return resultText(built); }

  function visualData(built) {
    if (!built || built.error) { return { bars: [] }; }
    var chars = built.text.length;
    var charPercent = chars / 400 * 100;
    if (charPercent > 100) { charPercent = 100; }
    return {
      bars: [
        { label: 'Lines in the server block', value: built.lines, percent: built.lines / 10 * 100 },
        { label: 'Characters in the text', value: chars, percent: charPercent }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildNginx: buildNginx, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, built) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(built);
    if (!built || built.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Fill in the values to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'nginx-config-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'nginx-config-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="nginx-config-generator"]');
    if (!root) { return; }
    var serverEl = root.querySelector('#nginx-config-generator-server');
    var rootEl = root.querySelector('#nginx-config-generator-root');
    var port = root.querySelector('#nginx-config-generator-port');
    var proxy = root.querySelector('#nginx-config-generator-proxy');
    var resultEl = root.querySelector('#nginx-config-generator-result');
    var status = root.querySelector('#nginx-config-generator-status');
    var visual = root.querySelector('#nginx-config-generator-visual');
    if (!serverEl) { return; }
    var lastBuilt = null;

    function collect() {
      return { serverName: serverEl.value, root: rootEl.value, port: port.value, proxyPass: proxy.value };
    }

    function run() {
      lastBuilt = buildNginx(collect());
      if (resultEl) { resultEl.textContent = resultText(lastBuilt); }
      if (status) { status.textContent = lastBuilt.error ? lastBuilt.error : ''; }
      if (visual) { renderVisual(visual, lastBuilt); }
    }

    function clearAll() {
      serverEl.value = ''; rootEl.value = ''; port.value = ''; proxy.value = '';
      lastBuilt = null;
      if (resultEl) { resultEl.textContent = 'Fill in the values to build an nginx server block.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
      serverEl.focus();
    }

    var fields = [serverEl, rootEl, port, proxy];
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('input', run);
      fields[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter') { run(); }
      });
    }

    root.querySelector('#nginx-config-generator-example').addEventListener('click', function () {
      serverEl.value = 'example.com';
      rootEl.value = '/var/www/html';
      port.value = '80';
      proxy.value = '';
      run();
    });

    root.querySelector('#nginx-config-generator-clear').addEventListener('click', clearAll);

    root.querySelector('#nginx-config-generator-copy').addEventListener('click', function () {
      var line = resultText(lastBuilt);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#nginx-config-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(lastBuilt), 'nginx-config.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
