(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  function integrandValue(kind, x, p) {
    if (kind === 'inv-power') { return Math.pow(x, -p); }
    if (kind === 'exp-neg') { return Math.exp(-x); }
    if (kind === 'inv-quad') { return 1 / (1 + x * x); }
    if (kind === 'inv-sqrt') { return 1 / Math.sqrt(x); }
    throw new Error('Pick an integrand first.');
  }

  function simpsonRule(kind, lower, upper, p) {
    var n = 2000;
    var h = (upper - lower) / n;
    var sum = integrandValue(kind, lower, p) + integrandValue(kind, upper, p);
    for (var i = 1; i < n; i++) {
      var weight = i % 2 === 0 ? 2 : 4;
      sum = sum + weight * integrandValue(kind, lower + i * h, p);
    }
    return sum * h / 3;
  }

  function tailEstimate(kind, upper, p) {
    if (kind === 'inv-power') { return Math.pow(upper, 1 - p) / (p - 1); }
    if (kind === 'exp-neg') { return Math.exp(-upper); }
    if (kind === 'inv-quad') { return 1 / upper; }
    return 0;
  }

  function converges(kind, lower, p) {
    if (kind === 'inv-power') { return p > 1; }
    if (kind === 'exp-neg') { return true; }
    if (kind === 'inv-quad') { return true; }
    if (kind === 'inv-sqrt') { return false; }
    return false;
  }

  // Numeric improper integral from lower to infinity. Simpson's rule runs
  // to lower + 100, and a tail estimate covers the rest when the integral
  // converges. The answer is a numeric approximation, not an exact value.
  function improperIntegral(kind, lower, p) {
    if (typeof lower !== 'number' || isNaN(lower) || !isFinite(lower)) {
      throw new Error('Enter a lower limit as a number.');
    }
    if (kind === 'inv-power') {
      if (typeof p !== 'number' || isNaN(p) || !isFinite(p)) {
        throw new Error('Enter a value for p.');
      }
      if (lower <= 0) {
        throw new Error('For 1 / x^p the lower limit must be greater than 0.');
      }
    }
    if (kind === 'inv-sqrt' && lower <= 0) {
      throw new Error('For 1 / sqrt(x) the lower limit must be greater than 0.');
    }
    var upper = lower + 100;
    var simpsonValue = simpsonRule(kind, lower, upper, p);
    var doesConverge = converges(kind, lower, p);
    var tail = doesConverge ? tailEstimate(kind, upper, p) : 0;
    var value = simpsonValue + tail;
    return {
      kind: kind,
      lower: lower,
      p: p,
      upper: upper,
      simpsonValue: simpsonValue,
      tail: tail,
      value: value,
      converges: doesConverge
    };
  }

  function integrandLabel(kind, p) {
    if (kind === 'inv-power') { return '1 / x^' + p; }
    if (kind === 'exp-neg') { return 'e^-x'; }
    if (kind === 'inv-quad') { return '1 / (1 + x^2)'; }
    return '1 / sqrt(x)';
  }

  function resultText(kind, lower, p) {
    var out = improperIntegral(kind, lower, p);
    var text = 'Integral of ' + integrandLabel(kind, p) + ' from ' + lower + ' to infinity. ';
    text = text + 'Simpson value to ' + round4(out.upper) + ' is ' + round4(out.simpsonValue) + '. ';
    if (out.converges) {
      text = text + 'Tail estimate ' + round4(out.tail) + '. ';
      text = text + 'Approximate value ' + round4(out.value) + '. This integral converges, so the value is finite. ';
    } else {
      text = text + 'Partial value to ' + round4(out.upper) + ' is ' + round4(out.value) + '. This integral diverges, so it has no finite value. ';
    }
    text = text + 'The answer is a numeric approximation from Simpson rule integration, not an exact value.';
    return text;
  }

  function improperVisual(kind, lower, p) {
    var out;
    try { out = improperIntegral(kind, lower, p); } catch (e) { return null; }
    var maxValue = Math.abs(out.simpsonValue);
    if (Math.abs(out.tail) > maxValue) { maxValue = Math.abs(out.tail); }
    if (maxValue === 0) { maxValue = 1; }
    var bars = [{
      label: 'Simpson part to ' + round4(out.upper) + ': ' + round4(out.simpsonValue),
      value: out.simpsonValue,
      width: Math.abs(out.simpsonValue) / maxValue * 100
    }];
    if (out.converges) {
      bars.push({
        label: 'Tail estimate: ' + round4(out.tail),
        value: out.tail,
        width: Math.abs(out.tail) / maxValue * 100
      });
    }
    var text = out.converges
      ? 'Approximate value ' + round4(out.value) + '. The integral converges.'
      : 'Partial value ' + round4(out.value) + ' to ' + round4(out.upper) + '. The integral diverges.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { integrandValue: integrandValue, simpsonRule: simpsonRule, tailEstimate: tailEstimate, converges: converges, improperIntegral: improperIntegral, resultText: resultText, improperVisual: improperVisual };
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
    var root = document.querySelector('[data-tool-shell="improper-integral-evaluator"]');
    if (!root) { return; }
    var functionInput = root.querySelector('#ii-function');
    var lowerInput = root.querySelector('#ii-lower');
    var pInput = root.querySelector('#ii-p');
    var result = root.querySelector('#ii-result');
    var error = root.querySelector('#ii-error');
    var status = root.querySelector('#ii-status');
    var visualEmpty = root.querySelector('#ii-visual-empty');
    var visualContent = root.querySelector('#ii-visual-content');
    var visualText = root.querySelector('#ii-visual-text');
    var visualBars = root.querySelector('#ii-visual-bars');
    if (!functionInput || !lowerInput || !pInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ii-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ii-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (lowerInput.value.trim() === '') {
        error.textContent = 'Enter the lower limit first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var lower = Number(lowerInput.value);
      var p = pInput.value.trim() === '' ? NaN : Number(pInput.value);
      var text;
      try { text = resultText(functionInput.value, lower, p); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(improperVisual(functionInput.value, lower, p));
    }

    function clearAll() {
      lowerInput.value = '';
      pInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      lowerInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(lowerInput);
    bindKeys(pInput);

    root.querySelector('#ii-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ii-clear').addEventListener('click', clearAll);
    root.querySelector('#ii-example').addEventListener('click', function () {
      functionInput.value = 'inv-power';
      lowerInput.value = '1';
      pInput.value = '2';
      calculateNow();
    });
    root.querySelector('#ii-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ii-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'improper-integral-evaluator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
