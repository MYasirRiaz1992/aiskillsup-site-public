(function () {
  'use strict';

  var PHI = 1.6180339887;

  function round2(value) {
    return Math.round(value * 100) / 100;
  }

  function parseSide(text) {
    if (typeof text !== 'string' && typeof text !== 'number') { return null; }
    var value = Number(text);
    if (isNaN(value) || !isFinite(value)) { return null; }
    if (value <= 0) { return null; }
    return value;
  }

  function longFromShort(shortSide) {
    var short = parseSide(shortSide);
    if (short === null) { return null; }
    return round2(short * PHI);
  }

  function shortFromLong(longSide) {
    var long = parseSide(longSide);
    if (long === null) { return null; }
    return round2(long / PHI);
  }

  function goldenSummary(mode, inputValue, answer) {
    if (mode === 'long') {
      return 'Long side ' + inputValue + ' gives short side ' + answer.toFixed(2) + '. The golden ratio is ' + PHI + '.';
    }
    return 'Short side ' + inputValue + ' gives long side ' + answer.toFixed(2) + '. The golden ratio is ' + PHI + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PHI: PHI, round2: round2, parseSide: parseSide, longFromShort: longFromShort, shortFromLong: shortFromLong, goldenSummary: goldenSummary };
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
    var root = document.querySelector('[data-tool-shell="golden-ratio-calculator"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#golden-ratio-calculator-mode');
    var valueInput = root.querySelector('#golden-ratio-calculator-value');
    var result = root.querySelector('#golden-ratio-calculator-result');
    var error = root.querySelector('#golden-ratio-calculator-error');
    var status = root.querySelector('#golden-ratio-calculator-status');
    if (!modeInput || !valueInput || !result || !error || !status) { return; }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var side = parseSide(valueInput.value);
      if (side === null) {
        error.textContent = 'Enter a number above zero.';
        result.textContent = '';
        return;
      }
      var answer;
      if (modeInput.value === 'long') {
        answer = shortFromLong(side);
      } else {
        answer = longFromShort(side);
      }
      if (answer === null) {
        error.textContent = 'Enter a number above zero.';
        result.textContent = '';
        return;
      }
      result.textContent = goldenSummary(modeInput.value, side, answer);
    }

    function clearAll() {
      modeInput.value = 'short';
      valueInput.value = '';
      result.textContent = 'Type a side length and press Calculate golden ratio.';
      error.textContent = '';
      status.textContent = '';
      valueInput.focus();
    }

    valueInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter') { calculateNow(); }
    });

    root.querySelector('#golden-ratio-calculator-calculate').addEventListener('click', calculateNow);
    root.querySelector('#golden-ratio-calculator-clear').addEventListener('click', clearAll);
    root.querySelector('#golden-ratio-calculator-example').addEventListener('click', function () {
      modeInput.value = 'short';
      valueInput.value = '100';
      calculateNow();
    });
    root.querySelector('#golden-ratio-calculator-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#golden-ratio-calculator-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'golden-ratio-calculator-result.txt');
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
