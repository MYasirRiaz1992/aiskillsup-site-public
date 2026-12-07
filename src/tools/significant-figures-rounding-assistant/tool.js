(function () {
  'use strict';

  function checkNumber(value) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number first.');
    }
    var num = Number(String(value).trim());
    if (isNaN(num) || !isFinite(num)) {
      throw new Error('The value must be a number.');
    }
    return num;
  }

  function checkPlaces(value, name, max) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter how many ' + name + ' you want.');
    }
    var n = Number(value);
    if (isNaN(n) || !isFinite(n) || Math.floor(n) !== n) {
      throw new Error('The count of ' + name + ' must be a whole number.');
    }
    if (n < 1 || n > max) {
      throw new Error('The count of ' + name + ' must be between 1 and ' + max + '.');
    }
    return n;
  }

  function countSigFigs(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter a number first.');
    }
    var raw = text.trim();
    if (raw.charAt(0) === '-' || raw.charAt(0) === '+') { raw = raw.slice(1); }
    var num = Number(raw);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error('The value must be a number.');
    }
    if (num === 0) { return 1; }
    var hasDot = raw.indexOf('.') !== -1;
    var digits = raw.replace('.', '').replace(/^0+/, '');
    if (hasDot) {
      return digits.length;
    }
    digits = digits.replace(/0+$/, '');
    return digits.length;
  }

  function roundSigFigs(value, sig) {
    var num = checkNumber(value);
    var s = checkPlaces(sig, 'significant figures', 15);
    if (num === 0) { return '0'; }
    var rounded = Number(num.toPrecision(s));
    return String(rounded);
  }

  function roundDecimalPlaces(value, places) {
    var num = checkNumber(value);
    var dp = checkPlaces(places, 'decimal places', 10);
    var factor = Math.pow(10, dp);
    var rounded = Math.round(num * factor) / factor;
    if (rounded === 0) { rounded = 0; }
    return rounded.toFixed(dp);
  }

  function sigFigResult(numberText, mode, places) {
    var num = checkNumber(numberText);
    var count = countSigFigs(String(numberText).trim());
    var rounded;
    var label;
    if (mode === 'decimals') {
      rounded = roundDecimalPlaces(numberText, places);
      label = 'decimal places';
    } else if (mode === 'sigfigs') {
      rounded = roundSigFigs(numberText, places);
      label = 'significant figures';
    } else {
      throw new Error('Choose what to round to first.');
    }
    return { number: num, count: count, rounded: rounded, label: label, places: Number(places) };
  }

  function sigFigResultText(numberText, mode, places) {
    var data = sigFigResult(numberText, mode, places);
    return String(data.number) + ' has ' + data.count + ' significant figures. Rounded to ' + data.places + ' ' + data.label + ', it is ' + data.rounded + '.';
  }

  function sigFigVisual(numberText, mode, places) {
    var data;
    try { data = sigFigResult(numberText, mode, places); } catch (e) { return null; }
    var original = Math.abs(data.number);
    var roundedNum = Math.abs(Number(data.rounded));
    var maxAbs = original > roundedNum ? original : roundedNum;
    var bars = [
      { label: 'Original: ' + data.number, value: original, width: maxAbs === 0 ? 0 : original / maxAbs * 100 },
      { label: 'Rounded: ' + data.rounded, value: roundedNum, width: maxAbs === 0 ? 0 : roundedNum / maxAbs * 100 }
    ];
    return { bars: bars, text: 'Original: ' + data.number + ' (' + data.count + ' significant figures). Rounded: ' + data.rounded + '.' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countSigFigs: countSigFigs, roundSigFigs: roundSigFigs, roundDecimalPlaces: roundDecimalPlaces, sigFigResult: sigFigResult, sigFigResultText: sigFigResultText, sigFigVisual: sigFigVisual };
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
    var root = document.querySelector('[data-tool-shell="significant-figures-rounding-assistant"]');
    if (!root) { return; }
    var numberInput = root.querySelector('#sf-number');
    var modeInput = root.querySelector('#sf-mode');
    var placesInput = root.querySelector('#sf-places');
    var result = root.querySelector('#sf-result');
    var error = root.querySelector('#sf-error');
    var status = root.querySelector('#sf-status');
    var visualEmpty = root.querySelector('#sf-visual-empty');
    var visualContent = root.querySelector('#sf-visual-content');
    var visualText = root.querySelector('#sf-visual-text');
    var visualBars = root.querySelector('#sf-visual-bars');
    if (!numberInput || !modeInput || !placesInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'sf-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'sf-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        text = sigFigResultText(numberInput.value, modeInput.value, placesInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(sigFigVisual(numberInput.value, modeInput.value, placesInput.value));
    }

    function clearAll() {
      numberInput.value = '';
      modeInput.value = 'sigfigs';
      placesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      numberInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [numberInput, modeInput, placesInput].forEach(bindKeys);

    root.querySelector('#sf-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sf-clear').addEventListener('click', clearAll);
    root.querySelector('#sf-example').addEventListener('click', function () {
      numberInput.value = '3.14159';
      modeInput.value = 'sigfigs';
      placesInput.value = '3';
      calculateNow();
    });
    root.querySelector('#sf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'significant-figures-rounding-assistant-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
