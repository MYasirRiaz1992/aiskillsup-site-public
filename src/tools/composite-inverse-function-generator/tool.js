(function () {
  'use strict';

  function formatNumber(amount) {
    var rounded = Math.round(amount * 10000) / 10000;
    return String(rounded);
  }

  function formatLinear(slope, constant) {
    if (slope === 0) { return formatNumber(constant); }
    var term;
    if (slope === 1) { term = 'x'; }
    else if (slope === -1) { term = '-x'; }
    else { term = formatNumber(slope) + 'x'; }
    if (constant === 0) { return term; }
    if (constant > 0) { return term + ' + ' + formatNumber(constant); }
    return term + ' - ' + formatNumber(-constant);
  }

  function formatInverse(slope, constant) {
    var inner;
    if (constant === 0) { inner = 'x'; }
    else if (constant > 0) { inner = 'x - ' + formatNumber(constant); }
    else { inner = 'x + ' + formatNumber(-constant); }
    if (slope === 1) { return inner; }
    if (slope === -1) { return '-(' + inner + ')'; }
    return '(' + inner + ') / ' + formatNumber(slope);
  }

  function validateInputs(a, b, c, d) {
    var list = [a, b, c, d];
    var i;
    for (i = 0; i < list.length; i++) {
      if (typeof list[i] !== 'number' || isNaN(list[i]) || !isFinite(list[i])) {
        throw new Error('Enter a number for a, b, c and d.');
      }
    }
    if (a === 0) {
      throw new Error('a must not be zero, or f has no inverse.');
    }
    if (c === 0) {
      throw new Error('c must not be zero, or g has no inverse.');
    }
  }

  function compositeInverse(a, b, c, d) {
    validateInputs(a, b, c, d);
    var fgSlope = a * c;
    var fgConstant = a * d + b;
    var gfSlope = c * a;
    var gfConstant = c * b + d;
    return {
      a: a,
      b: b,
      c: c,
      d: d,
      fgSlope: fgSlope,
      fgConstant: fgConstant,
      gfSlope: gfSlope,
      gfConstant: gfConstant,
      fgText: formatLinear(fgSlope, fgConstant),
      gfText: formatLinear(gfSlope, gfConstant),
      fInverseText: formatInverse(a, b),
      gInverseText: formatInverse(c, d)
    };
  }

  function resultText(a, b, c, d) {
    var r = compositeInverse(a, b, c, d);
    return 'f(x) = ' + formatLinear(a, b) + ' and g(x) = ' + formatLinear(c, d) + '. f(g(x)) = ' + r.fgText + '. g(f(x)) = ' + r.gfText + '. The inverse of f is ' + r.fInverseText + '. The inverse of g is ' + r.gInverseText + '.';
  }

  function compositeVisual(a, b, c, d) {
    var r;
    try { r = compositeInverse(a, b, c, d); } catch (e) { return null; }
    var top = Math.max(Math.abs(r.fgSlope), Math.abs(r.gfSlope), Math.abs(r.fgConstant), Math.abs(r.gfConstant), 1);
    var bars = [];
    bars.push({ label: 'f(g(x)) slope: ' + formatNumber(r.fgSlope), value: r.fgSlope, width: Math.abs(r.fgSlope) / top * 100 });
    bars.push({ label: 'f(g(x)) constant: ' + formatNumber(r.fgConstant), value: r.fgConstant, width: Math.abs(r.fgConstant) / top * 100 });
    bars.push({ label: 'g(f(x)) slope: ' + formatNumber(r.gfSlope), value: r.gfSlope, width: Math.abs(r.gfSlope) / top * 100 });
    bars.push({ label: 'g(f(x)) constant: ' + formatNumber(r.gfConstant), value: r.gfConstant, width: Math.abs(r.gfConstant) / top * 100 });
    return {
      bars: bars,
      text: 'f(g(x)) = ' + r.fgText + ' and g(f(x)) = ' + r.gfText + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { compositeInverse: compositeInverse, resultText: resultText, compositeVisual: compositeVisual, formatLinear: formatLinear, formatInverse: formatInverse };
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
    var root = document.querySelector('[data-tool-shell="composite-inverse-function-generator"]');
    if (!root) { return; }
    var aInput = root.querySelector('#ci-a');
    var bInput = root.querySelector('#ci-b');
    var cInput = root.querySelector('#ci-c');
    var dInput = root.querySelector('#ci-d');
    var result = root.querySelector('#ci-result');
    var error = root.querySelector('#ci-error');
    var status = root.querySelector('#ci-status');
    var visualEmpty = root.querySelector('#ci-visual-empty');
    var visualContent = root.querySelector('#ci-visual-content');
    var visualText = root.querySelector('#ci-visual-text');
    var visualBars = root.querySelector('#ci-visual-bars');
    if (!aInput || !bInput || !cInput || !dInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ci-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ci-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (aInput.value.trim() === '' || bInput.value.trim() === '' || cInput.value.trim() === '' || dInput.value.trim() === '') {
        error.textContent = 'Enter a, b, c and d first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var a = Number(aInput.value);
      var b = Number(bInput.value);
      var c = Number(cInput.value);
      var d = Number(dInput.value);
      var text;
      try { text = resultText(a, b, c, d); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(compositeVisual(a, b, c, d));
    }

    function clearAll() {
      aInput.value = '';
      bInput.value = '';
      cInput.value = '';
      dInput.value = '';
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
    bindKeys(bInput);
    bindKeys(cInput);
    bindKeys(dInput);

    root.querySelector('#ci-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ci-clear').addEventListener('click', clearAll);
    root.querySelector('#ci-example').addEventListener('click', function () {
      aInput.value = '2';
      bInput.value = '3';
      cInput.value = '1';
      dInput.value = '-1';
      calculateNow();
    });
    root.querySelector('#ci-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ci-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'composite-inverse-function-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
