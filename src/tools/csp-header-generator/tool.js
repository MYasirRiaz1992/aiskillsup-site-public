(function () {
  'use strict';

  function buildCspHeader(directives, upgradeText, extraText) {
    var parts = [];
    var names = ['default-src', 'script-src', 'style-src', 'img-src', 'font-src', 'connect-src', 'object-src'];
    var i;
    var name;
    var text;
    if (typeof directives !== 'object' || directives === null) {
      throw new Error('Choose at least one directive first.');
    }
    for (i = 0; i < names.length; i = i + 1) {
      name = names[i];
      text = directives[name];
      if (typeof text === 'string' && text.trim() !== '') {
        parts.push(name + ' ' + text.trim());
      }
    }
    if (upgradeText === true) { parts.push('upgrade-insecure-requests'); }
    if (typeof extraText === 'string' && extraText.trim() !== '') {
      parts.push(extraText.trim());
    }
    if (parts.length === 0) { throw new Error('Choose at least one directive first.'); }
    return 'Content-Security-Policy: ' + parts.join('; ');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildCspHeader: buildCspHeader };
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
    var root = document.querySelector('[data-tool-shell="csp-header-generator"]');
    if (!root) { return; }
    var defaultInput = root.querySelector('#csp-default');
    var scriptInput = root.querySelector('#csp-script');
    var styleInput = root.querySelector('#csp-style');
    var imgInput = root.querySelector('#csp-img');
    var fontInput = root.querySelector('#csp-font');
    var connectInput = root.querySelector('#csp-connect');
    var objectInput = root.querySelector('#csp-object');
    var upgradeInput = root.querySelector('#csp-upgrade');
    var extraInput = root.querySelector('#csp-extra');
    var result = root.querySelector('#csp-result');
    var error = root.querySelector('#csp-error');
    var status = root.querySelector('#csp-status');
    if (!defaultInput || !scriptInput || !styleInput || !imgInput || !fontInput || !connectInput || !objectInput || !upgradeInput || !extraInput || !result || !error || !status) { return; }

    function generateNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        result.textContent = buildCspHeader({
          'default-src': defaultInput.value,
          'script-src': scriptInput.value,
          'style-src': styleInput.value,
          'img-src': imgInput.value,
          'font-src': fontInput.value,
          'connect-src': connectInput.value,
          'object-src': objectInput.value
        }, upgradeInput.checked, extraInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    function clearAll() {
      defaultInput.value = "'self'";
      scriptInput.value = "'self'";
      styleInput.value = "'self'";
      imgInput.value = "'self'";
      fontInput.value = "'self'";
      connectInput.value = "'self'";
      objectInput.value = "'none'";
      upgradeInput.checked = false;
      extraInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      defaultInput.focus();
    }

    [defaultInput, scriptInput, styleInput, imgInput, fontInput, connectInput, objectInput, upgradeInput, extraInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#csp-generate').addEventListener('click', generateNow);
    root.querySelector('#csp-clear').addEventListener('click', clearAll);
    root.querySelector('#csp-example').addEventListener('click', function () {
      defaultInput.value = "'self'";
      scriptInput.value = "'self'";
      styleInput.value = "'self'";
      imgInput.value = "'self'";
      fontInput.value = "'self'";
      connectInput.value = "'self'";
      objectInput.value = "'none'";
      upgradeInput.checked = false;
      extraInput.value = '';
      generateNow();
    });
    root.querySelector('#csp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#csp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'csp-header-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
