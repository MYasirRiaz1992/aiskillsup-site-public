(function () {
  'use strict';

  function isValidHex(value) {
    return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value);
  }

  function normalizeHex(value) {
    if (!isValidHex(value)) { return null; }
    return value.toUpperCase();
  }

  function isValidDirection(value) {
    return value === '90deg' || value === '180deg' || value === '45deg' || value === '135deg';
  }

  function buildGradientCss(firstHex, secondHex, direction) {
    var first = normalizeHex(firstHex);
    var second = normalizeHex(secondHex);
    var dir = isValidDirection(direction) ? direction : '90deg';
    if (!first || !second) { return null; }
    return 'background: linear-gradient(' + dir + ', ' + first + ', ' + second + ');\n-webkit-background-clip: text;\nbackground-clip: text;\ncolor: transparent;';
  }

  function gradientSummary(firstHex, secondHex, direction) {
    return 'Gradient text from ' + normalizeHex(firstHex) + ' to ' + normalizeHex(secondHex) + ' at ' + direction + '. Copy the CSS below and use it on your own text.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isValidHex: isValidHex, normalizeHex: normalizeHex, isValidDirection: isValidDirection, buildGradientCss: buildGradientCss, gradientSummary: gradientSummary };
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
    var root = document.querySelector('[data-tool-shell="gradient-text-generator"]');
    if (!root) { return; }
    var firstInput = root.querySelector('#gradient-text-generator-first');
    var secondInput = root.querySelector('#gradient-text-generator-second');
    var directionInput = root.querySelector('#gradient-text-generator-direction');
    var textInput = root.querySelector('#gradient-text-generator-text');
    var result = root.querySelector('#gradient-text-generator-result');
    var error = root.querySelector('#gradient-text-generator-error');
    var status = root.querySelector('#gradient-text-generator-status');
    var preview = root.querySelector('#gradient-text-generator-preview');
    if (!firstInput || !secondInput || !directionInput || !textInput || !result || !error || !status || !preview) { return; }

    var lastCss = '';

    function applyPreview(firstHex, secondHex, direction) {
      var sample = textInput.value.trim() === '' ? 'Gradient text' : textInput.value;
      preview.textContent = sample;
      preview.style.background = 'linear-gradient(' + direction + ', ' + firstHex + ', ' + secondHex + ')';
      preview.style.webkitBackgroundClip = 'text';
      preview.style.backgroundClip = 'text';
      preview.style.color = 'transparent';
    }

    function generateNow() {
      error.textContent = '';
      status.textContent = '';
      var firstHex = firstInput.value;
      var secondHex = secondInput.value;
      var direction = directionInput.value;
      if (!isValidHex(firstHex) || !isValidHex(secondHex)) {
        error.textContent = 'Pick two valid colours first.';
        result.textContent = '';
        return;
      }
      var css = buildGradientCss(firstHex, secondHex, direction);
      if (!css) {
        error.textContent = 'That gradient could not be built. Pick two colours and try again.';
        return;
      }
      lastCss = css;
      result.textContent = gradientSummary(firstHex, secondHex, direction) + '\n' + css;
      applyPreview(normalizeHex(firstHex), normalizeHex(secondHex), direction);
    }

    function clearAll() {
      firstInput.value = '#ff0000';
      secondInput.value = '#0000ff';
      directionInput.value = '90deg';
      textInput.value = 'Gradient text';
      lastCss = '';
      result.textContent = 'Pick two colours and press Generate gradient text.';
      error.textContent = '';
      status.textContent = '';
      preview.textContent = 'Gradient text';
      preview.style.background = '';
      preview.style.webkitBackgroundClip = '';
      preview.style.backgroundClip = '';
      preview.style.color = '';
      firstInput.focus();
    }

    root.querySelector('#gradient-text-generator-generate').addEventListener('click', generateNow);
    root.querySelector('#gradient-text-generator-clear').addEventListener('click', clearAll);
    root.querySelector('#gradient-text-generator-example').addEventListener('click', function () {
      firstInput.value = '#ff0000';
      secondInput.value = '#0000ff';
      directionInput.value = '90deg';
      textInput.value = 'Gradient text';
      generateNow();
    });
    root.querySelector('#gradient-text-generator-copy').addEventListener('click', function () {
      if (lastCss === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastCss, status, 'Result copied.');
    });
    root.querySelector('#gradient-text-generator-download').addEventListener('click', function () {
      if (lastCss === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastCss + '\n', 'gradient-text-generator-result.css');
      status.textContent = 'Result downloaded.';
    });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
