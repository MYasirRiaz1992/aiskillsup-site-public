(function () {
  'use strict';

  function buildContainerQuery(name, minWidth, rules) {
    if (typeof name !== 'string' || name.trim() === '') { throw new Error('Enter a container name, for example card.'); }
    var cleanName = name.trim();
    if (!/^[A-Za-z][A-Za-z0-9_-]*$/.test(cleanName)) { throw new Error('Use a container name that starts with a letter and has only letters, numbers, hyphens and underscores.'); }
    if (typeof minWidth !== 'number' || isNaN(minWidth) || minWidth <= 0) { throw new Error('Enter a minimum width above zero.'); }
    var ruleText = typeof rules === 'string' ? rules.trim() : '';
    var lines = ruleText === '' ? ['font-size: 1.25rem;'] : ruleText.split('\n').map(function (line) { return line.trim(); }).filter(function (line) { return line !== ''; });
    var body = lines.map(function (line) { return '  ' + line; }).join('\n');
    return '@container ' + cleanName + ' (min-width: ' + minWidth + 'px) {\n' + body + '\n}';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildContainerQuery: buildContainerQuery };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="css-container-query-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#cq-name');
    var widthInput = root.querySelector('#cq-width');
    var rulesInput = root.querySelector('#cq-rules');
    var result = root.querySelector('#cq-result');
    var error = root.querySelector('#cq-error');
    var status = root.querySelector('#cq-status');
    if (!nameInput || !widthInput || !rulesInput || !result || !error || !status) { return; }

    function buildNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        result.textContent = buildContainerQuery(nameInput.value, Number(widthInput.value), rulesInput.value);
      } catch (e) {
        result.textContent = '';
        error.textContent = e.message;
      }
    }

    function clearAll() {
      nameInput.value = 'card';
      widthInput.value = '400';
      rulesInput.value = 'font-size: 1.25rem;';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      nameInput.focus();
    }

    nameInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cq-build').addEventListener('click', buildNow);
    root.querySelector('#cq-clear').addEventListener('click', clearAll);
    root.querySelector('#cq-example').addEventListener('click', function () {
      nameInput.value = 'card';
      widthInput.value = '400';
      rulesInput.value = 'font-size: 1.25rem;';
      buildNow();
    });
    root.querySelector('#cq-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cq-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'css-container-query-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
