(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function calculateEMI(principal, annualRate, months) {
    if (typeof principal !== 'number' || isNaN(principal) || !isFinite(principal) || principal <= 0) {
      throw new Error('Loan amount must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (typeof months !== 'number' || isNaN(months) || !isFinite(months) || Math.floor(months) !== months || months < 1) {
      throw new Error('Tenure must be at least 1 month.');
    }
    var r = annualRate / 12 / 100;
    var emi;
    if (r === 0) {
      emi = principal / months;
    } else {
      var power = Math.pow(1 + r, months);
      emi = principal * r * power / (power - 1);
    }
    var totalPaid = emi * months;
    var totalInterest = totalPaid - principal;
    return { emi: emi, totalPaid: totalPaid, totalInterest: totalInterest, principal: principal, months: months };
  }

  function resultText(principal, annualRate, months) {
    var out = calculateEMI(principal, annualRate, months);
    return 'EMI ' + formatMoney(out.emi) + ' per month, total interest ' + formatMoney(out.totalInterest) + ', total paid ' + formatMoney(out.totalPaid);
  }

  function emiVisual(principal, annualRate, months) {
    var out;
    try { out = calculateEMI(principal, annualRate, months); } catch (e) { return null; }
    var total = out.totalPaid;
    var principalWidth = total === 0 ? 0 : out.principal / total * 100;
    var interestWidth = total === 0 ? 0 : out.totalInterest / total * 100;
    return {
      principal: { label: 'Principal ' + formatMoney(out.principal), width: principalWidth },
      interest: { label: 'Interest ' + formatMoney(out.totalInterest), width: interestWidth },
      text: 'EMI ' + formatMoney(out.emi) + ' per month, total interest ' + formatMoney(out.totalInterest) + ', total paid ' + formatMoney(out.totalPaid)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateEMI: calculateEMI, formatMoney: formatMoney, resultText: resultText, emiVisual: emiVisual };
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
    var root = document.querySelector('[data-tool-shell="loan-emi-calculator"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#emi-amount');
    var rateInput = root.querySelector('#emi-rate');
    var tenureInput = root.querySelector('#emi-tenure');
    var tenureUnit = root.querySelector('#emi-tenure-unit');
    var result = root.querySelector('#emi-result');
    var error = root.querySelector('#emi-error');
    var status = root.querySelector('#emi-status');
    var visualEmpty = root.querySelector('#emi-visual-empty');
    var visualContent = root.querySelector('#emi-visual-content');
    var visualText = root.querySelector('#emi-visual-text');
    var visualPrincipalLabel = root.querySelector('#emi-visual-principal-label');
    var visualPrincipalFill = root.querySelector('#emi-visual-principal-fill');
    var visualInterestLabel = root.querySelector('#emi-visual-interest-label');
    var visualInterestFill = root.querySelector('#emi-visual-interest-fill');
    if (!amountInput || !rateInput || !tenureInput || !tenureUnit || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualPrincipalLabel || !visualPrincipalFill || !visualInterestLabel || !visualInterestFill) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      visualPrincipalLabel.textContent = data.principal.label;
      visualPrincipalFill.style.width = data.principal.width + '%';
      visualInterestLabel.textContent = data.interest.label;
      visualInterestFill.style.width = data.interest.width + '%';
    }

    function monthsFromInput() {
      var tenure = Number(tenureInput.value);
      if (tenureUnit.value === 'years') { return Math.round(tenure * 12); }
      return tenure;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (amountInput.value.trim() === '' || rateInput.value.trim() === '' || tenureInput.value.trim() === '') {
        error.textContent = 'Enter the loan amount, the interest rate and the tenure first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var principal = Number(amountInput.value);
      var rate = Number(rateInput.value);
      var tenure = Number(tenureInput.value);
      if (isNaN(principal) || !isFinite(principal) || principal <= 0) {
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
      if (isNaN(tenure) || !isFinite(tenure) || tenure <= 0) {
        error.textContent = 'Tenure must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var months = monthsFromInput();
      if (months < 1) {
        error.textContent = 'Tenure must be at least 1 month.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(principal, rate, months); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(emiVisual(principal, rate, months));
    }

    function clearAll() {
      amountInput.value = '';
      rateInput.value = '';
      tenureInput.value = '';
      tenureUnit.value = 'months';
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
    bindKeys(tenureInput);
    bindKeys(tenureUnit);

    root.querySelector('#emi-calculate').addEventListener('click', calculateNow);
    root.querySelector('#emi-clear').addEventListener('click', clearAll);

    root.querySelector('#emi-example').addEventListener('click', function () {
      amountInput.value = '100000';
      rateInput.value = '12';
      tenureInput.value = '12';
      tenureUnit.value = 'months';
      calculateNow();
    });
    root.querySelector('#emi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#emi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'loan-emi-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
