(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseNumber(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(raw);
    if (isNaN(num) || num < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return num;
  }

  function latePaymentFee(amountText, rateText, monthsText) {
    var amount = parseNumber(amountText, 'Invoice amount');
    var rate = parseNumber(rateText, 'Monthly rate');
    var months = parseNumber(monthsText, 'Months late');
    var fee = amount * rate / 100 * months;
    var totalDue = amount + fee;
    return { amount: amount, rate: rate, months: months, fee: fee, totalDue: totalDue };
  }

  function latePaymentFeeText(outcome) {
    var lines = [];
    lines.push('Late Payment Fee');
    lines.push('Invoice amount: ' + money(outcome.amount));
    lines.push('Monthly rate: ' + outcome.rate + '%');
    lines.push('Months late: ' + outcome.months);
    lines.push('Late payment fee: ' + money(outcome.fee));
    lines.push('Total due: ' + money(outcome.totalDue));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { latePaymentFee: latePaymentFee, latePaymentFeeText: latePaymentFeeText, money: money };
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

  function renderChart(chartEl, outcome) {
    var rows = [
      { label: 'Invoice amount', num: outcome.amount },
      { label: 'Late fee', num: outcome.fee },
      { label: 'Total due', num: outcome.totalDue }
    ];
    var maxAmount = 0;
    var i;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'lpf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'lpf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'lpf-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = money(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell= + slug + ]');
    if (!root) { return; }
    var amount = root.querySelector('#lpf-amount');
    var rate = root.querySelector('#lpf-rate');
    var months = root.querySelector('#lpf-months');
    var result = root.querySelector('#lpf-result');
    var error = root.querySelector('#lpf-error');
    var status = root.querySelector('#lpf-status');
    var chart = root.querySelector('#lpf-chart');
    if (!result || !error || !status || !chart || !amount || !rate || !months) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = latePaymentFee(amount.value, rate.value, months.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = latePaymentFeeText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Late payment fee found.';
    }

    function clearAll() {
      amount.value = '';
      rate.value = '';
      months.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      amount.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#lpf-calc').addEventListener('click', calcNow);
    root.querySelector('#lpf-clear').addEventListener('click', clearAll);
    root.querySelector('#lpf-example').addEventListener('click', function () {
      amount.value = '1000';
      rate.value = '1';
      months.value = '2';
      calcNow();
    });
    root.querySelector('#lpf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lpf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'late-payment-fee-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
