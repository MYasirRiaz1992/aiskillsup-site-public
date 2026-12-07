(function () {
  'use strict';

  function factorial(n) {
    var out = 1;
    var i;
    for (i = 2; i <= n; i = i + 1) { out = out * i; }
    return out;
  }

  function binomialCoeff(n, k) {
    if (k < 0 || k > n) { return 0; }
    if (k > n - k) { k = n - k; }
    var out = 1;
    var i;
    for (i = 0; i < k; i = i + 1) { out = out * (n - i) / (i + 1); }
    return out;
  }

  function binomialPmf(n, p, k) {
    if (k < 0 || k > n) { return 0; }
    return binomialCoeff(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
  }

  function binomialCdf(n, p, k) {
    var total = 0;
    var i;
    for (i = 0; i <= k; i = i + 1) { total = total + binomialPmf(n, p, i); }
    return total;
  }

  function poissonPmf(lambda, k) {
    if (k < 0) { return 0; }
    return Math.exp(-lambda) * Math.pow(lambda, k) / factorial(k);
  }

  function poissonCdf(lambda, k) {
    var total = 0;
    var i;
    for (i = 0; i <= k; i = i + 1) { total = total + poissonPmf(lambda, i); }
    return total;
  }

  function round4(x) {
    return Math.round(x * 10000) / 10000;
  }

  function distributionResult(mode, n, p, lambda, k) {
    var pmf;
    var cdf;
    if (mode === 'poisson') {
      if (typeof lambda !== 'number' || isNaN(lambda) || !isFinite(lambda) || lambda <= 0 || lambda > 1000) {
        throw new Error('Lambda must be more than zero and no more than 1000.');
      }
      if (typeof k !== 'number' || isNaN(k) || k < 0 || Math.floor(k) !== k || k > 1000) {
        throw new Error('k must be a whole number from 0 to 1000.');
      }
      pmf = poissonPmf(lambda, k);
      cdf = poissonCdf(lambda, k);
      return { mode: 'poisson', lambda: lambda, k: k, pmf: pmf, cdf: cdf, pmfRounded: round4(pmf), cdfRounded: round4(cdf) };
    }
    if (typeof n !== 'number' || isNaN(n) || n < 1 || Math.floor(n) !== n || n > 500) {
      throw new Error('n must be a whole number from 1 to 500.');
    }
    if (typeof p !== 'number' || isNaN(p) || !isFinite(p) || p < 0 || p > 1) {
      throw new Error('p must be between 0 and 1.');
    }
    if (typeof k !== 'number' || isNaN(k) || k < 0 || Math.floor(k) !== k || k > n) {
      throw new Error('k must be a whole number from 0 to n.');
    }
    pmf = binomialPmf(n, p, k);
    cdf = binomialCdf(n, p, k);
    return { mode: 'binomial', n: n, p: p, k: k, pmf: pmf, cdf: cdf, pmfRounded: round4(pmf), cdfRounded: round4(cdf) };
  }

  function resultText(mode, n, p, lambda, k) {
    var out = distributionResult(mode, n, p, lambda, k);
    if (out.mode === 'poisson') {
      return 'For a Poisson distribution with lambda ' + out.lambda + ' and k ' + out.k + ', P(X = k) is ' + out.pmfRounded + ' and P(X <= k) is ' + out.cdfRounded + '.';
    }
    return 'For a binomial distribution with n ' + out.n + ', p ' + out.p + ' and k ' + out.k + ', P(X = k) is ' + out.pmfRounded + ' and P(X <= k) is ' + out.cdfRounded + '.';
  }

  function distributionVisual(mode, n, p, lambda, k) {
    var out;
    try { out = distributionResult(mode, n, p, lambda, k); } catch (e) { return null; }
    var maxX;
    var i;
    var bars = [];
    var top = 0;
    var probs = [];
    if (out.mode === 'poisson') {
      maxX = Math.min(20, Math.ceil(out.lambda + 4 * Math.sqrt(out.lambda)) + 1);
      for (i = 0; i <= maxX; i = i + 1) { probs.push(poissonPmf(out.lambda, i)); }
    } else {
      maxX = Math.min(out.n, 20);
      for (i = 0; i <= maxX; i = i + 1) { probs.push(binomialPmf(out.n, out.p, i)); }
    }
    for (i = 0; i < probs.length; i = i + 1) { if (probs[i] > top) { top = probs[i]; } }
    if (top === 0) { return null; }
    for (i = 0; i < probs.length; i = i + 1) {
      bars.push({ label: 'P(X = ' + i + '): ' + round4(probs[i]), width: probs[i] / top * 100 });
    }
    return {
      bars: bars,
      text: 'P(X = ' + out.k + ') is ' + out.pmfRounded + ' and P(X <= ' + out.k + ') is ' + out.cdfRounded + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { factorial: factorial, binomialCoeff: binomialCoeff, binomialPmf: binomialPmf, binomialCdf: binomialCdf, poissonPmf: poissonPmf, poissonCdf: poissonCdf, distributionResult: distributionResult, resultText: resultText, distributionVisual: distributionVisual };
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
    var root = document.querySelector('[data-tool-shell="binomial-poisson-distribution"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#bp-mode');
    var nInput = root.querySelector('#bp-n');
    var pInput = root.querySelector('#bp-p');
    var lambdaInput = root.querySelector('#bp-lambda');
    var kInput = root.querySelector('#bp-k');
    var result = root.querySelector('#bp-result');
    var error = root.querySelector('#bp-error');
    var status = root.querySelector('#bp-status');
    var visualEmpty = root.querySelector('#bp-visual-empty');
    var visualContent = root.querySelector('#bp-visual-content');
    var visualText = root.querySelector('#bp-visual-text');
    var visualBars = root.querySelector('#bp-visual-bars');
    if (!modeInput || !nInput || !pInput || !lambdaInput || !kInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'bp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bp-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var mode = modeInput.value;
      if (kInput.value.trim() === '') {
        error.textContent = 'Enter k, the number of successes, first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var k = Number(kInput.value);
      var n = Number(nInput.value);
      var p = Number(pInput.value);
      var lambda = Number(lambdaInput.value);
      if (mode === 'poisson') {
        if (lambdaInput.value.trim() === '') {
          error.textContent = 'Enter lambda, the average rate, first.';
          result.textContent = '';
          renderVisual(null);
          return;
        }
      } else {
        if (nInput.value.trim() === '' || pInput.value.trim() === '') {
          error.textContent = 'Enter n and p first.';
          result.textContent = '';
          renderVisual(null);
          return;
        }
      }
      var text;
      try { text = resultText(mode, n, p, lambda, k); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(distributionVisual(mode, n, p, lambda, k));
    }

    function clearAll() {
      nInput.value = '';
      pInput.value = '';
      lambdaInput.value = '';
      kInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      modeInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(nInput);
    bindKeys(pInput);
    bindKeys(lambdaInput);
    bindKeys(kInput);

    root.querySelector('#bp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bp-clear').addEventListener('click', clearAll);
    root.querySelector('#bp-example').addEventListener('click', function () {
      modeInput.value = 'binomial';
      nInput.value = '10';
      pInput.value = '0.5';
      lambdaInput.value = '';
      kInput.value = '5';
      calculateNow();
    });
    root.querySelector('#bp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'binomial-poisson-distribution-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
