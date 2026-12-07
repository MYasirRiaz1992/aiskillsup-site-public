(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function validateInputs(balance, annualRate, payment) {
    if (typeof balance !== 'number' || isNaN(balance) || !isFinite(balance) || balance <= 0) {
      throw new Error('Card balance must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (typeof payment !== 'number' || isNaN(payment) || !isFinite(payment) || payment <= 0) {
      throw new Error('Monthly payment must be more than zero.');
    }
  }

  function monthlyRateOf(annualRate) {
    return annualRate / 100 / 12;
  }

  function payoffMonths(balance, annualRate, payment) {
    validateInputs(balance, annualRate, payment);
    var monthlyRate = monthlyRateOf(annualRate);
    if (monthlyRate === 0) { return balance / payment; }
    var firstInterest = monthlyRate * balance;
    if (payment <= firstInterest) { return null; }
    return Math.log(payment / (payment - firstInterest)) / Math.log(1 + monthlyRate);
  }

  function payoffResult(balance, annualRate, payment) {
    var exact = payoffMonths(balance, annualRate, payment);
    if (exact === null) { return null; }
    var monthlyRate = monthlyRateOf(annualRate);
    var remaining = balance;
    var totalPaid = 0;
    var months = 0;
    var finalPayment = 0;
    while (remaining > 0 && months < 1200) {
      var interest = remaining * monthlyRate;
      var thisPayment = payment;
      if (thisPayment > remaining + interest) { thisPayment = remaining + interest; }
      finalPayment = thisPayment;
      totalPaid = totalPaid + thisPayment;
      remaining = remaining + interest - thisPayment;
      months = months + 1;
    }
    if (remaining > 0) { return null; }
    return { monthsExact: exact, months: months, finalPayment: finalPayment, totalPaid: totalPaid, totalInterest: totalPaid - balance };
  }

  function resultText(balance, annualRate, payment) {
    var outcome = payoffResult(balance, annualRate, payment);
    if (outcome === null) {
      return 'The monthly payment does not cover the monthly interest, so the card never pays off. Raise the monthly payment.';
    }
    return 'It takes ' + outcome.months + ' months to pay off the card, total paid ' + formatMoney(outcome.totalPaid) + ', total interest ' + formatMoney(outcome.totalInterest);
  }

  function payoffVisual(balance, annualRate, payment) {
    var outcome;
    try { outcome = payoffResult(balance, annualRate, payment); } catch (e) { return null; }
    if (outcome === null) { return null; }
    var total = outcome.totalPaid;
    return {
      bars: [
        { label: 'Card balance: ' + formatMoney(balance), value: balance, width: total === 0 ? 0 : balance / total * 100 },
        { label: 'Total interest: ' + formatMoney(outcome.totalInterest), value: outcome.totalInterest, width: total === 0 ? 0 : outcome.totalInterest / total * 100 }
      ],
      text: resultText(balance, annualRate, payment)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, payoffMonths: payoffMonths, payoffResult: payoffResult, resultText: resultText, payoffVisual: payoffVisual };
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
    var root = document.querySelector('[data-tool-shell="credit-card-payoff-calculator"]');
    if (!root) { return; }
    var balanceInput = root.querySelector('#cp-balance');
    var rateInput = root.querySelector('#cp-rate');
    var paymentInput = root.querySelector('#cp-payment');
    var result = root.querySelector('#cp-result');
    var error = root.querySelector('#cp-error');
    var status = root.querySelector('#cp-status');
    var visualEmpty = root.querySelector('#cp-visual-empty');
    var visualContent = root.querySelector('#cp-visual-content');
    var visualText = root.querySelector('#cp-visual-text');
    var visualBars = root.querySelector('#cp-visual-bars');
    if (!balanceInput || !rateInput || !paymentInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cp-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (balanceInput.value.trim() === '' || rateInput.value.trim() === '' || paymentInput.value.trim() === '') {
        error.textContent = 'Enter the card balance, the interest rate and the monthly payment first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var balance = Number(balanceInput.value);
      var rate = Number(rateInput.value);
      var payment = Number(paymentInput.value);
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
      if (isNaN(payment) || !isFinite(payment) || payment <= 0) {
        error.textContent = 'Monthly payment must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(balance, rate, payment); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(payoffVisual(balance, rate, payment));
    }

    function clearAll() {
      balanceInput.value = '';
      rateInput.value = '';
      paymentInput.value = '';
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
    bindKeys(paymentInput);

    root.querySelector('#cp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cp-clear').addEventListener('click', clearAll);

    root.querySelector('#cp-example').addEventListener('click', function () {
      balanceInput.value = '5000';
      rateInput.value = '20';
      paymentInput.value = '200';
      calculateNow();
    });
    root.querySelector('#cp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'credit-card-payoff-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
