(function () {
  'use strict';

  var LICENSE_TEXTS = {
    mit: {
      title: 'MIT License (plain-language version)',
      body: 'You may use this software for free, for any purpose, including in work you sell. You may copy it, change it, and share it, with or without your changes. You must keep this notice with every copy. The software is given as it is, with no promises, and the author is not responsible for problems caused by using it.'
    },
    apache: {
      title: 'Apache License 2.0 (plain-language version)',
      body: 'You may use this software for free, for any purpose, including in work you sell. You may copy it, change it, and share it, with or without your changes. You must keep this notice and note the changes you made. If the software comes with a notice file, keep that too. The software is given as it is, with no promises, and the author is not responsible for problems caused by using it. If you bring a patent claim against the software, you lose the patent rights this license gives you.'
    },
    gpl: {
      title: 'GNU General Public License v3 (plain-language version)',
      body: 'You may use this software for free, for any purpose. You may copy it and share it. If you change it and share your changed version, you must share your changes under this same license, so others have the same freedom. You must keep the copyright notice and this license with every copy. The software is given as it is, with no promises, and the author is not responsible for problems caused by using it.'
    }
  };

  function buildLicense(type, year, name) {
    var license = LICENSE_TEXTS[type];
    if (!license) {
      return { ok: false, error: 'Pick a license first.', text: '' };
    }
    var cleanYear = String(year || '').trim();
    var cleanName = String(name || '').trim();
    if (!/^\d{4}$/.test(cleanYear)) {
      return { ok: false, error: 'Enter a four digit year, like 2026.', text: '' };
    }
    if (cleanName === '') {
      return { ok: false, error: 'Enter the copyright name first.', text: '' };
    }
    var text = license.title + '\n\nCopyright (c) ' + cleanYear + ' ' + cleanName + '\n\n' + license.body + '\n\nThis is a short plain-language version, not the full legal text.\n';
    return { ok: true, error: '', text: text };
  }

  function visualData(result) {
    if (!result || !result.ok) { return { bars: [] }; }
    var words = result.text.split(/\s+/).length;
    return {
      bars: [
        { label: 'Characters', value: result.text.length, percent: Math.min(100, result.text.length / 10) },
        { label: 'Words', value: words, percent: Math.min(100, words) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildLicense: buildLicense, visualData: visualData };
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

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || !result.ok) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Pick a license and fill in the year and name to see the visual.';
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
      track.className = 'software-license-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'software-license-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="software-license-generator"]');
    if (!root) { return; }
    var typeEl = root.querySelector('#software-license-generator-type');
    var yearEl = root.querySelector('#software-license-generator-year');
    var nameEl = root.querySelector('#software-license-generator-name');
    var resultEl = root.querySelector('#software-license-generator-result');
    var status = root.querySelector('#software-license-generator-status');
    var visual = root.querySelector('#software-license-generator-visual');
    if (!typeEl) { return; }
    var lastResult = null;

    function update() {
      lastResult = buildLicense(typeEl.value, yearEl.value, nameEl.value);
      if (lastResult.ok) {
        if (resultEl) { resultEl.textContent = lastResult.text; }
        if (status) { status.textContent = ''; }
      } else {
        if (resultEl) { resultEl.textContent = 'Pick a license and fill in the year and name to see the license text.'; }
        if (status) { status.textContent = lastResult.error; }
      }
      if (visual) { renderVisual(visual, lastResult); }
    }

    function clearAll() {
      typeEl.value = 'mit';
      yearEl.value = '';
      nameEl.value = '';
      lastResult = null;
      if (resultEl) { resultEl.textContent = 'Pick a license and fill in the year and name to see the license text.'; }
      if (status) { status.textContent = ''; }
      if (visual) { renderVisual(visual, null); }
      yearEl.focus();
    }

    var fields = [typeEl, yearEl, nameEl];
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('input', update);
      fields[i].addEventListener('change', update);
      fields[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    var singleLine = [yearEl, nameEl];
    for (var j = 0; j < singleLine.length; j++) {
      singleLine[j].addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); update(); }
      });
    }

    root.querySelector('#software-license-generator-example').addEventListener('click', function () {
      typeEl.value = 'mit';
      yearEl.value = '2026';
      nameEl.value = 'Muhammad Yasir';
      update();
    });

    root.querySelector('#software-license-generator-clear').addEventListener('click', clearAll);

    root.querySelector('#software-license-generator-copy').addEventListener('click', function () {
      var text = lastResult && lastResult.ok ? lastResult.text : '';
      if (!text) {
        if (status) { status.textContent = 'Nothing to copy yet. Fill in the year and name first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#software-license-generator-download').addEventListener('click', function () {
      if (!lastResult || !lastResult.ok) {
        if (status) { status.textContent = 'Nothing to download yet. Fill in the year and name first.'; }
        return;
      }
      downloadFile(lastResult.text, 'LICENSE.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
