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
      throw new Error('The mortgage term must be more than zero.');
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

  function rentVsBuy(price, downPercent, annualRate, termYears, compareYears, rent, taxPercent, insurancePercent) {
    validateNumber(price, 'Home price must be a number.');
    validateNumber(downPercent, 'Down payment percent must be a number.');
    validateNumber(annualRate, 'Interest rate must be a number.');
    validateNumber(termYears, 'Mortgage term must be a number.');
    validateNumber(compareYears, 'Comparison years must be a number.');
    validateNumber(rent, 'Monthly rent must be a number.');
    validateNumber(taxPercent, 'Property tax percent must be a number.');
    validateNumber(insurancePercent, 'Insurance percent must be a number.');
    if (price <= 0) {
      throw new Error('Home price must be more than zero.');
    }
    if (downPercent < 0 || downPercent > 100) {
      throw new Error('Down payment percent must be between 0 and 100.');
    }
    if (annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (termYears <= 0) {
      throw new Error('Mortgage term must be more than zero.');
    }
    if (compareYears <= 0) {
      throw new Error('Comparison years must be more than zero.');
    }
    if (rent < 0) {
      throw new Error('Monthly rent must be zero or more.');
    }
    if (taxPercent < 0) {
      throw new Error('Property tax percent must be zero or more.');
    }
    if (insurancePercent < 0) {
      throw new Error('Insurance percent must be zero or more.');
    }
    var downPayment = price * downPercent / 100;
    var loan = price - downPayment;
    var months = compareYears * 12;
    var payment = monthlyPayment(loan, annualRate, termYears * 12);
    var mortgageTotal = payment * months;
    var taxTotal = price * taxPercent / 100 * compareYears;
    var insuranceTotal = price * insurancePercent / 100 * compareYears;
    var buyTotal = downPayment + mortgageTotal + taxTotal + insuranceTotal;
    var rentTotal = rent * months;
    return {
      downPayment: downPayment,
      loan: loan,
      monthlyPayment: payment,
      months: months,
      mortgageTotal: mortgageTotal,
      taxTotal: taxTotal,
      insuranceTotal: insuranceTotal,
      buyTotal: buyTotal,
      rentTotal: rentTotal
    };
  }

  function resultText(price, downPercent, annualRate, termYears, compareYears, rent, taxPercent, insurancePercent) {
    var out = rentVsBuy(price, downPercent, annualRate, termYears, compareYears, rent, taxPercent, insurancePercent);
    var text = 'Renting costs ' + formatMoney(out.rentTotal) + ' over ' + compareYears + ' years. Buying costs ' + formatMoney(out.buyTotal) + ' over ' + compareYears + ' years, including a down payment of ' + formatMoney(out.downPayment) + ', mortgage payments of ' + formatMoney(out.mortgageTotal) + ', property tax of ' + formatMoney(out.taxTotal) + ' and insurance of ' + formatMoney(out.insuranceTotal) + '. The monthly mortgage payment is ' + formatMoney(out.monthlyPayment) + '.';
    if (out.rentTotal < out.buyTotal) {
      text += ' Renting costs less by ' + formatMoney(out.buyTotal - out.rentTotal) + '.';
    } else if (out.buyTotal < out.rentTotal) {
      text += ' Buying costs less by ' + formatMoney(out.rentTotal - out.buyTotal) + '.';
    } else {
      text += ' Renting and buying cost the same.';
    }
    return text;
  }

  function toolVisual(price, downPercent, annualRate, termYears, compareYears, rent, taxPercent, insurancePercent) {
    var out;
    try { out = rentVsBuy(price, downPercent, annualRate, termYears, compareYears, rent, taxPercent, insurancePercent); } catch (e) { return null; }
    var top = Math.max(out.rentTotal, out.buyTotal, out.downPayment);
    if (top === 0) { return null; }
    var bars = [];
    bars.push({ label: 'Rent total: ' + formatMoney(out.rentTotal), value: out.rentTotal, width: out.rentTotal / top * 100 });
    bars.push({ label: 'Buy total: ' + formatMoney(out.buyTotal), value: out.buyTotal, width: out.buyTotal / top * 100 });
    bars.push({ label: 'Down payment: ' + formatMoney(out.downPayment), value: out.downPayment, width: out.downPayment / top * 100 });
    return {
      bars: bars,
      text: 'Rent total ' + formatMoney(out.rentTotal) + ', buy total ' + formatMoney(out.buyTotal) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, monthlyPayment: monthlyPayment, rentVsBuy: rentVsBuy, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="rent-vs-buy-calculator"]');
    if (!root) { return; }
    var priceInput = root.querySelector('#rvb-price');
    var downInput = root.querySelector('#rvb-down');
    var rateInput = root.querySelector('#rvb-rate');
    var termInput = root.querySelector('#rvb-term');
    var yearsInput = root.querySelector('#rvb-years');
    var rentInput = root.querySelector('#rvb-rent');
    var taxInput = root.querySelector('#rvb-tax');
    var insuranceInput = root.querySelector('#rvb-insurance');
    var result = root.querySelector('#rvb-result');
    var error = root.querySelector('#rvb-error');
    var status = root.querySelector('#rvb-status');
    var visualEmpty = root.querySelector('#rvb-visual-empty');
    var visualContent = root.querySelector('#rvb-visual-content');
    var visualText = root.querySelector('#rvb-visual-text');
    var visualBars = root.querySelector('#rvb-visual-bars');
    if (!priceInput || !downInput || !rateInput || !termInput || !yearsInput || !rentInput || !taxInput || !insuranceInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'rvb-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'rvb-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var inputs = [priceInput, downInput, rateInput, termInput, yearsInput, rentInput, taxInput, insuranceInput];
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
      var downPercent = Number(downInput.value);
      var rate = Number(rateInput.value);
      var term = Number(termInput.value);
      var years = Number(yearsInput.value);
      var rent = Number(rentInput.value);
      var tax = Number(taxInput.value);
      var insurance = Number(insuranceInput.value);
      var text;
      try { text = resultText(price, downPercent, rate, term, years, rent, tax, insurance); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(price, downPercent, rate, term, years, rent, tax, insurance));
    }

    function clearAll() {
      priceInput.value = '';
      downInput.value = '';
      rateInput.value = '';
      termInput.value = '';
      yearsInput.value = '';
      rentInput.value = '';
      taxInput.value = '';
      insuranceInput.value = '';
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
    bindKeys(yearsInput);
    bindKeys(rentInput);
    bindKeys(taxInput);
    bindKeys(insuranceInput);

    root.querySelector('#rvb-calculate').addEventListener('click', calculateNow);
    root.querySelector('#rvb-clear').addEventListener('click', clearAll);
    root.querySelector('#rvb-example').addEventListener('click', function () {
      priceInput.value = '300000';
      downInput.value = '20';
      rateInput.value = '5';
      termInput.value = '30';
      yearsInput.value = '5';
      rentInput.value = '1500';
      taxInput.value = '1';
      insuranceInput.value = '0';
      calculateNow();
    });
    root.querySelector('#rvb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rvb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'rent-vs-buy-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
