(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function monthlyPayment(principal, annualRate, months) {
    if (months <= 0) {
      throw new Error('The loan years must be more than zero.');
    }
    if (annualRate === 0) {
      return principal / months;
    }
    var monthlyRate = annualRate / 100 / 12;
    return principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
  }

  function validateNumber(value, message) {
    if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) {
      throw new Error(message);
    }
  }

  function leaseVsBuy(price, downPayment, leaseMonthly, leaseMonths, annualRate, loanYears) {
    validateNumber(price, 'Car price must be a number.');
    validateNumber(downPayment, 'Down payment must be a number.');
    validateNumber(leaseMonthly, 'Lease monthly payment must be a number.');
    validateNumber(leaseMonths, 'Lease months must be a number.');
    validateNumber(annualRate, 'Interest rate must be a number.');
    validateNumber(loanYears, 'Loan years must be a number.');
    if (price <= 0) {
      throw new Error('Car price must be more than zero.');
    }
    if (downPayment < 0 || downPayment >= price) {
      throw new Error('Down payment must be zero or more and less than the car price.');
    }
    if (leaseMonthly <= 0) {
      throw new Error('Lease monthly payment must be more than zero.');
    }
    if (leaseMonths <= 0) {
      throw new Error('Lease months must be more than zero.');
    }
    if (annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (loanYears <= 0) {
      throw new Error('Loan years must be more than zero.');
    }
    var leaseTotal = leaseMonthly * leaseMonths;
    var principal = price - downPayment;
    var months = loanYears * 12;
    var payment = monthlyPayment(principal, annualRate, months);
    var loanTotal = payment * months;
    var buyTotal = downPayment + loanTotal;
    return {
      leaseTotal: leaseTotal,
      principal: principal,
      monthlyPayment: payment,
      loanMonths: months,
      loanTotal: loanTotal,
      buyTotal: buyTotal
    };
  }

  function resultText(price, downPayment, leaseMonthly, leaseMonths, annualRate, loanYears) {
    var out = leaseVsBuy(price, downPayment, leaseMonthly, leaseMonths, annualRate, loanYears);
    var text = 'Leasing costs ' + formatMoney(out.leaseTotal) + ' in total. The monthly loan payment is ' + formatMoney(out.monthlyPayment) + ', and the loan payments add up to ' + formatMoney(out.loanTotal) + '. The full cost of buying, including the down payment of ' + formatMoney(downPayment) + ', is ' + formatMoney(out.buyTotal) + '.';
    if (out.leaseTotal < out.buyTotal) {
      text += ' Leasing costs less by ' + formatMoney(out.buyTotal - out.leaseTotal) + '.';
    } else if (out.buyTotal < out.leaseTotal) {
      text += ' Buying costs less by ' + formatMoney(out.leaseTotal - out.buyTotal) + '.';
    } else {
      text += ' Leasing and buying cost the same.';
    }
    return text;
  }

  function toolVisual(price, downPayment, leaseMonthly, leaseMonths, annualRate, loanYears) {
    var out;
    try { out = leaseVsBuy(price, downPayment, leaseMonthly, leaseMonths, annualRate, loanYears); } catch (e) { return null; }
    var top = Math.max(out.leaseTotal, out.buyTotal, out.loanTotal);
    if (top === 0) { return null; }
    var bars = [];
    bars.push({ label: 'Lease total: ' + formatMoney(out.leaseTotal), value: out.leaseTotal, width: out.leaseTotal / top * 100 });
    bars.push({ label: 'Loan payments total: ' + formatMoney(out.loanTotal), value: out.loanTotal, width: out.loanTotal / top * 100 });
    bars.push({ label: 'Full buy cost: ' + formatMoney(out.buyTotal), value: out.buyTotal, width: out.buyTotal / top * 100 });
    return {
      bars: bars,
      text: 'Lease total ' + formatMoney(out.leaseTotal) + ', full buy cost ' + formatMoney(out.buyTotal) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, monthlyPayment: monthlyPayment, leaseVsBuy: leaseVsBuy, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="lease-vs-buy-calculator"]');
    if (!root) { return; }
    var priceInput = root.querySelector('#lvb-price');
    var downInput = root.querySelector('#lvb-down');
    var leasePaymentInput = root.querySelector('#lvb-lease-payment');
    var leaseMonthsInput = root.querySelector('#lvb-lease-months');
    var rateInput = root.querySelector('#lvb-rate');
    var yearsInput = root.querySelector('#lvb-years');
    var result = root.querySelector('#lvb-result');
    var error = root.querySelector('#lvb-error');
    var status = root.querySelector('#lvb-status');
    var visualEmpty = root.querySelector('#lvb-visual-empty');
    var visualContent = root.querySelector('#lvb-visual-content');
    var visualText = root.querySelector('#lvb-visual-text');
    var visualBars = root.querySelector('#lvb-visual-bars');
    if (!priceInput || !downInput || !leasePaymentInput || !leaseMonthsInput || !rateInput || !yearsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'lvb-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'lvb-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var inputs = [priceInput, downInput, leasePaymentInput, leaseMonthsInput, rateInput, yearsInput];
      var i;
      for (i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === '') {
          error.textContent = 'Enter all the numbers first.';
          result.textContent = '';
          renderVisual(null);
          return;
        }
      }
      var price = Number(priceInput.value);
      var down = Number(downInput.value);
      var leaseMonthly = Number(leasePaymentInput.value);
      var leaseMonths = Number(leaseMonthsInput.value);
      var rate = Number(rateInput.value);
      var years = Number(yearsInput.value);
      var text;
      try { text = resultText(price, down, leaseMonthly, leaseMonths, rate, years); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(price, down, leaseMonthly, leaseMonths, rate, years));
    }

    function clearAll() {
      priceInput.value = '';
      downInput.value = '';
      leasePaymentInput.value = '';
      leaseMonthsInput.value = '';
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
    bindKeys(leasePaymentInput);
    bindKeys(leaseMonthsInput);
    bindKeys(rateInput);
    bindKeys(yearsInput);

    root.querySelector('#lvb-calculate').addEventListener('click', calculateNow);
    root.querySelector('#lvb-clear').addEventListener('click', clearAll);
    root.querySelector('#lvb-example').addEventListener('click', function () {
      priceInput.value = '20000';
      downInput.value = '2000';
      leasePaymentInput.value = '300';
      leaseMonthsInput.value = '36';
      rateInput.value = '6';
      yearsInput.value = '5';
      calculateNow();
    });
    root.querySelector('#lvb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lvb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'lease-vs-buy-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
