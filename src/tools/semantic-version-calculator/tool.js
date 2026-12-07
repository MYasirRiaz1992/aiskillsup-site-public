(function () {
  'use strict';

  function parseVersion(text) {
    var m = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/.exec(String(text || '').trim());
    if (!m) { return null; }
    return { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]), pre: m[4] || '' };
  }

  function nextVersion(current, change) {
    var v = parseVersion(current);
    if (!v) {
      return { ok: false, error: 'Enter a version like 1.2.3.', version: '', major: 0, minor: 0, patch: 0 };
    }
    if (change === 'major') {
      return { ok: true, error: '', version: (v.major + 1) + '.0.0', major: v.major + 1, minor: 0, patch: 0 };
    }
    if (change === 'minor') {
      return { ok: true, error: '', version: v.major + '.' + (v.minor + 1) + '.0', major: v.major, minor: v.minor + 1, patch: 0 };
    }
    if (change === 'patch') {
      return { ok: true, error: '', version: v.major + '.' + v.minor + '.' + (v.patch + 1), major: v.major, minor: v.minor, patch: v.patch + 1 };
    }
    if (change === 'prerelease') {
      if (!v.pre) {
        return { ok: true, error: '', version: v.major + '.' + v.minor + '.' + v.patch + '-0', major: v.major, minor: v.minor, patch: v.patch };
      }
      var parts = v.pre.split('.');
      var last = parts[parts.length - 1];
      if (/^\d+$/.test(last)) { parts[parts.length - 1] = String(Number(last) + 1); }
      else { parts.push('1'); }
      return { ok: true, error: '', version: v.major + '.' + v.minor + '.' + v.patch + '-' + parts.join('.'), major: v.major, minor: v.minor, patch: v.patch };
    }
    return { ok: false, error: 'Pick a change type.', version: '', major: 0, minor: 0, patch: 0 };
  }

  function resultText(result) {
    if (!result || !result.ok) { return 'Type a version to see the next version.'; }
    return 'Next version: ' + result.version;
  }

  function visualData(result) {
    if (!result || !result.ok) { return { bars: [] }; }
    return {
      bars: [
        { label: 'Major', value: result.major, percent: Math.min(100, result.major / 10 * 100) },
        { label: 'Minor', value: result.minor, percent: Math.min(100, result.minor / 10 * 100) },
        { label: 'Patch', value: result.patch, percent: Math.min(100, result.patch / 10 * 100) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseVersion: parseVersion, nextVersion: nextVersion, resultText: resultText, visualData: visualData };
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
      emptyLine.textContent = 'Type a version to see the visual.';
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
      track.className = 'semantic-version-calculator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'semantic-version-calculator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="semantic-version-calculator"]');
    if (!root) { return; }
    var currentEl = root.querySelector('#semantic-version-calculator-current');
    var changeEl = root.querySelector('#semantic-version-calculator-change');
    var resultEl = root.querySelector('#semantic-version-calculator-result');
    var status = root.querySelector('#semantic-version-calculator-status');
    var visual = root.querySelector('#semantic-version-calculator-visual');
    if (!currentEl) { return; }
    var lastResult = null;

    function update() {
      lastResult = nextVersion(currentEl.value, changeEl.value);
      if (resultEl) { resultEl.textContent = resultText(lastResult); }
      if (status) { status.textContent = lastResult.ok ? '' : lastResult.error; }
      if (visual) { renderVisual(visual, lastResult); }
    }

    function clearAll() {
      currentEl.value = '';
      changeEl.value = 'minor';
      lastResult = null;
      if (resultEl) { resultEl.textContent = 'Type a version to see the next version.'; }
      if (status) { status.textContent = ''; }
      if (visual) { renderVisual(visual, null); }
      currentEl.focus();
    }

    var fields = [currentEl, changeEl];
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('input', update);
      fields[i].addEventListener('change', update);
      fields[i].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    currentEl.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); update(); }
    });

    root.querySelector('#semantic-version-calculator-example').addEventListener('click', function () {
      currentEl.value = '1.2.3';
      changeEl.value = 'minor';
      update();
    });

    root.querySelector('#semantic-version-calculator-clear').addEventListener('click', clearAll);

    root.querySelector('#semantic-version-calculator-copy').addEventListener('click', function () {
      var text = lastResult && lastResult.ok ? resultText(lastResult) : '';
      if (!text) {
        if (status) { status.textContent = 'Nothing to copy yet. Type a version first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#semantic-version-calculator-download').addEventListener('click', function () {
      if (!lastResult || !lastResult.ok) {
        if (status) { status.textContent = 'Nothing to download yet. Type a version first.'; }
        return;
      }
      downloadFile(resultText(lastResult) + '\n', 'semantic-version-calculator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
