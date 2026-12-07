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

  function downPaymentCalc(price, downPercent, annualRate, termYears) {
    validateNumber(price, 'Home price must be a number.');
    validateNumber(downPercent, 'Down payment percent must be a number.');
    validateNumber(annualRate, 'Interest rate must be a number.');
    validateNumber(termYears, 'Mortgage term must be a number.');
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
    var downPayment = price * downPercent / 100;
    var loan = price - downPayment;
    var payment = monthlyPayment(loan, annualRate, termYears * 12);
    return {
      downPayment: downPayment,
      loan: loan,
      monthlyPayment: payment
    };
  }

  function resultText(price, downPercent, annualRate, termYears) {
    var out = downPaymentCalc(price, downPercent, annualRate, termYears);
    return 'Down payment ' + formatMoney(out.downPayment) + ', loan ' + formatMoney(out.loan) + '. At ' + annualRate + ' percent over ' + termYears + ' years, the monthly mortgage payment is ' + formatMoney(out.monthlyPayment) + '.';
  }

  function toolVisual(price, downPercent, annualRate, termYears) {
    var out;
    try { out = downPaymentCalc(price, downPercent, annualRate, termYears); } catch (e) { return null; }
    if (price === 0) { return null; }
    var bars = [];
    bars.push({ label: 'Down payment: ' + formatMoney(out.downPayment), value: out.downPayment, width: out.downPayment / price * 100 });
    bars.push({ label: 'Loan: ' + formatMoney(out.loan), value: out.loan, width: out.loan / price * 100 });
    bars.push({ label: 'Home price: ' + formatMoney(price), value: price, width: 100 });
    return {
      bars: bars,
      text: 'Down payment ' + formatMoney(out.downPayment) + ', loan ' + formatMoney(out.loan) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, monthlyPayment: monthlyPayment, downPaymentCalc: downPaymentCalc, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="down-payment-calculator"]');
    if (!root) { return; }
    var priceInput = root.querySelector('#dp-price');
    var percentInput = root.querySelector('#dp-percent');
    var rateInput = root.querySelector('#dp-rate');
    var termInput = root.querySelector('#dp-term');
    var result = root.querySelector('#dp-result');
    var error = root.querySelector('#dp-error');
    var status = root.querySelector('#dp-status');
    var visualEmpty = root.querySelector('#dp-visual-empty');
    var visualContent = root.querySelector('#dp-visual-content');
    var visualText = root.querySelector('#dp-visual-text');
    var visualBars = root.querySelector('#dp-visual-bars');
    if (!priceInput || !percentInput || !rateInput || !termInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'dp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'dp-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var inputs = [priceInput, percentInput, rateInput, termInput];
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
      var percent = Number(percentInput.value);
      var rate = Number(rateInput.value);
      var term = Number(termInput.value);
      var text;
      try { text = resultText(price, percent, rate, term); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(price, percent, rate, term));
    }

    function clearAll() {
      priceInput.value = '';
      percentInput.value = '';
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
    bindKeys(percentInput);
    bindKeys(rateInput);
    bindKeys(termInput);

    root.querySelector('#dp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#dp-clear').addEventListener('click', clearAll);
    root.querySelector('#dp-example').addEventListener('click', function () {
      priceInput.value = '300000';
      percentInput.value = '20';
      rateInput.value = '5';
      termInput.value = '30';
      calculateNow();
    });
    root.querySelector('#dp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'down-payment-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
