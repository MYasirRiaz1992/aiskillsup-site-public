(function () {
  'use strict';

  function formatNumber(num) {
    if (num === Math.round(num)) { return String(Math.round(num)); }
    return String(Math.round(num * 10000) / 10000);
  }

  function factorial(n) {
    var out = 1;
    for (var i = 2; i <= n; i++) { out = out * i; }
    return out;
  }

  function sMinusA(a) {
    if (a === 0) { return 's'; }
    if (a > 0) { return 's - ' + formatNumber(a); }
    return 's + ' + formatNumber(-a);
  }

  function aSquared(a) {
    return formatNumber(a * a);
  }

  // Standard Laplace table in both directions. The input and output are
  // plain text pairs, with the value of a or n filled in where needed.
  function laplaceTransform(direction, kind, value) {
    if (direction !== 'laplace' && direction !== 'inverse') {
      throw new Error('Pick a direction first.');
    }
    var a = value;
    if (kind === 'exp' || kind === 'sin' || kind === 'cos') {
      if (typeof a !== 'number' || isNaN(a) || !isFinite(a)) {
        throw new Error('Enter a value for a.');
      }
    }
    if (kind === 'power') {
      if (typeof a !== 'number' || isNaN(a) || !isFinite(a) || a < 0 || a !== Math.round(a)) {
        throw new Error('Enter a whole number n that is 0 or more.');
      }
    }
    var input = '';
    var output = '';
    if (direction === 'laplace') {
      if (kind === 'one') { input = '1'; output = '1 / s'; }
      if (kind === 't') { input = 't'; output = '1 / s^2'; }
      if (kind === 'exp') { input = 'e^(' + formatNumber(a) + 't)'; output = '1 / (' + sMinusA(a) + ')'; }
      if (kind === 'sin') { input = 'sin(' + formatNumber(a) + 't)'; output = formatNumber(a) + ' / (s^2 + ' + aSquared(a) + ')'; }
      if (kind === 'cos') { input = 'cos(' + formatNumber(a) + 't)'; output = 's / (s^2 + ' + aSquared(a) + ')'; }
      if (kind === 'power') { input = 't^' + formatNumber(a); output = formatNumber(factorial(a)) + ' / s^' + formatNumber(a + 1); }
    } else {
      if (kind === 'one') { input = '1 / s'; output = '1'; }
      if (kind === 't') { input = '1 / s^2'; output = 't'; }
      if (kind === 'exp') { input = '1 / (' + sMinusA(a) + ')'; output = 'e^(' + formatNumber(a) + 't)'; }
      if (kind === 'sin') { input = formatNumber(a) + ' / (s^2 + ' + aSquared(a) + ')'; output = 'sin(' + formatNumber(a) + 't)'; }
      if (kind === 'cos') { input = 's / (s^2 + ' + aSquared(a) + ')'; output = 'cos(' + formatNumber(a) + 't)'; }
      if (kind === 'power') { input = formatNumber(factorial(a)) + ' / s^' + formatNumber(a + 1); output = 't^' + formatNumber(a); }
    }
    if (input === '') { throw new Error('Pick a function first.'); }
    return { direction: direction, kind: kind, value: a, input: input, output: output };
  }

  function resultText(direction, kind, value) {
    var out = laplaceTransform(direction, kind, value);
    var word = direction === 'laplace' ? 'Laplace transform of ' : 'Inverse Laplace transform of ';
    return word + out.input + ' is ' + out.output + '.';
  }

  function laplaceVisual(direction, kind, value) {
    var out;
    try { out = laplaceTransform(direction, kind, value); } catch (e) { return null; }
    var bars = [
      { label: 'Input: ' + out.input, value: 1, width: 60 },
      { label: 'Output: ' + out.output, value: 1, width: 100 }
    ];
    return { bars: bars, text: resultText(direction, kind, value) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNumber: formatNumber, factorial: factorial, laplaceTransform: laplaceTransform, resultText: resultText, laplaceVisual: laplaceVisual };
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
    var root = document.querySelector('[data-tool-shell="laplace-inverse-laplace-transform"]');
    if (!root) { return; }
    var directionInput = root.querySelector('#lp-direction');
    var functionInput = root.querySelector('#lp-function');
    var aInput = root.querySelector('#lp-a');
    var result = root.querySelector('#lp-result');
    var error = root.querySelector('#lp-error');
    var status = root.querySelector('#lp-status');
    var visualEmpty = root.querySelector('#lp-visual-empty');
    var visualContent = root.querySelector('#lp-visual-content');
    var visualText = root.querySelector('#lp-visual-text');
    var visualBars = root.querySelector('#lp-visual-bars');
    if (!directionInput || !functionInput || !aInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'lp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'lp-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var value = aInput.value.trim() === '' ? NaN : Number(aInput.value);
      var text;
      try { text = resultText(directionInput.value, functionInput.value, value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(laplaceVisual(directionInput.value, functionInput.value, value));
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
    bindKeys(aInput);

    root.querySelector('#lp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#lp-clear').addEventListener('click', clearAll);
    root.querySelector('#lp-example').addEventListener('click', function () {
      directionInput.value = 'laplace';
      functionInput.value = 'one';
      aInput.value = '';
      calculateNow();
    });
    root.querySelector('#lp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'laplace-inverse-laplace-transform-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
