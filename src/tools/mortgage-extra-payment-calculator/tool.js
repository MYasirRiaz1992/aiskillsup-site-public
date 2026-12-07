(function () {
  'use strict';

  function isValidNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function monthlyPayment(principal, annualRatePercent, years) {
    if (!isValidNumber(principal) || !isValidNumber(annualRatePercent) || !isValidNumber(years)) { return null; }
    if (principal <= 0 || principal > 100000000) { return null; }
    if (annualRatePercent < 0 || annualRatePercent > 50) { return null; }
    if (years < 1 || years > 50) { return null; }
    var months = years * 12;
    var monthlyRate = annualRatePercent / 100 / 12;
    if (monthlyRate === 0) { return principal / months; }
    var payment = principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
    if (!isFinite(payment) || payment <= 0) { return null; }
    return payment;
  }

  function calculateMortgageExtra(principal, annualRatePercent, years, extraMonthly) {
    if (!isValidNumber(extraMonthly) || extraMonthly < 0 || extraMonthly > 1000000) { return null; }
    var normal = monthlyPayment(principal, annualRatePercent, years);
    if (normal === null) { return null; }
    var monthsWithout = years * 12;
    var totalInterestWithout = normal * monthsWithout - principal;
    var monthlyRate = annualRatePercent / 100 / 12;
    var balance = principal;
    var monthsWith = 0;
    var totalInterestWith = 0;
    var paymentWithExtra = normal + extraMonthly;
    while (balance > 0.01 && monthsWith < 1200) {
      var interest = balance * monthlyRate;
      totalInterestWith += interest;
      var payment = paymentWithExtra;
      if (payment > balance + interest) { payment = balance + interest; }
      balance = balance + interest - payment;
      monthsWith += 1;
      if (payment <= interest && monthlyRate > 0) { return null; }
    }
    if (balance > 0.01) { return null; }
    if (!isFinite(totalInterestWith)) { return null; }
    return {
      monthlyPayment: normal,
      monthsWithout: monthsWithout,
      monthsWithExtra: monthsWith,
      totalInterestWithout: totalInterestWithout,
      totalInterestWithExtra: totalInterestWith,
      interestSaved: totalInterestWithout - totalInterestWith,
      monthsSaved: monthsWithout - monthsWith
    };
  }

  function mortgageExtraVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.totalInterestWithout) || data.totalInterestWithout < 0) { return null; }
    if (!isFinite(data.totalInterestWithExtra) || data.totalInterestWithExtra < 0) { return null; }
    var withoutPercent = 100;
    var withPercent = data.totalInterestWithout === 0 ? 0 : (data.totalInterestWithExtra / data.totalInterestWithout) * 100;
    if (withPercent < 0) { withPercent = 0; }
    if (withPercent > 100) { withPercent = 100; }
    return {
      withoutPercent: withoutPercent,
      withPercent: withPercent,
      text: 'You save ' + data.interestSaved.toFixed(2) + ' interest and ' + data.monthsSaved + ' months'
    };
  }

  function formatMoney(value) {
    return value.toFixed(2);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { monthlyPayment: monthlyPayment, calculateMortgageExtra: calculateMortgageExtra, mortgageExtraVisual: mortgageExtraVisual };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="mortgage-extra-payment-calculator"]');
    if (!root) { return; }
    var loanInput = root.querySelector('#mortgage-loan');
    var rateInput = root.querySelector('#mortgage-rate');
    var termInput = root.querySelector('#mortgage-term');
    var extraInput = root.querySelector('#mortgage-extra');
    var result = root.querySelector('#mortgage-result');
    var error = root.querySelector('#mortgage-error');
    var status = root.querySelector('#mortgage-status');
    var visualEmpty = root.querySelector('#mortgage-visual-empty');
    var visualContent = root.querySelector('#mortgage-visual-content');
    var visualText = root.querySelector('#mortgage-visual-text');
    var barWithout = root.querySelector('#mortgage-visual-bar-without');
    var barWith = root.querySelector('#mortgage-visual-bar-with');
    if (!loanInput || !rateInput || !termInput || !extraInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !barWithout || !barWith) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      barWithout.style.width = data.withoutPercent + '%';
      barWith.style.width = data.withPercent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var extra = extraInput.value === '' ? 0 : Number(extraInput.value);
      var data = calculateMortgageExtra(Number(loanInput.value), Number(rateInput.value), Number(termInput.value), extra);
      if (!data) {
        error.textContent = 'Enter a loan above 0, a rate from 0 to 50 percent, a term from 1 to 50 years, and an extra payment of 0 or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Normal monthly payment ' + formatMoney(data.monthlyPayment) + '. With the extra payment you pay off the loan in ' + data.monthsWithExtra + ' months instead of ' + data.monthsWithout + ' months, and total interest falls from ' + formatMoney(data.totalInterestWithout) + ' to ' + formatMoney(data.totalInterestWithExtra) + '.';
      renderVisual(mortgageExtraVisual(data));
    }
    root.querySelector('#mortgage-calculate').addEventListener('click', calculate);

    function clearAll() {
      loanInput.value = '';
      rateInput.value = '';
      termInput.value = '';
      extraInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      loanInput.focus();
    }
    root.querySelector('#mortgage-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.target && event.target.tagName === 'TEXTAREA') { return; }
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    loanInput.addEventListener('keydown', onKey);
    rateInput.addEventListener('keydown', onKey);
    termInput.addEventListener('keydown', onKey);
    extraInput.addEventListener('keydown', onKey);

    root.querySelector('#mortgage-example').addEventListener('click', function () {
      loanInput.value = '200000';
      rateInput.value = '6';
      termInput.value = '30';
      extraInput.value = '200';
      calculate();
    });
    root.querySelector('#mortgage-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#mortgage-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'mortgage-extra-payment-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
