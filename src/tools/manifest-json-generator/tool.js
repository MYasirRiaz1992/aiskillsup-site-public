(function () {
  'use strict';

  function buildManifestObject(options) {
    var opts = options || {};
    var nameText = (typeof opts.name === 'string' ? opts.name.trim() : '');
    if (nameText === '') { throw new Error('Type an app name first.'); }
    var shortText = (typeof opts.shortName === 'string' ? opts.shortName.trim() : '');
    if (shortText === '') { shortText = nameText; }
    var descText = (typeof opts.description === 'string' ? opts.description.trim() : '');
    var startText = (typeof opts.startUrl === 'string' ? opts.startUrl.trim() : '');
    if (startText === '') { startText = '/'; }
    var displayText = (typeof opts.display === 'string' ? opts.display.trim() : '');
    if (displayText === '') { displayText = 'standalone'; }
    var themeText = (typeof opts.themeColor === 'string' ? opts.themeColor.trim() : '');
    if (themeText === '') { themeText = '#2563eb'; }
    var bgText = (typeof opts.backgroundColor === 'string' ? opts.backgroundColor.trim() : '');
    if (bgText === '') { bgText = '#ffffff'; }
    var out = {
      name: nameText,
      short_name: shortText,
      start_url: startText,
      display: displayText,
      theme_color: themeText,
      background_color: bgText
    };
    if (descText !== '') { out.description = descText; }
    return out;
  }

  function buildManifest(options) {
    return JSON.stringify(buildManifestObject(options), null, 2);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildManifest: buildManifest, buildManifestObject: buildManifestObject };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }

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

  function init() {
    var root = document.querySelector('[data-tool-shell="manifest-json-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#mj-name');
    var shortInput = root.querySelector('#mj-short');
    var descInput = root.querySelector('#mj-desc');
    var startInput = root.querySelector('#mj-start');
    var displayInput = root.querySelector('#mj-display');
    var themeInput = root.querySelector('#mj-theme');
    var bgInput = root.querySelector('#mj-bg');
    var result = root.querySelector('#mj-result');
    var error = root.querySelector('#mj-error');
    var status = root.querySelector('#mj-status');
    if (!nameInput || !shortInput || !descInput || !startInput || !displayInput || !themeInput || !bgInput || !result || !error || !status) { return; }

    function generateNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        result.textContent = buildManifest({
          name: nameInput.value,
          shortName: shortInput.value,
          description: descInput.value,
          startUrl: startInput.value,
          display: displayInput.value,
          themeColor: themeInput.value,
          backgroundColor: bgInput.value
        });
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    function clearAll() {
      nameInput.value = '';
      shortInput.value = '';
      descInput.value = '';
      startInput.value = '/';
      displayInput.value = 'standalone';
      themeInput.value = '#2563eb';
      bgInput.value = '#ffffff';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      nameInput.focus();
    }

    [nameInput, shortInput, descInput, startInput, displayInput, themeInput, bgInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#mj-generate').addEventListener('click', generateNow);
    root.querySelector('#mj-clear').addEventListener('click', clearAll);
    root.querySelector('#mj-example').addEventListener('click', function () {
      nameInput.value = 'My App';
      shortInput.value = 'My App';
      descInput.value = 'A simple notes app';
      startInput.value = '/';
      displayInput.value = 'standalone';
      themeInput.value = '#2563eb';
      bgInput.value = '#ffffff';
      generateNow();
    });
    root.querySelector('#mj-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mj-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'manifest.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
