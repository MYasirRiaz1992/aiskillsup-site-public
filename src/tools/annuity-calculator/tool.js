(function () {
  'use strict';

  function formatMoney(value) {
    var rounded = Math.round(value * 100) / 100;
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function validateInputs(payment, years, annualRate) {
    if (typeof payment !== 'number' || isNaN(payment) || !isFinite(payment) || payment <= 0) {
      throw new Error('Monthly payment must be more than zero.');
    }
    if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) {
      throw new Error('Number of years must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
  }

  // Present value and future value of an ordinary annuity with monthly
  // payments, using the monthly rate and the number of months.
  function annuityValue(payment, years, annualRate) {
    validateInputs(payment, years, annualRate);
    var monthlyRate = annualRate / 100 / 12;
    var months = years * 12;
    var totalPaid = payment * months;
    var presentValue;
    var futureValue;
    if (monthlyRate === 0) {
      presentValue = totalPaid;
      futureValue = totalPaid;
    } else {
      presentValue = payment * (1 - Math.pow(1 + monthlyRate, -months)) / monthlyRate;
      futureValue = payment * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
    }
    return { presentValue: presentValue, futureValue: futureValue, totalPaid: totalPaid, months: months };
  }

  function resultText(payment, years, annualRate) {
    var out = annuityValue(payment, years, annualRate);
    return 'Present value ' + formatMoney(out.presentValue) + ', future value ' + formatMoney(out.futureValue) + ', total paid ' + formatMoney(out.totalPaid) + ' over ' + out.months + ' months.';
  }

  function toolVisual(payment, years, annualRate) {
    var out;
    try { out = annuityValue(payment, years, annualRate); } catch (e) { return null; }
    var max = out.futureValue;
    if (max <= 0) { return null; }
    var bars = [];
    bars.push({ label: 'Present value: ' + formatMoney(out.presentValue), value: out.presentValue, width: out.presentValue / max * 100 });
    bars.push({ label: 'Total paid: ' + formatMoney(out.totalPaid), value: out.totalPaid, width: out.totalPaid / max * 100 });
    bars.push({ label: 'Future value: ' + formatMoney(out.futureValue), value: out.futureValue, width: 100 });
    return {
      bars: bars,
      text: 'Present value ' + formatMoney(out.presentValue) + ', future value ' + formatMoney(out.futureValue) + ', total paid ' + formatMoney(out.totalPaid) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, annuityValue: annuityValue, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="annuity-calculator"]');
    if (!root) { return; }
    var paymentInput = root.querySelector('#an-payment');
    var yearsInput = root.querySelector('#an-years');
    var rateInput = root.querySelector('#an-rate');
    var result = root.querySelector('#an-result');
    var error = root.querySelector('#an-error');
    var status = root.querySelector('#an-status');
    var visualEmpty = root.querySelector('#an-visual-empty');
    var visualContent = root.querySelector('#an-visual-content');
    var visualText = root.querySelector('#an-visual-text');
    var visualBars = root.querySelector('#an-visual-bars');
    if (!paymentInput || !yearsInput || !rateInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'an-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'an-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (paymentInput.value.trim() === '' || yearsInput.value.trim() === '' || rateInput.value.trim() === '') {
        error.textContent = 'Enter the monthly payment, the number of years and the interest rate first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var payment = Number(paymentInput.value);
      var years = Number(yearsInput.value);
      var rate = Number(rateInput.value);
      if (isNaN(payment) || !isFinite(payment) || payment <= 0) {
        error.textContent = 'Monthly payment must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (isNaN(years) || !isFinite(years) || years <= 0) {
        error.textContent = 'Number of years must be more than zero.';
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
      var text;
      try { text = resultText(payment, years, rate); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(toolVisual(payment, years, rate));
    }

    function clearAll() {
      paymentInput.value = '';
      yearsInput.value = '';
      rateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      paymentInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(paymentInput);
    bindKeys(yearsInput);
    bindKeys(rateInput);

    root.querySelector('#an-calculate').addEventListener('click', calculateNow);
    root.querySelector('#an-clear').addEventListener('click', clearAll);
    root.querySelector('#an-example').addEventListener('click', function () {
      paymentInput.value = '1000';
      yearsInput.value = '20';
      rateInput.value = '5';
      calculateNow();
    });
    root.querySelector('#an-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#an-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'annuity-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
