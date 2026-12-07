(function () {
  'use strict';

  var ABOVE = ['\u0300', '\u0301', '\u0302', '\u0303', '\u0304', '\u0305', '\u0306', '\u0307', '\u0308', '\u030A', '\u030B', '\u030C', '\u0313', '\u0314', '\u0315'];
  var BELOW = ['\u0316', '\u0317', '\u0318', '\u0319', '\u031A', '\u031B', '\u031C', '\u031D', '\u031E', '\u031F', '\u0320', '\u0321', '\u0322', '\u0323', '\u0324', '\u0325', '\u0326', '\u0327', '\u0328', '\u0329'];
  var THROUGH = ['\u0334', '\u0335', '\u0336', '\u0337', '\u0338'];

  function glitchText(text, seed) {
    if (typeof text !== 'string') { throw new Error('Enter some text first.'); }
    var state = (typeof seed === 'number' && isFinite(seed) ? seed : 42) >>> 0;
    function nextNum() {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 4294967296;
    }
    var out = '';
    var i;
    for (i = 0; i < text.length; i = i + 1) {
      out += text[i];
      out += ABOVE[Math.floor(nextNum() * ABOVE.length)];
      out += BELOW[Math.floor(nextNum() * BELOW.length)];
      if (nextNum() < 0.5) {
        out += THROUGH[Math.floor(nextNum() * THROUGH.length)];
      }
    }
    return out;
  }

  function stripMarks(text) {
    return String(text).replace(/[\u0300-\u036F]/g, '');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { glitchText: glitchText, stripMarks: stripMarks };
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
    var root = document.querySelector('[data-tool-shell="glitch-text-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#gl-input');
    var seedInput = root.querySelector('#gl-seed');
    var result = root.querySelector('#gl-result');
    var error = root.querySelector('#gl-error');
    var status = root.querySelector('#gl-status');
    if (!input || !seedInput || !result || !error || !status) { return; }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      if (input.value.trim() === '') {
        error.textContent = 'Type some text first.';
        result.textContent = '';
        return;
      }
      var seedNum = Number(seedInput.value);
      if (seedInput.value.trim() === '' || isNaN(seedNum)) { seedNum = 42; }
      result.textContent = glitchText(input.value, seedNum);
    }

    function clearAll() {
      input.value = '';
      seedInput.value = '42';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gl-convert').addEventListener('click', convertNow);
    root.querySelector('#gl-clear').addEventListener('click', clearAll);
    root.querySelector('#gl-example').addEventListener('click', function () {
      input.value = 'Hi';
      seedInput.value = '42';
      convertNow();
    });
    root.querySelector('#gl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'glitch-text-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
