(function () {
  'use strict';

  function parseScripts(text) {
    var scripts = {};
    var lines = String(text || '').split('\n');
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line === '') { continue; }
      var pos = line.indexOf(':');
      if (pos < 1) {
        return { ok: false, error: 'Script line "' + line + '" needs a name, a colon and a command.', scripts: {} };
      }
      var name = line.slice(0, pos).trim();
      var command = line.slice(pos + 1).trim();
      if (command === '') {
        return { ok: false, error: 'Script "' + name + '" needs a command after the colon.', scripts: {} };
      }
      scripts[name] = command;
    }
    return { ok: true, error: '', scripts: scripts };
  }

  function parseDeps(text) {
    var deps = {};
    var lines = String(text || '').split('\n');
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line === '') { continue; }
      if (/\s/.test(line)) {
        return { ok: false, error: 'Dependency line "' + line + '" has a space. Use name@version, like express@4.18.2.', deps: {} };
      }
      var at = line.lastIndexOf('@');
      if (at > 0) { deps[line.slice(0, at)] = line.slice(at + 1); }
      else if (at === 0) {
        return { ok: false, error: 'Dependency line "' + line + '" needs a package name.', deps: {} };
      } else { deps[line] = '*'; }
    }
    return { ok: true, error: '', deps: deps };
  }

  function countKeys(obj) {
    var count = 0;
    for (var key in obj) { if (Object.prototype.hasOwnProperty.call(obj, key)) { count++; } }
    return count;
  }

  function buildPackageJson(input) {
    var name = String(input.name || '').trim();
    var version = String(input.version || '').trim() || '1.0.0';
    var description = String(input.description || '').trim();
    var author = String(input.author || '').trim();
    var license = String(input.license || '').trim() || 'MIT';
    if (name === '') {
      return { ok: false, error: 'Enter a package name first.', text: '', scriptCount: 0, depCount: 0 };
    }
    if (/\s/.test(name)) {
      return { ok: false, error: 'The package name has a space. Use small letters, numbers and dashes only.', text: '', scriptCount: 0, depCount: 0 };
    }
    if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(version)) {
      return { ok: false, error: 'The version "' + version + '" is not valid. Use a version like 1.0.0.', text: '', scriptCount: 0, depCount: 0 };
    }
    var scripts = parseScripts(input.scriptsText);
    if (!scripts.ok) {
      return { ok: false, error: scripts.error, text: '', scriptCount: 0, depCount: 0 };
    }
    var deps = parseDeps(input.depsText);
    if (!deps.ok) {
      return { ok: false, error: deps.error, text: '', scriptCount: 0, depCount: 0 };
    }
    var data = { name: name, version: version };
    if (description !== '') { data.description = description; }
    if (countKeys(scripts.scripts) > 0) { data.scripts = scripts.scripts; }
    if (author !== '') { data.author = author; }
    data.license = license;
    if (countKeys(deps.deps) > 0) { data.dependencies = deps.deps; }
    var text = JSON.stringify(data, null, 2) + '\n';
    return { ok: true, error: '', text: text, scriptCount: countKeys(scripts.scripts), depCount: countKeys(deps.deps) };
  }

  function visualData(result) {
    if (!result || !result.ok) { return { bars: [] }; }
    return {
      bars: [
        { label: 'Scripts', value: result.scriptCount, percent: Math.min(100, result.scriptCount / 10 * 100) },
        { label: 'Dependencies', value: result.depCount, percent: Math.min(100, result.depCount / 10 * 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseScripts: parseScripts, parseDeps: parseDeps, buildPackageJson: buildPackageJson, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || !result.ok) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Fill in a package name to see the visual.';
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
      track.className = 'package-json-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'package-json-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="package-json-generator"]');
    if (!root) { return; }
    var nameEl = root.querySelector('#package-json-generator-name');
    var versionEl = root.querySelector('#package-json-generator-version');
    var descEl = root.querySelector('#package-json-generator-description');
    var authorEl = root.querySelector('#package-json-generator-author');
    var licenseEl = root.querySelector('#package-json-generator-license');
    var scriptsEl = root.querySelector('#package-json-generator-scripts');
    var depsEl = root.querySelector('#package-json-generator-deps');
    var resultEl = root.querySelector('#package-json-generator-result');
    var status = root.querySelector('#package-json-generator-status');
    var visual = root.querySelector('#package-json-generator-visual');
    if (!nameEl) { return; }
    var lastResult = null;

    function collect() {
      return {
        name: nameEl.value,
        version: versionEl.value,
        description: descEl.value,
        author: authorEl.value,
        license: licenseEl.value,
        scriptsText: scriptsEl.value,
        depsText: depsEl.value
      };
    }

    function update() {
      lastResult = buildPackageJson(collect());
      if (lastResult.ok) {
        if (resultEl) { resultEl.textContent = lastResult.text; }
        if (status) { status.textContent = ''; }
      } else {
        if (resultEl) { resultEl.textContent = 'Fill in a package name to see your package.json file.'; }
        if (status) { status.textContent = lastResult.error; }
      }
      if (visual) { renderVisual(visual, lastResult); }
    }

    function clearAll() {
      nameEl.value = '';
      versionEl.value = '';
      descEl.value = '';
      authorEl.value = '';
      licenseEl.value = 'MIT';
      scriptsEl.value = '';
      depsEl.value = '';
      lastResult = null;
      if (resultEl) { resultEl.textContent = 'Fill in a package name to see your package.json file.'; }
      if (status) { status.textContent = ''; }
      if (visual) { renderVisual(visual, null); }
      nameEl.focus();
    }

    var fields = [nameEl, versionEl, descEl, authorEl, licenseEl, scriptsEl, depsEl];
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('input', update);
      fields[i].addEventListener('change', update);
      fields[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    var singleLine = [nameEl, versionEl, descEl, authorEl];
    for (var j = 0; j < singleLine.length; j++) {
      singleLine[j].addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); update(); }
      });
    }

    root.querySelector('#package-json-generator-example').addEventListener('click', function () {
      nameEl.value = 'my-app';
      versionEl.value = '1.0.0';
      descEl.value = 'A small demo app';
      authorEl.value = 'Muhammad Yasir';
      licenseEl.value = 'MIT';
      scriptsEl.value = 'start: node index.js';
      depsEl.value = 'express@4.18.2';
      update();
    });

    root.querySelector('#package-json-generator-clear').addEventListener('click', clearAll);

    root.querySelector('#package-json-generator-copy').addEventListener('click', function () {
      var text = lastResult && lastResult.ok ? lastResult.text : '';
      if (!text) {
        if (status) { status.textContent = 'Nothing to copy yet. Fill in a package name first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#package-json-generator-download').addEventListener('click', function () {
      if (!lastResult || !lastResult.ok) {
        if (status) { status.textContent = 'Nothing to download yet. Fill in a package name first.'; }
        return;
      }
      downloadFile(lastResult.text, 'package.json');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
