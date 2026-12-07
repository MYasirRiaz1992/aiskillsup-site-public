(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function validateInputs(principal, annualRate, years) {
    if (typeof principal !== 'number' || isNaN(principal) || !isFinite(principal) || principal <= 0) {
      throw new Error('Loan amount must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) {
      throw new Error('Loan term must be more than zero years.');
    }
  }

  function monthlyPayment(principal, annualRate, years) {
    validateInputs(principal, annualRate, years);
    var months = Math.round(years * 12);
    if (months <= 0) { throw new Error('Loan term must be more than zero years.'); }
    var monthlyRate = annualRate / 100 / 12;
    if (monthlyRate === 0) { return principal / months; }
    var factor = Math.pow(1 + monthlyRate, months);
    return principal * monthlyRate * factor / (factor - 1);
  }

  function amortizationSummary(principal, annualRate, years) {
    var payment = monthlyPayment(principal, annualRate, years);
    var months = Math.round(years * 12);
    var totalPaid = payment * months;
    var totalInterest = totalPaid - principal;
    var monthlyRate = annualRate / 100 / 12;
    var balanceAfterYear = principal;
    var monthsInYear = Math.min(12, months);
    var i;
    for (i = 0; i < monthsInYear; i = i + 1) {
      balanceAfterYear = balanceAfterYear + balanceAfterYear * monthlyRate - payment;
    }
    if (balanceAfterYear < 0) { balanceAfterYear = 0; }
    return {
      monthly: payment,
      months: months,
      totalPaid: totalPaid,
      totalInterest: totalInterest,
      balanceAfterYear: balanceAfterYear
    };
  }

  function resultText(principal, annualRate, years) {
    var summary = amortizationSummary(principal, annualRate, years);
    return 'Monthly payment ' + formatMoney(summary.monthly) + ' for ' + summary.months + ' months. Total paid ' + formatMoney(summary.totalPaid) + ', total interest ' + formatMoney(summary.totalInterest) + '. After the first year the balance is ' + formatMoney(summary.balanceAfterYear) + '.';
  }

  function amortizationVisual(principal, annualRate, years) {
    var summary;
    try { summary = amortizationSummary(principal, annualRate, years); } catch (e) { return null; }
    var bars = [];
    bars.push({ label: 'Loan amount: ' + formatMoney(principal), value: principal, width: principal / summary.totalPaid * 100 });
    bars.push({ label: 'Total interest: ' + formatMoney(summary.totalInterest), value: summary.totalInterest, width: summary.totalPaid === 0 ? 0 : summary.totalInterest / summary.totalPaid * 100 });
    bars.push({ label: 'Total paid: ' + formatMoney(summary.totalPaid), value: summary.totalPaid, width: 100 });
    return {
      bars: bars,
      text: 'Monthly payment ' + formatMoney(summary.monthly) + '. Total paid ' + formatMoney(summary.totalPaid) + ', total interest ' + formatMoney(summary.totalInterest) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, monthlyPayment: monthlyPayment, amortizationSummary: amortizationSummary, resultText: resultText, amortizationVisual: amortizationVisual };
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
    var root = document.querySelector('[data-tool-shell="amortization-calculator"]');
    if (!root) { return; }
    var loanInput = root.querySelector('#am-loan');
    var rateInput = root.querySelector('#am-rate');
    var yearsInput = root.querySelector('#am-years');
    var result = root.querySelector('#am-result');
    var error = root.querySelector('#am-error');
    var status = root.querySelector('#am-status');
    var visualEmpty = root.querySelector('#am-visual-empty');
    var visualContent = root.querySelector('#am-visual-content');
    var visualText = root.querySelector('#am-visual-text');
    var visualBars = root.querySelector('#am-visual-bars');
    if (!loanInput || !rateInput || !yearsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'am-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'am-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (loanInput.value.trim() === '' || rateInput.value.trim() === '' || yearsInput.value.trim() === '') {
        error.textContent = 'Enter the loan amount, the interest rate and the term in years first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var principal = Number(loanInput.value);
      var rate = Number(rateInput.value);
      var years = Number(yearsInput.value);
      var text;
      try { text = resultText(principal, rate, years); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(amortizationVisual(principal, rate, years));
    }

    function clearAll() {
      loanInput.value = '';
      rateInput.value = '';
      yearsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      loanInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(loanInput);
    bindKeys(rateInput);
    bindKeys(yearsInput);

    root.querySelector('#am-calculate').addEventListener('click', calculateNow);
    root.querySelector('#am-clear').addEventListener('click', clearAll);
    root.querySelector('#am-example').addEventListener('click', function () {
      loanInput.value = '100000';
      rateInput.value = '5';
      yearsInput.value = '30';
      calculateNow();
    });
    root.querySelector('#am-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#am-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'amortization-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
