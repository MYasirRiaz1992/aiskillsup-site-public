(function () {
  'use strict';

  function roundMoney(value) {
    return Math.round(value * 100) / 100;
  }

  function formatMoney(value) {
    var rounded = roundMoney(value);
    var parts = rounded.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function validateInputs(amount, annualRate, years) {
    if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount) || amount <= 0) {
      throw new Error('Loan amount must be more than zero.');
    }
    if (typeof annualRate !== 'number' || isNaN(annualRate) || !isFinite(annualRate) || annualRate < 0) {
      throw new Error('Interest rate must be zero or more.');
    }
    if (typeof years !== 'number' || isNaN(years) || !isFinite(years) || years <= 0) {
      throw new Error('Loan term must be more than zero.');
    }
  }

  function monthlyPayment(amount, annualRate, years) {
    validateInputs(amount, annualRate, years);
    var months = Math.round(years * 12);
    var monthlyRate = annualRate / 100 / 12;
    if (monthlyRate === 0) { return amount / months; }
    return amount * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
  }

  // Builds the full schedule, one row per monthly payment. Each row holds
  // the payment number, the interest part, the principal part and the
  // remaining balance after that payment.
  function amortizationSchedule(amount, annualRate, years) {
    validateInputs(amount, annualRate, years);
    var months = Math.round(years * 12);
    var monthlyRate = annualRate / 100 / 12;
    var payment = monthlyPayment(amount, annualRate, years);
    var balance = amount;
    var rows = [];
    var i;
    for (i = 1; i <= months; i++) {
      var interest = balance * monthlyRate;
      var principal = payment - interest;
      var thisPayment = payment;
      if (i === months || balance + interest <= payment) {
        thisPayment = balance + interest;
        principal = balance;
      }
      balance = balance + interest - thisPayment;
      if (balance < 0.005) { balance = 0; }
      rows.push({ number: i, payment: roundMoney(thisPayment), interest: roundMoney(interest), principal: roundMoney(principal), balance: roundMoney(balance) });
    }
    return rows;
  }

  function scheduleSummary(amount, annualRate, years) {
    var payment = monthlyPayment(amount, annualRate, years);
    var rows = amortizationSchedule(amount, annualRate, years);
    var totalPaid = 0;
    var i;
    for (i = 0; i < rows.length; i++) { totalPaid = totalPaid + rows[i].payment; }
    return { monthlyPayment: roundMoney(payment), totalPaid: roundMoney(totalPaid), totalInterest: roundMoney(totalPaid - amount), months: rows.length, rows: rows };
  }

  function resultText(amount, annualRate, years) {
    var summary = scheduleSummary(amount, annualRate, years);
    return 'Monthly payment ' + formatMoney(summary.monthlyPayment) + ' for ' + summary.months + ' months. Total paid ' + formatMoney(summary.totalPaid) + ', total interest ' + formatMoney(summary.totalInterest) + '.';
  }

  function scheduleText(amount, annualRate, years) {
    var summary = scheduleSummary(amount, annualRate, years);
    var lines = [];
    lines.push(resultText(amount, annualRate, years));
    lines.push('Payment, Interest, Principal, Remaining balance');
    var i;
    for (i = 0; i < summary.rows.length; i++) {
      var row = summary.rows[i];
      lines.push(row.number + ', ' + formatMoney(row.interest) + ', ' + formatMoney(row.principal) + ', ' + formatMoney(row.balance));
    }
    return lines.join('\n') + '\n';
  }

  function amortizationVisual(amount, annualRate, years) {
    var summary;
    try { summary = scheduleSummary(amount, annualRate, years); } catch (e) { return null; }
    var first = summary.rows[0];
    var bars = [];
    bars.push({ label: 'First payment interest: ' + formatMoney(first.interest), value: first.interest, width: summary.monthlyPayment === 0 ? 0 : first.interest / summary.monthlyPayment * 100 });
    bars.push({ label: 'First payment principal: ' + formatMoney(first.principal), value: first.principal, width: summary.monthlyPayment === 0 ? 0 : first.principal / summary.monthlyPayment * 100 });
    bars.push({ label: 'Monthly payment: ' + formatMoney(summary.monthlyPayment), value: summary.monthlyPayment, width: 100 });
    return {
      bars: bars,
      text: 'Monthly payment ' + formatMoney(summary.monthlyPayment) + '. Total paid ' + formatMoney(summary.totalPaid) + ', total interest ' + formatMoney(summary.totalInterest) + '.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatMoney: formatMoney, roundMoney: roundMoney, monthlyPayment: monthlyPayment, amortizationSchedule: amortizationSchedule, scheduleSummary: scheduleSummary, resultText: resultText, scheduleText: scheduleText, amortizationVisual: amortizationVisual };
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
    var root = document.querySelector('[data-tool-shell="loan-amortization-schedule"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#la-amount');
    var rateInput = root.querySelector('#la-rate');
    var yearsInput = root.querySelector('#la-years');
    var result = root.querySelector('#la-result');
    var error = root.querySelector('#la-error');
    var status = root.querySelector('#la-status');
    var visualEmpty = root.querySelector('#la-visual-empty');
    var visualContent = root.querySelector('#la-visual-content');
    var visualText = root.querySelector('#la-visual-text');
    var visualBars = root.querySelector('#la-visual-bars');
    var scheduleBox = root.querySelector('#la-schedule');
    if (!amountInput || !rateInput || !yearsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars || !scheduleBox) { return; }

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
        track.setAttribute('class', 'la-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'la-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    // The schedule table is built with plain DOM elements only, so no
    // untrusted text is ever placed through markup.
    function renderSchedule(rows) {
      while (scheduleBox.firstChild) { scheduleBox.removeChild(scheduleBox.firstChild); }
      if (!rows) { return; }
      var shown = rows.slice(0, 12);
      shown.push(rows[rows.length - 1]);
      var heading = document.createElement('p');
      heading.textContent = 'First 12 payments and the last payment';
      scheduleBox.appendChild(heading);
      var table = document.createElement('table');
      var headRow = document.createElement('tr');
      var headers = ['Payment', 'Interest', 'Principal', 'Remaining balance'];
      headers.forEach(function (text) {
        var cell = document.createElement('th');
        cell.textContent = text;
        headRow.appendChild(cell);
      });
      table.appendChild(headRow);
      shown.forEach(function (row) {
        var tr = document.createElement('tr');
        [row.number, formatMoney(row.interest), formatMoney(row.principal), formatMoney(row.balance)].forEach(function (value) {
          var cell = document.createElement('td');
          cell.textContent = String(value);
          tr.appendChild(cell);
        });
        table.appendChild(tr);
      });
      scheduleBox.appendChild(table);
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (amountInput.value.trim() === '' || rateInput.value.trim() === '' || yearsInput.value.trim() === '') {
        error.textContent = 'Enter the loan amount, the interest rate and the loan term first.';
        result.textContent = '';
        renderVisual(null);
        renderSchedule(null);
        return;
      }
      var amount = Number(amountInput.value);
      var rate = Number(rateInput.value);
      var years = Number(yearsInput.value);
      if (isNaN(amount) || !isFinite(amount) || amount <= 0) {
        error.textContent = 'Loan amount must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        renderSchedule(null);
        return;
      }
      if (isNaN(rate) || !isFinite(rate) || rate < 0) {
        error.textContent = 'Interest rate must be zero or more.';
        result.textContent = '';
        renderVisual(null);
        renderSchedule(null);
        return;
      }
      if (isNaN(years) || !isFinite(years) || years <= 0) {
        error.textContent = 'Loan term must be more than zero.';
        result.textContent = '';
        renderVisual(null);
        renderSchedule(null);
        return;
      }
      var text;
      var summary;
      try {
        text = resultText(amount, rate, years);
        summary = scheduleSummary(amount, rate, years);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        renderSchedule(null);
        return;
      }
      result.textContent = text;
      renderVisual(amortizationVisual(amount, rate, years));
      renderSchedule(summary.rows);
    }

    function clearAll() {
      amountInput.value = '';
      rateInput.value = '';
      yearsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      renderSchedule(null);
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

    root.querySelector('#la-calculate').addEventListener('click', calculateNow);
    root.querySelector('#la-clear').addEventListener('click', clearAll);
    root.querySelector('#la-example').addEventListener('click', function () {
      amountInput.value = '100000';
      rateInput.value = '5';
      yearsInput.value = '30';
      calculateNow();
    });
    root.querySelector('#la-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#la-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      var amount = Number(amountInput.value);
      var rate = Number(rateInput.value);
      var years = Number(yearsInput.value);
      downloadFile(scheduleText(amount, rate, years), 'loan-amortization-schedule-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
