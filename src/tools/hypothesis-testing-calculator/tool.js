(function () {
  'use strict';

  function round4(num) {
    return Math.round(num * 10000) / 10000;
  }

  // Error function approximation (Abramowitz and Stegun 7.1.26), used to
  // work out the normal CDF for the two-sided p-value.
  function erfApprox(x) {
    var sign = x < 0 ? -1 : 1;
    var absX = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * absX);
    var poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
    var y = 1 - poly * Math.exp(-absX * absX);
    return sign * y;
  }

  function normalCdf(z) {
    return 0.5 * (1 + erfApprox(z / Math.sqrt(2)));
  }

  function twoSidedPValue(z) {
    return 2 * (1 - normalCdf(Math.abs(z)));
  }

  function decideReject(pValue) {
    return pValue < 0.05;
  }

  // One-sample z-test for a mean. The population standard deviation must
  // be known for a z-test; if it is not known, a t-test is the right tool.
  function zTestMean(sampleMean, popMean, popSd, n) {
    if (isNaN(sampleMean) || !isFinite(sampleMean) || isNaN(popMean) || !isFinite(popMean)) {
      throw new Error('Enter the sample mean and the population mean.');
    }
    if (isNaN(popSd) || !isFinite(popSd) || popSd <= 0) {
      throw new Error('Enter a population standard deviation greater than 0. The population standard deviation must be known for a z-test.');
    }
    if (isNaN(n) || Math.floor(n) !== n || n < 1) {
      throw new Error('Enter a whole sample size of 1 or more.');
    }
    var z = (sampleMean - popMean) / (popSd / Math.sqrt(n));
    var pValue = twoSidedPValue(z);
    return { z: z, pValue: pValue, reject: decideReject(pValue) };
  }

  // One-sample z-test for a proportion.
  function zTestProportion(sampleProp, popProp, n) {
    if (isNaN(sampleProp) || !isFinite(sampleProp) || sampleProp < 0 || sampleProp > 1) {
      throw new Error('Enter a sample proportion from 0 to 1.');
    }
    if (isNaN(popProp) || !isFinite(popProp) || popProp <= 0 || popProp >= 1) {
      throw new Error('Enter a population proportion greater than 0 and less than 1.');
    }
    if (isNaN(n) || Math.floor(n) !== n || n < 1) {
      throw new Error('Enter a whole sample size of 1 or more.');
    }
    var se = Math.sqrt(popProp * (1 - popProp) / n);
    var z = (sampleProp - popProp) / se;
    var pValue = twoSidedPValue(z);
    return { z: z, pValue: pValue, reject: decideReject(pValue) };
  }

  function resultTextMean(sampleMean, popMean, popSd, n) {
    var out = zTestMean(sampleMean, popMean, popSd, n);
    var decision = out.reject ? 'Reject the null hypothesis at the 5 percent level.' : 'Do not reject the null hypothesis at the 5 percent level.';
    return 'One-sample z-test for a mean. The population standard deviation must be known for a z-test. z = ' + round4(out.z) + '. Two-sided p-value = ' + round4(out.pValue) + '. ' + decision;
  }

  function resultTextProportion(sampleProp, popProp, n) {
    var out = zTestProportion(sampleProp, popProp, n);
    var decision = out.reject ? 'Reject the null hypothesis at the 5 percent level.' : 'Do not reject the null hypothesis at the 5 percent level.';
    return 'One-sample z-test for a proportion. z = ' + round4(out.z) + '. Two-sided p-value = ' + round4(out.pValue) + '. ' + decision;
  }

  function hypothesisVisual(out) {
    var bars = [
      { label: 'z value: ' + round4(out.z), value: out.z, width: Math.min(100, Math.abs(out.z) / 3 * 100) },
      { label: 'Two-sided p-value: ' + round4(out.pValue), value: out.pValue, width: out.pValue * 100 }
    ];
    var text = out.reject ? 'The p-value is below 0.05, so reject the null hypothesis at the 5 percent level.' : 'The p-value is 0.05 or more, so do not reject the null hypothesis at the 5 percent level.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { erfApprox: erfApprox, normalCdf: normalCdf, twoSidedPValue: twoSidedPValue, zTestMean: zTestMean, zTestProportion: zTestProportion, resultTextMean: resultTextMean, resultTextProportion: resultTextProportion, hypothesisVisual: hypothesisVisual };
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
    var root = document.querySelector('[data-tool-shell="hypothesis-testing-calculator"]');
    if (!root) { return; }
    var testInput = root.querySelector('#ht-test');
    var sampleMeanInput = root.querySelector('#ht-sample-mean');
    var popMeanInput = root.querySelector('#ht-pop-mean');
    var popSdInput = root.querySelector('#ht-pop-sd');
    var samplePropInput = root.querySelector('#ht-sample-prop');
    var popPropInput = root.querySelector('#ht-pop-prop');
    var nInput = root.querySelector('#ht-n');
    var result = root.querySelector('#ht-result');
    var error = root.querySelector('#ht-error');
    var status = root.querySelector('#ht-status');
    var visualEmpty = root.querySelector('#ht-visual-empty');
    var visualContent = root.querySelector('#ht-visual-content');
    var visualText = root.querySelector('#ht-visual-text');
    var visualBars = root.querySelector('#ht-visual-bars');
    if (!testInput || !sampleMeanInput || !popMeanInput || !popSdInput || !samplePropInput || !popPropInput || !nInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'ht-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ht-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (nInput.value.trim() === '') {
        error.textContent = 'Enter the sample size first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var n = Number(nInput.value);
      var text;
      var out;
      try {
        if (testInput.value === 'mean') {
          if (sampleMeanInput.value.trim() === '' || popMeanInput.value.trim() === '' || popSdInput.value.trim() === '') {
            throw new Error('For a mean test, enter the sample mean, the population mean and the population standard deviation.');
          }
          out = zTestMean(Number(sampleMeanInput.value), Number(popMeanInput.value), Number(popSdInput.value), n);
          text = resultTextMean(Number(sampleMeanInput.value), Number(popMeanInput.value), Number(popSdInput.value), n);
        } else {
          if (samplePropInput.value.trim() === '' || popPropInput.value.trim() === '') {
            throw new Error('For a proportion test, enter the sample proportion and the population proportion.');
          }
          out = zTestProportion(Number(samplePropInput.value), Number(popPropInput.value), n);
          text = resultTextProportion(Number(samplePropInput.value), Number(popPropInput.value), n);
        }
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(hypothesisVisual(out));
    }

    function clearAll() {
      sampleMeanInput.value = '';
      popMeanInput.value = '';
      popSdInput.value = '';
      samplePropInput.value = '';
      popPropInput.value = '';
      nInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      sampleMeanInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(testInput);
    bindKeys(sampleMeanInput);
    bindKeys(popMeanInput);
    bindKeys(popSdInput);
    bindKeys(samplePropInput);
    bindKeys(popPropInput);
    bindKeys(nInput);

    root.querySelector('#ht-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ht-clear').addEventListener('click', clearAll);
    root.querySelector('#ht-example').addEventListener('click', function () {
      testInput.value = 'mean';
      sampleMeanInput.value = '105';
      popMeanInput.value = '100';
      popSdInput.value = '15';
      nInput.value = '25';
      calculateNow();
    });
    root.querySelector('#ht-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ht-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'hypothesis-testing-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
