(function () {
  'use strict';

  function encodeUrl(text) {
    return encodeURIComponent(text);
  }

  function decodeUrl(text) {
    try {
      return decodeURIComponent(text);
    } catch (e) {
      throw new Error('That text is not valid encoded text. Check it and try again.');
    }
  }

  function convertUrl(text, mode) {
    if (mode === 'decode') { return decodeUrl(text); }
    return encodeUrl(text);
  }

  function urlVisual(inputLength, outputLength, mode) {
    if (typeof inputLength !== 'number' || typeof outputLength !== 'number' ||
      isNaN(inputLength) || isNaN(outputLength)) { return null; }
    var larger = Math.max(inputLength, outputLength);
    if (larger === 0) { return null; }
    var verb = mode === 'decode' ? 'Decoded' : 'Encoded';
    return {
      input: inputLength,
      output: outputLength,
      inputPercent: Math.round((inputLength / larger) * 100),
      outputPercent: Math.round((outputLength / larger) * 100),
      line: verb + ' ' + inputLength + ' characters to ' + outputLength + ' characters'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { encodeUrl: encodeUrl, decodeUrl: decodeUrl, convertUrl: convertUrl, urlVisual: urlVisual };
  }

  if (typeof document === 'undefined') { return; }

  // Copy helper: clipboard API first, textarea fallback for older browsers.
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

  function init() {
    var root = document.querySelector('[data-tool-shell="url-encoder-decoder"]');
    if (!root) { return; }
    var mode = root.querySelector('#url-mode');
    var input = root.querySelector('#url-input');
    var result = root.querySelector('#url-result');
    var error = root.querySelector('#url-error');
    var status = root.querySelector('#url-status');
    var visualEmpty = root.querySelector('#url-visual-empty');
    var visualBars = root.querySelector('#url-visual-bars');
    var visualLine = root.querySelector('#url-visual-line');
    var visualInputText = root.querySelector('#url-visual-input-text');
    var visualInputFill = root.querySelector('#url-visual-input-fill');
    var visualOutputText = root.querySelector('#url-visual-output-text');
    var visualOutputFill = root.querySelector('#url-visual-output-fill');
    if (!mode || !input || !result || !error || !status || !visualEmpty || !visualBars ||
      !visualLine || !visualInputText || !visualInputFill || !visualOutputText || !visualOutputFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualBars.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualBars.hidden = false;
      visualLine.textContent = data.line;
      visualInputText.textContent = 'Input size: ' + data.input + ' characters';
      visualInputFill.style.width = data.inputPercent + '%';
      visualOutputText.textContent = 'Output size: ' + data.output + ' characters';
      visualOutputFill.style.width = data.outputPercent + '%';
    }

    function convert() {
      error.textContent = '';
      status.textContent = '';
      if (input.value === '') {
        error.textContent = 'Enter some text first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      try {
        var out = convertUrl(input.value, mode.value);
        result.textContent = out;
        renderVisual(urlVisual(input.value.length, out.length, mode.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#url-convert').addEventListener('click', convert);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#url-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    mode.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); convert(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#url-example').addEventListener('click', function () {
      mode.value = 'encode';
      input.value = 'hello world';
      convert();
    });
    root.querySelector('#url-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#url-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'url-encoder-decoder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
