(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function carLoanAmount(price, downPayment) {
    if (typeof price !== 'number' || isNaN(price) || !isFinite(price) || price <= 0) {
      throw new Error('Car price must be more than zero.');
    }
    if (typeof downPayment !== 'number' || isNaN(downPayment) || !isFinite(downPayment) || downPayment < 0) {
      throw new Error('Down payment must be zero or more.');
    }
    if (downPayment >= price) {
      throw new Error('Down payment must be less than the car price.');
    }
    return price - downPayment;
  }

  function monthlyPayment(principal, annualRate, years) {
    if (typeof principal !== 'number' || isNaN(principal) || !isFinite(principal) || principal <= 0) {
      throw new Error('Loan amount must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) {
      throw new Error('Loan term must be more than zero.');
    }
    var months = years * 12;
    var monthlyRate = annualRate / 100 / 12;
    if (monthlyRate === 0) { return principal / months; }
    return principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
  }

  function loanTotals(principal, annualRate, years) {
    var payment = monthlyPayment(principal, annualRate, years);
    var totalPaid = payment * years * 12;
    return { monthlyPayment: payment, totalPaid: totalPaid, totalInterest: totalPaid - principal };
  }

  function resultText(price, downPayment, annualRate, years) {
    var principal = carLoanAmount(price, downPayment);
    var totals = loanTotals(principal, annualRate, years);
    return 'Monthly payment ' + formatMoney(totals.monthlyPayment) + ', loan amount ' + formatMoney(principal) + ', total paid ' + formatMoney(totals.totalPaid) + ', total interest ' + formatMoney(totals.totalInterest);
  }

  function loanVisual(price, downPayment, annualRate, years) {
    var principal;
    var totals;
    try {
      principal = carLoanAmount(price, downPayment);
      totals = loanTotals(principal, annualRate, years);
    } catch (e) { return null; }
    var total = totals.totalPaid;
    return {
      bars: [
        { label: 'Loan amount: ' + formatMoney(principal), value: principal, width: total === 0 ? 0 : principal / total * 100 },
        { label: 'Total interest: ' + formatMoney(totals.totalInterest), value: totals.totalInterest, width: total === 0 ? 0 : totals.totalInterest / total * 100 }
      ],
      text: resultText(price, downPayment, annualRate, years)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, carLoanAmount: carLoanAmount, monthlyPayment: monthlyPayment, loanTotals: loanTotals, resultText: resultText, loanVisual: loanVisual };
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
    var root = document.querySelector('[data-tool-shell="car-loan-calculator"]');
    if (!root) { return; }
    var priceInput = root.querySelector('#cl-price');
    var downInput = root.querySelector('#cl-down');
    var rateInput = root.querySelector('#cl-rate');
    var yearsInput = root.querySelector('#cl-years');
    var result = root.querySelector('#cl-result');
    var error = root.querySelector('#cl-error');
    var status = root.querySelector('#cl-status');
    var visualEmpty = root.querySelector('#cl-visual-empty');
    var visualContent = root.querySelector('#cl-visual-content');
    var visualText = root.querySelector('#cl-visual-text');
    var visualBars = root.querySelector('#cl-visual-bars');
    if (!priceInput || !downInput || !rateInput || !yearsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'cl-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cl-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (priceInput.value.trim() === '' || downInput.value.trim() === '' || rateInput.value.trim() === '' || yearsInput.value.trim() === '') {
        error.textContent = 'Enter the car price, the down payment, the interest rate and the loan term first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var price = Number(priceInput.value);
      var down = Number(downInput.value);
      var rate = Number(rateInput.value);
      var years = Number(yearsInput.value);
      if (isNaN(price) || !isFinite(price) || price <= 0) {
        error.textContent = 'Car price must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(down) || !isFinite(down) || down < 0) {
        error.textContent = 'Down payment must be zero or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (down >= price) {
        error.textContent = 'Down payment must be less than the car price.';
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
        error.textContent = 'Loan term must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(price, down, rate, years); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(loanVisual(price, down, rate, years));
    }

    function clearAll() {
      priceInput.value = '';
      downInput.value = '';
      rateInput.value = '';
      yearsInput.value = '';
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
    bindKeys(downInput);
    bindKeys(rateInput);
    bindKeys(yearsInput);

    root.querySelector('#cl-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cl-clear').addEventListener('click', clearAll);

    root.querySelector('#cl-example').addEventListener('click', function () {
      priceInput.value = '20000';
      downInput.value = '2000';
      rateInput.value = '6';
      yearsInput.value = '5';
      calculateNow();
    });
    root.querySelector('#cl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'car-loan-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
