(function () {
  'use strict';

  // Standard normal CDF, Abramowitz and Stegun 7.1.26.
  function normCdf(x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x));
    var d = 0.3989423 * Math.exp(-x * x / 2);
    var prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    if (x > 0) { return 1 - prob; }
    return prob;
  }

  function round2(x) {
    return Math.round(x * 100) / 100;
  }

  function blackScholes(sharePrice, strike, timeYears, rate, sigma) {
    if (typeof sharePrice !== 'number' || isNaN(sharePrice) || !isFinite(sharePrice) || sharePrice <= 0) {
      throw new Error('Share price must be more than zero.');
    }
    if (typeof strike !== 'number' || isNaN(strike) || !isFinite(strike) || strike <= 0) {
      throw new Error('Strike price must be more than zero.');
    }
    if (typeof timeYears !== 'number' || isNaN(timeYears) || !isFinite(timeYears) || timeYears <= 0 || timeYears > 100) {
      throw new Error('Time to expiry must be more than zero and no more than 100 years.');
    }
    if (typeof rate !== 'number' || isNaN(rate) || !isFinite(rate) || rate < -1 || rate > 1) {
      throw new Error('Risk free rate must be between minus 100 percent and 100 percent.');
    }
    if (typeof sigma !== 'number' || isNaN(sigma) || !isFinite(sigma) || sigma <= 0 || sigma > 5) {
      throw new Error('Volatility must be more than zero and no more than 500 percent.');
    }
    var d1 = (Math.log(sharePrice / strike) + (rate + sigma * sigma / 2) * timeYears) / (sigma * Math.sqrt(timeYears));
    var d2 = d1 - sigma * Math.sqrt(timeYears);
    var discount = Math.exp(-rate * timeYears);
    var call = sharePrice * normCdf(d1) - strike * discount * normCdf(d2);
    var put = strike * discount * normCdf(-d2) - sharePrice * normCdf(-d1);
    return { call: call, put: put, d1: d1, d2: d2, callRounded: round2(call), putRounded: round2(put) };
  }

  function resultText(sharePrice, strike, timeYears, rate, sigma) {
    var out = blackScholes(sharePrice, strike, timeYears, rate, sigma);
    return 'The call price is ' + out.callRounded + ' and the put price is ' + out.putRounded + '.';
  }

  function optionVisual(sharePrice, strike, timeYears, rate, sigma) {
    var out;
    try { out = blackScholes(sharePrice, strike, timeYears, rate, sigma); } catch (e) { return null; }
    var top = Math.max(out.call, out.put, sharePrice);
    if (top <= 0) { return null; }
    return {
      bars: [
        { label: 'Call price: ' + out.callRounded, width: out.call / top * 100 },
        { label: 'Put price: ' + out.putRounded, width: out.put / top * 100 },
        { label: 'Share price: ' + round2(sharePrice), width: sharePrice / top * 100 }
      ],
      text: 'The call price is ' + out.callRounded + ' and the put price is ' + out.putRounded + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { normCdf: normCdf, blackScholes: blackScholes, resultText: resultText, optionVisual: optionVisual };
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
    var root = document.querySelector('[data-tool-shell="black-scholes-option-pricing-calculator"]');
    if (!root) { return; }
    var priceInput = root.querySelector('#bs-price');
    var strikeInput = root.querySelector('#bs-strike');
    var timeInput = root.querySelector('#bs-time');
    var rateInput = root.querySelector('#bs-rate');
    var volInput = root.querySelector('#bs-vol');
    var result = root.querySelector('#bs-result');
    var error = root.querySelector('#bs-error');
    var status = root.querySelector('#bs-status');
    var visualEmpty = root.querySelector('#bs-visual-empty');
    var visualContent = root.querySelector('#bs-visual-content');
    var visualText = root.querySelector('#bs-visual-text');
    var visualBars = root.querySelector('#bs-visual-bars');
    if (!priceInput || !strikeInput || !timeInput || !rateInput || !volInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'bs-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'bs-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (priceInput.value.trim() === '' || strikeInput.value.trim() === '' || timeInput.value.trim() === '' || rateInput.value.trim() === '' || volInput.value.trim() === '') {
        error.textContent = 'Enter the share price, strike price, time, rate and volatility first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var sharePrice = Number(priceInput.value);
      var strike = Number(strikeInput.value);
      var timeYears = Number(timeInput.value);
      var rate = Number(rateInput.value) / 100;
      var sigma = Number(volInput.value) / 100;
      var text;
      try { text = resultText(sharePrice, strike, timeYears, rate, sigma); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(optionVisual(sharePrice, strike, timeYears, rate, sigma));
    }

    function clearAll() {
      priceInput.value = '';
      strikeInput.value = '';
      timeInput.value = '';
      rateInput.value = '';
      volInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      priceInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(priceInput);
    bindKeys(strikeInput);
    bindKeys(timeInput);
    bindKeys(rateInput);
    bindKeys(volInput);

    root.querySelector('#bs-calculate').addEventListener('click', calculateNow);
    root.querySelector('#bs-clear').addEventListener('click', clearAll);
    root.querySelector('#bs-example').addEventListener('click', function () {
      priceInput.value = '100';
      strikeInput.value = '100';
      timeInput.value = '1';
      rateInput.value = '5';
      volInput.value = '20';
      calculateNow();
    });
    root.querySelector('#bs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'black-scholes-option-pricing-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
