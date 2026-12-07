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
      throw new Error('Loan balance must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (typeof payment !== 'number' || isNaN(payment) || !isFinite(payment) || payment <= 0) {
      throw new Error('Monthly payment must be more than zero.');
    }
  }

  // Simulates the loan month by month so the final payment, the total paid
  // and the total interest are exact to the cent.
  function loanPayoff(balance, annualRate, payment) {
    validateInputs(balance, annualRate, payment);
    var monthlyRate = annualRate / 100 / 12;
    if (monthlyRate > 0 && payment <= monthlyRate * balance) {
      return { monthsExact: null, months: null, totalPaid: 0, totalInterest: 0, finalPayment: 0, neverPaysOff: true };
    }
    var monthsExact;
    if (monthlyRate === 0) {
      monthsExact = balance / payment;
    } else {
      monthsExact = Math.log(payment / (payment - monthlyRate * balance)) / Math.log(1 + monthlyRate);
    }
    var remaining = balance;
    var totalPaid = 0;
    var months = 0;
    var finalPayment = 0;
    while (remaining > 0.005 && months < 12000) {
      var interest = remaining * monthlyRate;
      var thisPayment = payment;
      if (remaining + interest <= payment) { thisPayment = remaining + interest; }
      remaining = remaining + interest - thisPayment;
      totalPaid = totalPaid + thisPayment;
      finalPayment = thisPayment;
      months = months + 1;
    }
    if (remaining > 0.005) {
      return { monthsExact: monthsExact, months: null, totalPaid: totalPaid, totalInterest: totalPaid - balance, finalPayment: finalPayment, neverPaysOff: true };
    }
    return { monthsExact: monthsExact, months: months, totalPaid: totalPaid, totalInterest: totalPaid - balance, finalPayment: finalPayment, neverPaysOff: false };
  }

  function resultText(balance, annualRate, payment) {
    var payoff = loanPayoff(balance, annualRate, payment);
    if (payoff.neverPaysOff) {
      return 'This loan never pays off. The monthly payment of ' + formatMoney(payment) + ' does not cover the first month interest of ' + formatMoney(balance * annualRate / 100 / 12) + ', so the balance keeps growing.';
    }
    return 'It takes ' + payoff.months + ' months to pay off a loan of ' + formatMoney(balance) + ' with a monthly payment of ' + formatMoney(payment) + '. Total paid ' + formatMoney(payoff.totalPaid) + ', total interest ' + formatMoney(payoff.totalInterest) + '.';
  }

  function payoffVisual(balance, annualRate, payment) {
    var payoff;
    try { payoff = loanPayoff(balance, annualRate, payment); } catch (e) { return null; }
    if (payoff.neverPaysOff) { return null; }
    var bars = [];
    bars.push({ label: 'Loan balance: ' + formatMoney(balance), value: balance, width: balance / payoff.totalPaid * 100 });
    bars.push({ label: 'Total interest: ' + formatMoney(payoff.totalInterest), value: payoff.totalInterest, width: payoff.totalPaid === 0 ? 0 : payoff.totalInterest / payoff.totalPaid * 100 });
    bars.push({ label: 'Total paid: ' + formatMoney(payoff.totalPaid), value: payoff.totalPaid, width: 100 });
    return {
      bars: bars,
      text: 'It takes ' + payoff.months + ' months to pay off the loan. Total paid ' + formatMoney(payoff.totalPaid) + ', total interest ' + formatMoney(payoff.totalInterest) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, loanPayoff: loanPayoff, resultText: resultText, payoffVisual: payoffVisual };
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
    var root = document.querySelector('[data-tool-shell="loan-payoff-calculator"]');
    if (!root) { return; }
    var balanceInput = root.querySelector('#lp-balance');
    var rateInput = root.querySelector('#lp-rate');
    var paymentInput = root.querySelector('#lp-payment');
    var result = root.querySelector('#lp-result');
    var error = root.querySelector('#lp-error');
    var status = root.querySelector('#lp-status');
    var visualEmpty = root.querySelector('#lp-visual-empty');
    var visualContent = root.querySelector('#lp-visual-content');
    var visualText = root.querySelector('#lp-visual-text');
    var visualBars = root.querySelector('#lp-visual-bars');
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
        track.setAttribute('class', 'lp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'lp-visual-fill');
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
        error.textContent = 'Enter the loan balance, the interest rate and the monthly payment first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var balance = Number(balanceInput.value);
      var rate = Number(rateInput.value);
      var payment = Number(paymentInput.value);
      if (isNaN(balance) || !isFinite(balance) || balance <= 0) {
        error.textContent = 'Loan balance must be more than zero.';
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

    root.querySelector('#lp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#lp-clear').addEventListener('click', clearAll);
    root.querySelector('#lp-example').addEventListener('click', function () {
      balanceInput.value = '10000';
      rateInput.value = '6';
      paymentInput.value = '200';
      calculateNow();
    });
    root.querySelector('#lp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'loan-payoff-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
