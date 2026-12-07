(function () {
  'use strict';

  var FREQUENCY = { yearly: 1, halfyearly: 2, quarterly: 4, monthly: 12 };

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function validateInputs(principal, annualRate, years, frequency) {
    if (typeof principal !== 'number' || isNaN(principal) || !isFinite(principal) || principal <= 0) {
      throw new Error('Principal must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) {
      throw new Error('Years must be more than zero.');
    }
    if (!FREQUENCY[frequency]) { throw new Error('Choose a compounding frequency.'); }
  }

  function compoundValueAt(principal, annualRate, year, frequency) {
    validateInputs(principal, annualRate, 1, frequency);
    if (typeof year !== 'number' || isNaN(year) || !isFinite(year) || year < 0) {
      throw new Error('Year must be zero or more.');
    }
    var n = FREQUENCY[frequency];
    var r = annualRate / 100;
    return principal * Math.pow(1 + r / n, n * year);
  }

  function compoundAmount(principal, annualRate, years, frequency) {
    validateInputs(principal, annualRate, years, frequency);
    return compoundValueAt(principal, annualRate, years, frequency);
  }

  function resultText(principal, annualRate, years, frequency) {
    var finalValue = compoundAmount(principal, annualRate, years, frequency);
    var earned = finalValue - principal;
    return 'Invested ' + formatMoney(principal) + ', earned ' + formatMoney(earned) + ' interest, final ' + formatMoney(finalValue);
  }

  function compoundVisual(principal, annualRate, years, frequency) {
    var finalValue;
    try { finalValue = compoundAmount(principal, annualRate, years, frequency); } catch (e) { return null; }
    var marks = [1, 5, 10];
    var bars = [];
    var i;
    for (i = 0; i < marks.length; i++) {
      var cappedYear = marks[i] > years ? years : marks[i];
      var value = compoundValueAt(principal, annualRate, cappedYear, frequency);
      bars.push({ label: 'Year ' + marks[i] + ': ' + formatMoney(value), value: value, width: finalValue === 0 ? 0 : value / finalValue * 100 });
    }
    bars.push({ label: 'Final year ' + years + ': ' + formatMoney(finalValue), value: finalValue, width: 100 });
    var earned = finalValue - principal;
    return {
      bars: bars,
      text: 'Invested ' + formatMoney(principal) + ', earned ' + formatMoney(earned) + ' interest, final ' + formatMoney(finalValue)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FREQUENCY: FREQUENCY, compoundAmount: compoundAmount, compoundValueAt: compoundValueAt, formatMoney: formatMoney, resultText: resultText, compoundVisual: compoundVisual };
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
    var root = document.querySelector('[data-tool-shell="compound-interest-calculator"]');
    if (!root) { return; }
    var principalInput = root.querySelector('#ci-principal');
    var rateInput = root.querySelector('#ci-rate');
    var yearsInput = root.querySelector('#ci-years');
    var frequency = root.querySelector('#ci-frequency');
    var result = root.querySelector('#ci-result');
    var error = root.querySelector('#ci-error');
    var status = root.querySelector('#ci-status');
    var visualEmpty = root.querySelector('#ci-visual-empty');
    var visualContent = root.querySelector('#ci-visual-content');
    var visualText = root.querySelector('#ci-visual-text');
    var visualBars = root.querySelector('#ci-visual-bars');
    if (!principalInput || !rateInput || !yearsInput || !frequency || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
      if (principalInput.value.trim() === '' || rateInput.value.trim() === '' || yearsInput.value.trim() === '') {
        error.textContent = 'Enter the principal, the interest rate and the years first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var principal = Number(principalInput.value);
      var rate = Number(rateInput.value);
      var years = Number(yearsInput.value);
      if (isNaN(principal) || !isFinite(principal) || principal <= 0) {
        error.textContent = 'Principal must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(rate) || !isFinite(rate) || rate < 0) {
        error.textContent = 'Interest rate must be zero or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(years) || !isFinite(years) || years <= 0) {
        error.textContent = 'Years must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(principal, rate, years, frequency.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(compoundVisual(principal, rate, years, frequency.value));
    }

    function clearAll() {
      principalInput.value = '';
      rateInput.value = '';
      yearsInput.value = '';
      frequency.value = 'yearly';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      principalInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(principalInput);
    bindKeys(rateInput);
    bindKeys(yearsInput);
    bindKeys(frequency);

    root.querySelector('#ci-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ci-clear').addEventListener('click', clearAll);

    root.querySelector('#ci-example').addEventListener('click', function () {
      principalInput.value = '1000';
      rateInput.value = '10';
      yearsInput.value = '2';
      frequency.value = 'yearly';
      calculateNow();
    });
    root.querySelector('#ci-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ci-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'compound-interest-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
