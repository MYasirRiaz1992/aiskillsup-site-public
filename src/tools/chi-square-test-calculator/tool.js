(function () {
  'use strict';

  function parseList(text, label) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter the ' + label + ' counts first, as numbers separated by commas.');
    }
    var parts = text.split(',');
    var nums = [];
    var i;
    for (i = 0; i < parts.length; i = i + 1) {
      var raw = parts[i].trim();
      if (raw === '') { throw new Error('Each ' + label + ' entry must be a number. Remove the empty entry.'); }
      var num = Number(raw);
      if (isNaN(num) || !isFinite(num)) { throw new Error('"' + raw + '" is not a number. Use numbers separated by commas.'); }
      nums.push(num);
    }
    if (nums.length < 2) { throw new Error('Enter at least two ' + label + ' counts separated by commas.'); }
    return nums;
  }

  function chiSquare(observed, expected) {
    if (!observed || !expected || observed.length !== expected.length) {
      throw new Error('Observed and expected lists must have the same number of entries.');
    }
    if (observed.length < 2) {
      throw new Error('Enter at least two categories.');
    }
    var stat = 0;
    var i;
    for (i = 0; i < observed.length; i = i + 1) {
      var o = observed[i];
      var e = expected[i];
      if (typeof o !== 'number' || isNaN(o) || !isFinite(o) || o < 0) {
        throw new Error('Observed counts must be zero or more.');
      }
      if (typeof e !== 'number' || isNaN(e) || !isFinite(e) || e <= 0) {
        throw new Error('Expected counts must be more than zero.');
      }
      stat = stat + (o - e) * (o - e) / e;
    }
    return { statistic: stat, df: observed.length - 1, statisticRounded: Math.round(stat * 100) / 100 };
  }

  // Log gamma by the Lanczos method.
  function logGamma(z) {
    var coeff = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) {
      return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    }
    var zz = z - 1;
    var x = coeff[0];
    var i;
    for (i = 1; i < coeff.length; i = i + 1) { x = x + coeff[i] / (zz + i); }
    var t = zz + 7.5;
    return 0.5 * Math.log(2 * Math.PI) + (zz + 0.5) * Math.log(t) - t + Math.log(x);
  }

  // Regularized lower incomplete gamma P(a, x), Numerical Recipes method.
  function gammaP(a, x) {
    if (x < 0 || a <= 0) { return NaN; }
    if (x === 0) { return 0; }
    if (x < a + 1) {
      var term = 1 / a;
      var sum = term;
      var n;
      for (n = 1; n < 1000; n = n + 1) {
        term = term * x / (a + n);
        sum = sum + term;
        if (Math.abs(term) < Math.abs(sum) * 1e-14) { break; }
      }
      return sum * Math.exp(-x + a * Math.log(x) - logGamma(a));
    }
    var b = x + 1 - a;
    var c = 1 / 1e-30;
    var d = 1 / b;
    var h = d;
    var i;
    for (i = 1; i < 1000; i = i + 1) {
      var an = -i * (i - a);
      b = b + 2;
      d = an * d + b;
      if (Math.abs(d) < 1e-30) { d = 1e-30; }
      c = b + an / c;
      if (Math.abs(c) < 1e-30) { c = 1e-30; }
      d = 1 / d;
      var delta = d * c;
      h = h * delta;
      if (Math.abs(delta - 1) < 1e-14) { break; }
    }
    return 1 - Math.exp(-x + a * Math.log(x) - logGamma(a)) * h;
  }

  function chiSquarePValue(stat, df) {
    if (typeof stat !== 'number' || isNaN(stat) || stat < 0) {
      throw new Error('Chi square value must be zero or more.');
    }
    if (typeof df !== 'number' || isNaN(df) || df < 1 || Math.floor(df) !== df) {
      throw new Error('Degrees of freedom must be a whole number of 1 or more.');
    }
    return 1 - gammaP(df / 2, stat / 2);
  }

  function round4(x) {
    return Math.round(x * 10000) / 10000;
  }

  function chiSquareTest(observedText, expectedText) {
    var observed = parseList(observedText, 'observed');
    var expected = parseList(expectedText, 'expected');
    var out = chiSquare(observed, expected);
    var p = chiSquarePValue(out.statistic, out.df);
    return { observed: observed, expected: expected, statistic: out.statistic, df: out.df, pValue: p, statisticRounded: out.statisticRounded, pRounded: round4(p) };
  }

  function resultText(observedText, expectedText) {
    var out = chiSquareTest(observedText, expectedText);
    return 'Chi square is ' + out.statisticRounded + ' with ' + out.df + ' degrees of freedom, and the p value is ' + out.pRounded + '.';
  }

  function chiSquareVisual(observedText, expectedText) {
    var out;
    try { out = chiSquareTest(observedText, expectedText); } catch (e) { return null; }
    var top = 0;
    var i;
    for (i = 0; i < out.observed.length; i = i + 1) {
      if (out.observed[i] > top) { top = out.observed[i]; }
      if (out.expected[i] > top) { top = out.expected[i]; }
    }
    if (top === 0) { return null; }
    var bars = [];
    for (i = 0; i < out.observed.length; i = i + 1) {
      bars.push({ label: 'Category ' + (i + 1) + ' observed: ' + out.observed[i], width: out.observed[i] / top * 100 });
      bars.push({ label: 'Category ' + (i + 1) + ' expected: ' + out.expected[i], width: out.expected[i] / top * 100 });
    }
    return {
      bars: bars,
      text: 'Chi square is ' + out.statisticRounded + ' with ' + out.df + ' degrees of freedom, and the p value is ' + out.pRounded + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseList: parseList, chiSquare: chiSquare, logGamma: logGamma, gammaP: gammaP, chiSquarePValue: chiSquarePValue, chiSquareTest: chiSquareTest, resultText: resultText, chiSquareVisual: chiSquareVisual };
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
    var root = document.querySelector('[data-tool-shell="chi-square-test-calculator"]');
    if (!root) { return; }
    var observedInput = root.querySelector('#cs-observed');
    var expectedInput = root.querySelector('#cs-expected');
    var result = root.querySelector('#cs-result');
    var error = root.querySelector('#cs-error');
    var status = root.querySelector('#cs-status');
    var visualEmpty = root.querySelector('#cs-visual-empty');
    var visualContent = root.querySelector('#cs-visual-content');
    var visualText = root.querySelector('#cs-visual-text');
    var visualBars = root.querySelector('#cs-visual-bars');
    if (!observedInput || !expectedInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cs-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (observedInput.value.trim() === '' || expectedInput.value.trim() === '') {
        error.textContent = 'Enter the observed counts and the expected counts first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(observedInput.value, expectedInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(chiSquareVisual(observedInput.value, expectedInput.value));
    }

    function clearAll() {
      observedInput.value = '';
      expectedInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      observedInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(observedInput);
    bindKeys(expectedInput);

    root.querySelector('#cs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cs-clear').addEventListener('click', clearAll);
    root.querySelector('#cs-example').addEventListener('click', function () {
      observedInput.value = '10, 20, 30';
      expectedInput.value = '20, 20, 20';
      calculateNow();
    });
    root.querySelector('#cs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'chi-square-test-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
