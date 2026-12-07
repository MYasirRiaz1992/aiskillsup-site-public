(function () {
  'use strict';

  function calcApy(nominalRate, timesPerYear) {
    if (typeof nominalRate !== 'number' || isNaN(nominalRate) || !isFinite(nominalRate) || nominalRate < 0) {
      throw new Error('Nominal rate must be zero or more.');
    }
    if (typeof timesPerYear !== 'number' || isNaN(timesPerYear) || !isFinite(timesPerYear) || timesPerYear < 1) {
      throw new Error('Compounding must happen at least once a year.');
    }
    return (Math.pow(1 + nominalRate / 100 / timesPerYear, timesPerYear) - 1) * 100;
  }

  function growthAfterYear(amount, apy) {
    return amount * (1 + apy / 100);
  }

  function formatNum(value, places) {
    var rounded = Math.round(value * Math.pow(10, places)) / Math.pow(10, places);
    var parts = String(rounded).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function resultText(nominalRate, timesPerYear, amount) {
    var apy = calcApy(nominalRate, timesPerYear);
    var text = 'A nominal rate of ' + formatNum(nominalRate, 2) + ' percent compounded ' + timesPerYear + ' times a year gives an APY of ' + formatNum(apy, 2) + ' percent.';
    if (typeof amount === 'number' && !isNaN(amount) && isFinite(amount) && amount > 0) {
      text += ' An amount of ' + formatNum(amount, 2) + ' grows to ' + formatNum(growthAfterYear(amount, apy), 2) + ' after one year.';
    }
    return text;
  }

  function apyVisual(nominalRate, timesPerYear, amount) {
    var apy;
    try { apy = calcApy(nominalRate, timesPerYear); } catch (e) { return null; }
    var base = (typeof amount === 'number' && !isNaN(amount) && isFinite(amount) && amount > 0) ? amount : 1000;
    var afterYear = growthAfterYear(base, apy);
    var interest = afterYear - base;
    var bars = [
      { label: 'Starting amount: ' + formatNum(base, 2), value: base, width: base / afterYear * 100 },
      { label: 'Interest earned in one year: ' + formatNum(interest, 2), value: interest, width: interest / afterYear * 100 },
      { label: 'Amount after one year: ' + formatNum(afterYear, 2), value: afterYear, width: 100 }
    ];
    return {
      bars: bars,
      text: 'The APY of ' + formatNum(apy, 2) + ' percent is a little higher than the nominal rate of ' + formatNum(nominalRate, 2) + ' percent, because the interest itself earns interest during the year.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcApy: calcApy, growthAfterYear: growthAfterYear, resultText: resultText, apyVisual: apyVisual, formatNum: formatNum };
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
    var root = document.querySelector('[data-tool-shell="apy-calculator"]');
    if (!root) { return; }
    var rateInput = root.querySelector('#apy-rate');
    var freqInput = root.querySelector('#apy-freq');
    var amountInput = root.querySelector('#apy-amount');
    var result = root.querySelector('#apy-result');
    var error = root.querySelector('#apy-error');
    var status = root.querySelector('#apy-status');
    var visualEmpty = root.querySelector('#apy-visual-empty');
    var visualContent = root.querySelector('#apy-visual-content');
    var visualText = root.querySelector('#apy-visual-text');
    var visualBars = root.querySelector('#apy-visual-bars');
    if (!rateInput || !freqInput || !amountInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'apy-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'apy-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (rateInput.value.trim() === '') {
        error.textContent = 'Enter the nominal interest rate first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var rate = Number(rateInput.value);
      var freq = Number(freqInput.value);
      var amount = amountInput.value.trim() === '' ? null : Number(amountInput.value);
      if (isNaN(rate) || !isFinite(rate) || rate < 0) {
        error.textContent = 'Nominal rate must be zero or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (amount !== null && (isNaN(amount) || !isFinite(amount) || amount < 0)) {
        error.textContent = 'Starting amount must be zero or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(rate, freq, amount); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(apyVisual(rate, freq, amount));
    }

    function clearAll() {
      rateInput.value = '';
      freqInput.value = '12';
      amountInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      rateInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(rateInput);
    bindKeys(freqInput);
    bindKeys(amountInput);

    root.querySelector('#apy-calculate').addEventListener('click', calculateNow);
    root.querySelector('#apy-clear').addEventListener('click', clearAll);
    root.querySelector('#apy-example').addEventListener('click', function () {
      rateInput.value = '5';
      freqInput.value = '12';
      amountInput.value = '1000';
      calculateNow();
    });
    root.querySelector('#apy-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#apy-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'apy-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
