(function () {
  'use strict';

  function round4(num) {
    var out = Math.round(num * 10000) / 10000;
    return out === 0 ? 0 : out;
  }

  function round2(num) {
    var out = Math.round(num * 100) / 100;
    return out === 0 ? 0 : out;
  }

  function readNumber(text, name) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter a number for ' + name + '.');
    }
    var num = Number(text);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(name + ' must be a number.');
    }
    return num;
  }

  function readSd(text) {
    var sd = readNumber(text, 'the standard deviation');
    if (sd <= 0) {
      throw new Error('The standard deviation must be above zero.');
    }
    return sd;
  }

  function zScore(value, mean, sd) {
    return round4((value - mean) / sd);
  }

  // Error function by the Abramowitz and Stegun approximation.
  function erf(x) {
    var sign = x < 0 ? -1 : 1;
    var ax = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * ax);
    var poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
    var y = 1 - poly * Math.exp(-ax * ax);
    return sign * y;
  }

  function normalCdf(z) {
    return 0.5 * (1 + erf(z / Math.sqrt(2)));
  }

  function percentileFromZ(z) {
    return round2(normalCdf(z) * 100);
  }

  // Inverse normal CDF by the Acklam rational approximation.
  function inverseNormalCdf(p) {
    if (p <= 0 || p >= 1) {
      throw new Error('The percentile must be between 0 and 100, not counting 0 and 100.');
    }
    var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    var b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    var c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    var d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    var pLow = 0.02425;
    var pHigh = 1 - pLow;
    var q;
    var r;
    var x;
    if (p < pLow) {
      q = Math.sqrt(-2 * Math.log(p));
      x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    } else if (p <= pHigh) {
      q = p - 0.5;
      r = q * q;
      x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    } else {
      q = Math.sqrt(-2 * Math.log(1 - p));
      x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    return x;
  }

  function valueFromPercentile(pct, mean, sd) {
    if (pct <= 0 || pct >= 100) {
      throw new Error('The percentile must be between 0 and 100, not counting 0 and 100.');
    }
    var z = inverseNormalCdf(pct / 100);
    return round4(mean + z * sd);
  }

  function normalResultText(mode, valueText, meanText, sdText, zText, pctText) {
    var mean = readNumber(meanText, 'the mean');
    var sd = readSd(sdText);
    if (mode === 'z') {
      var value = readNumber(valueText, 'the value x');
      var z = zScore(value, mean, sd);
      var pct = percentileFromZ(z);
      return 'z = ' + z + '. The percentile is about ' + pct + '.';
    }
    if (mode === 'percentile') {
      var zIn = readNumber(zText, 'the z score');
      var pctOut = percentileFromZ(zIn);
      return 'A z score of ' + zIn + ' is the ' + pctOut + 'th percentile.';
    }
    if (mode === 'value') {
      var pctIn = readNumber(pctText, 'the percentile');
      var val = valueFromPercentile(pctIn, mean, sd);
      var zOut = round4(inverseNormalCdf(pctIn / 100));
      return 'The ' + pctIn + 'th percentile is ' + val + ' (z = ' + zOut + ').';
    }
    throw new Error('Choose what to do first.');
  }

  function normalVisual(mode, valueText, meanText, sdText, zText, pctText) {
    var mean;
    var sd;
    try {
      mean = readNumber(meanText, 'the mean');
      sd = readSd(sdText);
    } catch (e) { return null; }
    var pct = null;
    var label = '';
    if (mode === 'z') {
      var value;
      try { value = readNumber(valueText, 'the value x'); } catch (e) { return null; }
      var z = zScore(value, mean, sd);
      pct = percentileFromZ(z);
      label = 'z = ' + z + ', percentile ' + pct;
    } else if (mode === 'percentile') {
      var zIn;
      try { zIn = readNumber(zText, 'the z score'); } catch (e) { return null; }
      pct = percentileFromZ(zIn);
      label = 'z = ' + zIn + ', percentile ' + pct;
    } else if (mode === 'value') {
      var pctIn;
      try { pctIn = readNumber(pctText, 'the percentile'); } catch (e) { return null; }
      pct = pctIn;
      label = 'Percentile ' + pctIn + ', value ' + valueFromPercentile(pctIn, mean, sd);
    } else { return null; }
    return {
      bars: [{ label: label, value: pct, width: pct }],
      text: label + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { zScore: zScore, normalCdf: normalCdf, percentileFromZ: percentileFromZ, inverseNormalCdf: inverseNormalCdf, valueFromPercentile: valueFromPercentile, normalResultText: normalResultText, normalVisual: normalVisual };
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
    var root = document.querySelector('[data-tool-shell="normal-distribution-z-score-calculator"]');
    if (!root) { return; }
    var modeInput = root.querySelector('#nd-mode');
    var valueInput = root.querySelector('#nd-value');
    var meanInput = root.querySelector('#nd-mean');
    var sdInput = root.querySelector('#nd-sd');
    var zInput = root.querySelector('#nd-z');
    var pctInput = root.querySelector('#nd-pct');
    var result = root.querySelector('#nd-result');
    var error = root.querySelector('#nd-error');
    var status = root.querySelector('#nd-status');
    var visualEmpty = root.querySelector('#nd-visual-empty');
    var visualContent = root.querySelector('#nd-visual-content');
    var visualText = root.querySelector('#nd-visual-text');
    var visualBars = root.querySelector('#nd-visual-bars');
    if (!modeInput || !valueInput || !meanInput || !sdInput || !zInput || !pctInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'nd-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'nd-visual-fill');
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
        text = normalResultText(modeInput.value, valueInput.value, meanInput.value, sdInput.value, zInput.value, pctInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(normalVisual(modeInput.value, valueInput.value, meanInput.value, sdInput.value, zInput.value, pctInput.value));
    }

    function clearAll() {
      modeInput.value = 'z';
      valueInput.value = '';
      meanInput.value = '';
      sdInput.value = '';
      zInput.value = '';
      pctInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      valueInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    [modeInput, valueInput, meanInput, sdInput, zInput, pctInput].forEach(bindKeys);

    root.querySelector('#nd-calculate').addEventListener('click', calculateNow);
    root.querySelector('#nd-clear').addEventListener('click', clearAll);
    root.querySelector('#nd-example').addEventListener('click', function () {
      modeInput.value = 'z';
      valueInput.value = '115';
      meanInput.value = '100';
      sdInput.value = '15';
      zInput.value = '';
      pctInput.value = '';
      calculateNow();
    });
    root.querySelector('#nd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#nd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'normal-distribution-z-score-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
