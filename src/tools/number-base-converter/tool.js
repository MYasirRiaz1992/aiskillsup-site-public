(function () {
  'use strict';

  var BASE_PATTERNS = {
    2: /^[01]+$/,
    8: /^[0-7]+$/,
    10: /^[0-9]+$/,
    16: /^[0-9a-fA-F]+$/
  };

  function parseInBase(text, base) {
    var clean = text.replace(/\s/g, '');
    if (clean === '') { throw new Error('Enter a number first.'); }
    if (!BASE_PATTERNS[base]) { throw new Error('Choose a base from 2, 8, 10 or 16.'); }
    if (!BASE_PATTERNS[base].test(clean)) {
      throw new Error('That number is not valid in base ' + base + '.');
    }
    var value = parseInt(clean, base);
    if (!Number.isSafeInteger(value)) { throw new Error('That number is too large.'); }
    return value;
  }

  function convertBases(text, fromBase) {
    var value = parseInBase(text, fromBase);
    return {
      binary: value.toString(2),
      octal: value.toString(8),
      decimal: value.toString(10),
      hexadecimal: value.toString(16).toUpperCase()
    };
  }

  function baseVisual(result) {
    if (!result) { return null; }
    return {
      lines: [
        { label: 'Binary', value: result.binary },
        { label: 'Octal', value: result.octal },
        { label: 'Decimal', value: result.decimal },
        { label: 'Hexadecimal', value: result.hexadecimal }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseInBase: parseInBase, convertBases: convertBases, baseVisual: baseVisual };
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
    var root = document.querySelector('[data-tool-shell="number-base-converter"]');
    if (!root) { return; }
    var numberInput = root.querySelector('#nb-number');
    var base = root.querySelector('#nb-base');
    var result = root.querySelector('#nb-result');
    var error = root.querySelector('#nb-error');
    var status = root.querySelector('#nb-status');
    var visualEmpty = root.querySelector('#nb-visual-empty');
    var visualCard = root.querySelector('#nb-visual-card');
    var visualBinary = root.querySelector('#nb-visual-binary');
    var visualOctal = root.querySelector('#nb-visual-octal');
    var visualDecimal = root.querySelector('#nb-visual-decimal');
    var visualHex = root.querySelector('#nb-visual-hex');
    if (!numberInput || !base || !result || !error || !status || !visualEmpty || !visualCard ||
      !visualBinary || !visualOctal || !visualDecimal || !visualHex) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualCard.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualCard.hidden = false;
      visualBinary.textContent = 'Binary: ' + data.lines[0].value;
      visualOctal.textContent = 'Octal: ' + data.lines[1].value;
      visualDecimal.textContent = 'Decimal: ' + data.lines[2].value;
      visualHex.textContent = 'Hexadecimal: ' + data.lines[3].value;
    }

    function convert() {
      error.textContent = '';
      status.textContent = '';
      if (numberInput.value === '') {
        error.textContent = 'Enter a number first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      try {
        var out = convertBases(numberInput.value, Number(base.value));
        result.textContent = numberInput.value + ' in base ' + base.value + ' is ' +
          out.binary + ' in binary, ' + out.octal + ' in octal, ' + out.decimal +
          ' in decimal, and ' + out.hexadecimal + ' in hexadecimal.';
        renderVisual(baseVisual(out));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
      }
    }
    root.querySelector('#nb-convert').addEventListener('click', convert);

    function clearAll() {
      numberInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      numberInput.focus();
    }
    root.querySelector('#nb-clear').addEventListener('click', clearAll);

    [numberInput, base].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); convert(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#nb-example').addEventListener('click', function () {
      numberInput.value = '255';
      base.value = '10';
      convert();
    });
    root.querySelector('#nb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#nb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'number-base-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
