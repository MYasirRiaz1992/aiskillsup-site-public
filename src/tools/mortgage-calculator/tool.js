(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function calculateMortgage(homePrice, downPayment, annualRate, years) {
    if (typeof homePrice !== 'number' || isNaN(homePrice) || !isFinite(homePrice) || homePrice <= 0) {
      throw new Error('Home price must be more than zero.');
    }
    if (typeof downPayment !== 'number' || isNaN(downPayment) || !isFinite(downPayment) || downPayment < 0) {
      throw new Error('Down payment must be zero or more.');
    }
    if (downPayment >= homePrice) {
      throw new Error('Down payment must be less than the home price.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) {
      throw new Error('Loan term must be more than zero years.');
    }
    var loan = homePrice - downPayment;
    var months = Math.round(years * 12);
    if (months < 1) { throw new Error('Loan term must be at least 1 month.'); }
    var r = annualRate / 12 / 100;
    var monthly;
    if (r === 0) {
      monthly = loan / months;
    } else {
      var power = Math.pow(1 + r, months);
      monthly = loan * r * power / (power - 1);
    }
    var totalPaid = monthly * months;
    var totalInterest = totalPaid - loan;
    return { loan: loan, monthly: monthly, totalPaid: totalPaid, totalInterest: totalInterest, months: months };
  }

  function resultText(homePrice, downPayment, annualRate, years) {
    var out = calculateMortgage(homePrice, downPayment, annualRate, years);
    return 'Monthly payment ' + formatMoney(out.monthly) + ', total interest ' + formatMoney(out.totalInterest) + ', total paid ' + formatMoney(out.totalPaid);
  }

  function mortgageVisual(homePrice, downPayment, annualRate, years) {
    var out;
    try { out = calculateMortgage(homePrice, downPayment, annualRate, years); } catch (e) { return null; }
    var total = out.totalPaid;
    var principalWidth = total === 0 ? 0 : out.loan / total * 100;
    var interestWidth = total === 0 ? 0 : out.totalInterest / total * 100;
    return {
      principal: { label: 'Principal ' + formatMoney(out.loan), width: principalWidth },
      interest: { label: 'Interest ' + formatMoney(out.totalInterest), width: interestWidth },
      text: 'Monthly payment ' + formatMoney(out.monthly) + ', total interest ' + formatMoney(out.totalInterest) + ', total paid ' + formatMoney(out.totalPaid)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateMortgage: calculateMortgage, formatMoney: formatMoney, resultText: resultText, mortgageVisual: mortgageVisual };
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
    var root = document.querySelector('[data-tool-shell="mortgage-calculator"]');
    if (!root) { return; }
    var priceInput = root.querySelector('#mg-price');
    var downInput = root.querySelector('#mg-down');
    var rateInput = root.querySelector('#mg-rate');
    var termInput = root.querySelector('#mg-term');
    var result = root.querySelector('#mg-result');
    var error = root.querySelector('#mg-error');
    var status = root.querySelector('#mg-status');
    var visualEmpty = root.querySelector('#mg-visual-empty');
    var visualContent = root.querySelector('#mg-visual-content');
    var visualText = root.querySelector('#mg-visual-text');
    var visualPrincipalLabel = root.querySelector('#mg-visual-principal-label');
    var visualPrincipalFill = root.querySelector('#mg-visual-principal-fill');
    var visualInterestLabel = root.querySelector('#mg-visual-interest-label');
    var visualInterestFill = root.querySelector('#mg-visual-interest-fill');
    if (!priceInput || !downInput || !rateInput || !termInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualPrincipalLabel || !visualPrincipalFill || !visualInterestLabel || !visualInterestFill) { return; }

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

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (priceInput.value.trim() === '' || downInput.value.trim() === '' || rateInput.value.trim() === '' || termInput.value.trim() === '') {
        error.textContent = 'Enter the home price, down payment, interest rate and loan term first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var price = Number(priceInput.value);
      var down = Number(downInput.value);
      var rate = Number(rateInput.value);
      var years = Number(termInput.value);
      if (isNaN(price) || !isFinite(price) || price <= 0) {
        error.textContent = 'Home price must be more than zero.';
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
        error.textContent = 'Down payment must be less than the home price.';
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
        error.textContent = 'Loan term must be more than zero years.';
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
      renderVisual(mortgageVisual(price, down, rate, years));
    }

    function clearAll() {
      priceInput.value = '';
      downInput.value = '';
      rateInput.value = '';
      termInput.value = '';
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
    bindKeys(termInput);

    root.querySelector('#mg-calculate').addEventListener('click', calculateNow);
    root.querySelector('#mg-clear').addEventListener('click', clearAll);

    root.querySelector('#mg-example').addEventListener('click', function () {
      priceInput.value = '250000';
      downInput.value = '50000';
      rateInput.value = '6';
      termInput.value = '30';
      calculateNow();
    });
    root.querySelector('#mg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'mortgage-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
