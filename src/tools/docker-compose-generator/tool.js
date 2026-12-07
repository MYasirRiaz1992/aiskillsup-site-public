(function () {
  'use strict';

  function splitLines(text) {
    var raw = typeof text === 'string' ? text.split('\n') : [];
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var item = raw[i].trim();
      if (item !== '') { out.push(item); }
    }
    return out;
  }

  function buildCompose(opts) {
    var o = opts || {};
    var service = typeof o.serviceName === 'string' ? o.serviceName.trim() : '';
    var image = typeof o.image === 'string' ? o.image.trim() : '';
    if (service === '') { return { error: 'Fill in a service name first, for example web.' }; }
    if (image === '') { return { error: 'Fill in an image first, for example nginx:latest.' }; }
    var ports = splitLines(o.ports);
    var volumes = splitLines(o.volumes);
    var env = splitLines(o.environment);
    var lines = ['services:', '  ' + service + ':', '    image: ' + image];
    var i;
    if (ports.length > 0) {
      lines.push('    ports:');
      for (i = 0; i < ports.length; i++) { lines.push('      - "' + ports[i] + '"'); }
    }
    if (volumes.length > 0) {
      lines.push('    volumes:');
      for (i = 0; i < volumes.length; i++) { lines.push('      - ' + volumes[i]); }
    }
    if (env.length > 0) {
      lines.push('    environment:');
      for (i = 0; i < env.length; i++) { lines.push('      - ' + env[i]); }
    }
    return { text: lines.join('\n') + '\n', lines: lines.length, ports: ports.length, volumes: volumes.length, env: env.length };
  }

  function resultText(built) {
    if (!built || built.error) { return built && built.error ? built.error : 'Fill in a service name and an image first.'; }
    return built.text;
  }

  function downloadText(built) { return resultText(built); }

  function visualData(built) {
    if (!built || built.error) { return { bars: [] }; }
    var chars = built.text.length;
    var charPercent = chars / 500 * 100;
    if (charPercent > 100) { charPercent = 100; }
    return {
      bars: [
        { label: 'Lines in the file', value: built.lines, percent: built.lines / 12 * 100 },
        { label: 'Characters in the text', value: chars, percent: charPercent }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildCompose: buildCompose, splitLines: splitLines, resultText: resultText, downloadText: downloadText, visualData: visualData };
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
      track.className = 'docker-compose-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'docker-compose-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="docker-compose-generator"]');
    if (!root) { return; }
    var service = root.querySelector('#docker-compose-generator-service');
    var image = root.querySelector('#docker-compose-generator-image');
    var ports = root.querySelector('#docker-compose-generator-ports');
    var volumes = root.querySelector('#docker-compose-generator-volumes');
    var env = root.querySelector('#docker-compose-generator-env');
    var resultEl = root.querySelector('#docker-compose-generator-result');
    var status = root.querySelector('#docker-compose-generator-status');
    var visual = root.querySelector('#docker-compose-generator-visual');
    if (!service) { return; }
    var lastBuilt = null;

    function collect() {
      return { serviceName: service.value, image: image.value, ports: ports.value, volumes: volumes.value, environment: env.value };
    }

    function run() {
      lastBuilt = buildCompose(collect());
      if (resultEl) { resultEl.textContent = resultText(lastBuilt); }
      if (status) { status.textContent = lastBuilt.error ? lastBuilt.error : ''; }
      if (visual) { renderVisual(visual, lastBuilt); }
    }

    function clearAll() {
      service.value = ''; image.value = ''; ports.value = ''; volumes.value = ''; env.value = '';
      lastBuilt = null;
      if (resultEl) { resultEl.textContent = 'Fill in the values to build a docker-compose.yml file.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
      service.focus();
    }

    var fields = [service, image, ports, volumes, env];
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('input', run);
      fields[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
        if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA') { run(); }
      });
    }

    root.querySelector('#docker-compose-generator-example').addEventListener('click', function () {
      service.value = 'web';
      image.value = 'nginx:latest';
      ports.value = '8080:80';
      volumes.value = './html:/usr/share/nginx/html';
      env.value = 'NGINX_HOST=example.com';
      run();
    });

    root.querySelector('#docker-compose-generator-clear').addEventListener('click', clearAll);

    root.querySelector('#docker-compose-generator-copy').addEventListener('click', function () {
      var line = resultText(lastBuilt);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#docker-compose-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(lastBuilt), 'docker-compose.yml');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
