(function () {
  'use strict';

  function formatNumber(num) {
    if (num === Math.floor(num)) { return String(num); }
    return String(Math.round(num * 10000) / 10000);
  }

  // Domain and range for one preset function with shift a. The square
  // preset is (x - a) squared, and the absolute preset is the absolute
  // value of (x - a). Each answer gives plain words and interval form.
  function domainRange(preset, a) {
    if (typeof a !== 'number' || isNaN(a) || !isFinite(a)) {
      throw new Error('Enter a number for a.');
    }
    var aText = formatNumber(a);
    if (preset === 'sqrt') {
      return {
        preset: preset, a: a,
        domainWords: 'x is ' + aText + ' or more',
        domainInterval: '[' + aText + ', infinity)',
        rangeWords: 'y is 0 or more',
        rangeInterval: '[0, infinity)'
      };
    }
    if (preset === 'reciprocal') {
      return {
        preset: preset, a: a,
        domainWords: 'x can be any number except ' + aText,
        domainInterval: '(-infinity, ' + aText + ') union (' + aText + ', infinity)',
        rangeWords: 'y can be any number except 0',
        rangeInterval: '(-infinity, 0) union (0, infinity)'
      };
    }
    if (preset === 'log') {
      return {
        preset: preset, a: a,
        domainWords: 'x is more than ' + aText,
        domainInterval: '(' + aText + ', infinity)',
        rangeWords: 'y can be any real number',
        rangeInterval: '(-infinity, infinity)'
      };
    }
    if (preset === 'square') {
      return {
        preset: preset, a: a,
        domainWords: 'x can be any real number',
        domainInterval: '(-infinity, infinity)',
        rangeWords: 'y is 0 or more',
        rangeInterval: '[0, infinity)'
      };
    }
    if (preset === 'absolute') {
      return {
        preset: preset, a: a,
        domainWords: 'x can be any real number',
        domainInterval: '(-infinity, infinity)',
        rangeWords: 'y is 0 or more',
        rangeInterval: '[0, infinity)'
      };
    }
    if (preset === 'reciprocal-sqrt') {
      return {
        preset: preset, a: a,
        domainWords: 'x is more than ' + aText,
        domainInterval: '(' + aText + ', infinity)',
        rangeWords: 'y is more than 0',
        rangeInterval: '(0, infinity)'
      };
    }
    throw new Error('Pick a function from the list.');
  }

  function functionLabel(preset) {
    if (preset === 'sqrt') { return 'square root of (x - a)'; }
    if (preset === 'reciprocal') { return '1 divided by (x - a)'; }
    if (preset === 'log') { return 'natural log of (x - a)'; }
    if (preset === 'square') { return '(x - a) squared'; }
    if (preset === 'absolute') { return 'absolute value of (x - a)'; }
    if (preset === 'reciprocal-sqrt') { return '1 divided by square root of (x - a)'; }
    return 'function';
  }

  function resultText(preset, a) {
    var out = domainRange(preset, a);
    return 'For f(x) = ' + functionLabel(preset) + ' with a = ' + formatNumber(a) + ': domain: ' + out.domainWords + ', ' + out.domainInterval + '. Range: ' + out.rangeWords + ', ' + out.rangeInterval + '.';
  }

  function domainRangeVisual(preset, a) {
    var out;
    try { out = domainRange(preset, a); } catch (e) { return null; }
    var bars = [
      { label: 'Domain: ' + out.domainWords, value: 1, width: 100 },
      { label: 'Range: ' + out.rangeWords, value: 1, width: 100 }
    ];
    var text = 'For f(x) = ' + functionLabel(preset) + ' with a = ' + formatNumber(a) + '. Domain ' + out.domainInterval + '. Range ' + out.rangeInterval + '.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { domainRange: domainRange, functionLabel: functionLabel, resultText: resultText, domainRangeVisual: domainRangeVisual };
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
    var root = document.querySelector('[data-tool-shell="function-domain-range-analyzer"]');
    if (!root) { return; }
    var functionInput = root.querySelector('#dr-function');
    var aInput = root.querySelector('#dr-a');
    var result = root.querySelector('#dr-result');
    var error = root.querySelector('#dr-error');
    var status = root.querySelector('#dr-status');
    var visualEmpty = root.querySelector('#dr-visual-empty');
    var visualContent = root.querySelector('#dr-visual-content');
    var visualText = root.querySelector('#dr-visual-text');
    var visualBars = root.querySelector('#dr-visual-bars');
    if (!functionInput || !aInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'dr-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'dr-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '') {
        error.textContent = 'Enter a value for a first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var a = Number(aInput.value);
      var text;
      try { text = resultText(functionInput.value, a); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(domainRangeVisual(functionInput.value, a));
    }

    function clearAll() {
      aInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      aInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(functionInput);
    bindKeys(aInput);

    root.querySelector('#dr-calculate').addEventListener('click', calculateNow);
    root.querySelector('#dr-clear').addEventListener('click', clearAll);
    root.querySelector('#dr-example').addEventListener('click', function () {
      functionInput.value = 'sqrt';
      aInput.value = '2';
      calculateNow();
    });
    root.querySelector('#dr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'function-domain-range-analyzer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
