(function () {
  'use strict';

  var ROMAN_TABLE = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];

  var ROMAN_VALUES = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

  function decimalToRoman(num) {
    if (!isFinite(num) || Math.floor(num) !== num || num < 1 || num > 3999) {
      throw new Error('Enter a whole decimal number from 1 to 3999.');
    }
    var out = '';
    var rest = num;
    for (var i = 0; i < ROMAN_TABLE.length; i++) {
      while (rest >= ROMAN_TABLE[i][0]) {
        out = out + ROMAN_TABLE[i][1];
        rest = rest - ROMAN_TABLE[i][0];
      }
    }
    return out;
  }

  function romanToDecimal(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter a Roman numeral.');
    }
    var clean = text.trim().toUpperCase();
    if (!/^[IVXLCDM]+$/.test(clean)) {
      throw new Error('A Roman numeral uses only the letters I, V, X, L, C, D and M.');
    }
    var total = 0;
    for (var i = 0; i < clean.length; i++) {
      var cur = ROMAN_VALUES[clean[i]];
      var next = i + 1 < clean.length ? ROMAN_VALUES[clean[i + 1]] : 0;
      if (next > cur) { total = total - cur; } else { total = total + cur; }
    }
    if (total < 1 || total > 3999 || decimalToRoman(total) !== clean) {
      throw new Error('That is not a valid Roman numeral from 1 to 3999.');
    }
    return total;
  }

  function convertBase(value, fromBase, toBase) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error('Enter a number to convert.');
    }
    var clean = value.trim();
    var parsed = parseInt(clean, fromBase);
    if (isNaN(parsed)) {
      throw new Error('That number is not valid in the chosen base.');
    }
    if (parsed < 0) { throw new Error('Enter a number at zero or above.'); }
    return parsed.toString(toBase).toUpperCase();
  }

  function convertAllBases(value, fromBase) {
    var parsed = parseInt(String(value).trim(), fromBase);
    if (isNaN(parsed) || parsed < 0) {
      throw new Error('Enter a valid number at zero or above.');
    }
    return {
      binary: parsed.toString(2),
      octal: parsed.toString(8),
      decimal: String(parsed),
      hexadecimal: parsed.toString(16).toUpperCase()
    };
  }

  function romanBaseText(mode, decimalValue, romanValue, baseValue, fromBase, toBase) {
    if (mode === 'dec-roman') {
      var num = Number(decimalValue);
      if (decimalValue === '' || decimalValue === null || decimalValue === undefined || isNaN(num)) {
        throw new Error('Enter a decimal number from 1 to 3999.');
      }
      return num + ' in Roman numerals is ' + decimalToRoman(num) + '.';
    }
    if (mode === 'roman-dec') {
      var dec = romanToDecimal(romanValue);
      return String(romanValue).trim().toUpperCase() + ' in decimal is ' + dec + '.';
    }
    if (mode === 'base') {
      var all = convertAllBases(baseValue, Number(fromBase));
      var target = convertBase(baseValue, Number(fromBase), Number(toBase));
      return 'Binary ' + all.binary + ', octal ' + all.octal + ', decimal ' + all.decimal + ', hexadecimal ' + all.hexadecimal + '. Converted value: ' + target + '.';
    }
    throw new Error('Choose a conversion first.');
  }

  function romanBaseVisual(mode, decimalValue, romanValue, baseValue, fromBase, toBase) {
    var text = '';
    var value = 0;
    try {
      if (mode === 'dec-roman') {
        value = Number(decimalValue);
        text = decimalToRoman(value);
      } else if (mode === 'roman-dec') {
        value = romanToDecimal(romanValue);
        text = String(value);
      } else {
        var all = convertAllBases(baseValue, Number(fromBase));
        value = Number(all.decimal);
        text = 'Binary ' + all.binary + ', decimal ' + all.decimal + ', hex ' + all.hexadecimal + '.';
      }
    } catch (e) { return null; }
    var width = value === 0 ? 0 : Math.min(100, Math.max(5, Math.log10(value + 1) / 4 * 100));
    return { bars: [{ label: text, value: value, width: width }], text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { decimalToRoman: decimalToRoman, romanToDecimal: romanToDecimal, convertBase: convertBase, convertAllBases: convertAllBases, romanBaseText: romanBaseText, romanBaseVisual: romanBaseVisual };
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
    var root = document.querySelector('[data-tool-shell="roman-numerals-base-converter"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#rb-mode');
    var decimalInput = root.querySelector('#rb-decimal');
    var romanInput = root.querySelector('#rb-roman');
    var valueInput = root.querySelector('#rb-value');
    var fromInput = root.querySelector('#rb-from');
    var toInput = root.querySelector('#rb-to');
    var result = root.querySelector('#rb-result');
    var error = root.querySelector('#rb-error');
    var status = root.querySelector('#rb-status');
    var visualEmpty = root.querySelector('#rb-visual-empty');
    var visualContent = root.querySelector('#rb-visual-content');
    var visualText = root.querySelector('#rb-visual-text');
    var visualBars = root.querySelector('#rb-visual-bars');
    if (!modeInput || !decimalInput || !romanInput || !valueInput || !fromInput || !toInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'rb-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'rb-visual-fill');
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
        text = romanBaseText(modeInput.value, decimalInput.value, romanInput.value, valueInput.value, fromInput.value, toInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(romanBaseVisual(modeInput.value, decimalInput.value, romanInput.value, valueInput.value, fromInput.value, toInput.value));
    }

    function clearAll() {
      modeInput.value = 'dec-roman';
      decimalInput.value = '';
      romanInput.value = '';
      valueInput.value = '';
      fromInput.value = '10';
      toInput.value = '2';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      decimalInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [modeInput, decimalInput, romanInput, valueInput, fromInput, toInput].forEach(bindKeys);

    root.querySelector('#rb-calculate').addEventListener('click', calculateNow);
    root.querySelector('#rb-clear').addEventListener('click', clearAll);
    root.querySelector('#rb-example').addEventListener('click', function () {
      modeInput.value = 'dec-roman';
      decimalInput.value = '2026';
      romanInput.value = '';
      valueInput.value = '';
      calculateNow();
    });
    root.querySelector('#rb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'roman-numerals-base-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
