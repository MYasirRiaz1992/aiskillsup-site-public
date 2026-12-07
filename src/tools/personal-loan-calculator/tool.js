(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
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

  function resultText(principal, annualRate, years) {
    var totals = loanTotals(principal, annualRate, years);
    return 'Monthly payment ' + formatMoney(totals.monthlyPayment) + ', total paid ' + formatMoney(totals.totalPaid) + ', total interest ' + formatMoney(totals.totalInterest);
  }

  function loanVisual(principal, annualRate, years) {
    var totals;
    try { totals = loanTotals(principal, annualRate, years); } catch (e) { return null; }
    var total = totals.totalPaid;
    return {
      bars: [
        { label: 'Loan amount: ' + formatMoney(principal), value: principal, width: total === 0 ? 0 : principal / total * 100 },
        { label: 'Total interest: ' + formatMoney(totals.totalInterest), value: totals.totalInterest, width: total === 0 ? 0 : totals.totalInterest / total * 100 }
      ],
      text: resultText(principal, annualRate, years)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, monthlyPayment: monthlyPayment, loanTotals: loanTotals, resultText: resultText, loanVisual: loanVisual };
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
    var root = document.querySelector('[data-tool-shell="personal-loan-calculator"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#pl-amount');
    var rateInput = root.querySelector('#pl-rate');
    var yearsInput = root.querySelector('#pl-years');
    var result = root.querySelector('#pl-result');
    var error = root.querySelector('#pl-error');
    var status = root.querySelector('#pl-status');
    var visualEmpty = root.querySelector('#pl-visual-empty');
    var visualContent = root.querySelector('#pl-visual-content');
    var visualText = root.querySelector('#pl-visual-text');
    var visualBars = root.querySelector('#pl-visual-bars');
    if (!amountInput || !rateInput || !yearsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'pl-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'pl-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (amountInput.value.trim() === '' || rateInput.value.trim() === '' || yearsInput.value.trim() === '') {
        error.textContent = 'Enter the loan amount, the interest rate and the loan term first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var amount = Number(amountInput.value);
      var rate = Number(rateInput.value);
      var years = Number(yearsInput.value);
      if (isNaN(amount) || !isFinite(amount) || amount <= 0) {
        error.textContent = 'Loan amount must be more than zero.';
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
      try { text = resultText(amount, rate, years); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(loanVisual(amount, rate, years));
    }

    function clearAll() {
      amountInput.value = '';
      rateInput.value = '';
      yearsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      amountInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(amountInput);
    bindKeys(rateInput);
    bindKeys(yearsInput);

    root.querySelector('#pl-calculate').addEventListener('click', calculateNow);
    root.querySelector('#pl-clear').addEventListener('click', clearAll);

    root.querySelector('#pl-example').addEventListener('click', function () {
      amountInput.value = '5000';
      rateInput.value = '10';
      yearsInput.value = '3';
      calculateNow();
    });
    root.querySelector('#pl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'personal-loan-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
