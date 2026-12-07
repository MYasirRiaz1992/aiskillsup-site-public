(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function validateInputs(balance, annualRate, months) {
    if (typeof balance !== 'number' || isNaN(balance) || !isFinite(balance) || balance <= 0) {
      throw new Error('Card balance must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (typeof months !== 'number' || isNaN(months) || !isFinite(months) || months <= 0) {
      throw new Error('Months must be more than zero.');
    }
  }

  function monthlyInterest(balance, annualRate) {
    if (typeof balance !== 'number' || isNaN(balance) || !isFinite(balance) || balance <= 0) {
      throw new Error('Card balance must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    return balance * annualRate / 100 / 12;
  }

  function interestOverMonths(balance, annualRate, months) {
    validateInputs(balance, annualRate, months);
    return monthlyInterest(balance, annualRate) * months;
  }

  function totalCost(balance, annualRate, months) {
    return balance + interestOverMonths(balance, annualRate, months);
  }

  function resultText(balance, annualRate, months) {
    var oneMonth = monthlyInterest(balance, annualRate);
    var totalInterest = interestOverMonths(balance, annualRate, months);
    var cost = totalCost(balance, annualRate, months);
    return 'Interest for one month is ' + formatMoney(oneMonth) + ', interest over ' + months + ' months is ' + formatMoney(totalInterest) + ', total cost is ' + formatMoney(cost);
  }

  function interestVisual(balance, annualRate, months) {
    var totalInterest;
    var cost;
    try {
      totalInterest = interestOverMonths(balance, annualRate, months);
      cost = totalCost(balance, annualRate, months);
    } catch (e) { return null; }
    return {
      bars: [
        { label: 'Card balance: ' + formatMoney(balance), value: balance, width: cost === 0 ? 0 : balance / cost * 100 },
        { label: 'Total interest: ' + formatMoney(totalInterest), value: totalInterest, width: cost === 0 ? 0 : totalInterest / cost * 100 }
      ],
      text: resultText(balance, annualRate, months)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, monthlyInterest: monthlyInterest, interestOverMonths: interestOverMonths, totalCost: totalCost, resultText: resultText, interestVisual: interestVisual };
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
    var root = document.querySelector('[data-tool-shell="credit-card-interest-calculator"]');
    if (!root) { return; }
    var balanceInput = root.querySelector('#cci-balance');
    var rateInput = root.querySelector('#cci-rate');
    var monthsInput = root.querySelector('#cci-months');
    var result = root.querySelector('#cci-result');
    var error = root.querySelector('#cci-error');
    var status = root.querySelector('#cci-status');
    var visualEmpty = root.querySelector('#cci-visual-empty');
    var visualContent = root.querySelector('#cci-visual-content');
    var visualText = root.querySelector('#cci-visual-text');
    var visualBars = root.querySelector('#cci-visual-bars');
    if (!balanceInput || !rateInput || !monthsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cci-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cci-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (balanceInput.value.trim() === '' || rateInput.value.trim() === '' || monthsInput.value.trim() === '') {
        error.textContent = 'Enter the card balance, the interest rate and the number of months first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var balance = Number(balanceInput.value);
      var rate = Number(rateInput.value);
      var months = Number(monthsInput.value);
      if (isNaN(balance) || !isFinite(balance) || balance <= 0) {
        error.textContent = 'Card balance must be more than zero.';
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
      if (isNaN(months) || !isFinite(months) || months <= 0) {
        error.textContent = 'Months must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(balance, rate, months); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(interestVisual(balance, rate, months));
    }

    function clearAll() {
      balanceInput.value = '';
      rateInput.value = '';
      monthsInput.value = '1';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      balanceInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(balanceInput);
    bindKeys(rateInput);
    bindKeys(monthsInput);

    root.querySelector('#cci-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cci-clear').addEventListener('click', clearAll);

    root.querySelector('#cci-example').addEventListener('click', function () {
      balanceInput.value = '1000';
      rateInput.value = '18';
      monthsInput.value = '12';
      calculateNow();
    });
    root.querySelector('#cci-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cci-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'credit-card-interest-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
