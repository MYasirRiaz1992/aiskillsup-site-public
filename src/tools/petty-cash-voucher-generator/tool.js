(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function buildVoucher(fields) {
    var data = fields || {};
    var amount = Number(data.amount);
    if (data.amount === '' || data.amount === null || data.amount === undefined || isNaN(amount) || !isFinite(amount) || amount <= 0) {
      throw new Error('The voucher amount must be a number above zero.');
    }
    var description = String(data.description || '').trim();
    if (description === '') {
      throw new Error('Type a description of the expense.');
    }
    var payee = String(data.payee || '').trim();
    if (payee === '') { payee = 'Not given'; }
    var dateText = String(data.date || '').trim();
    if (dateText === '') { dateText = 'Not given'; }
    var lines = [];
    lines.push('Petty Cash Voucher');
    lines.push('Date: ' + dateText);
    lines.push('Payee: ' + payee);
    lines.push('Description: ' + description);
    lines.push('Amount: ' + money(amount));
    lines.push('Approved by: ____________________');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildVoucher: buildVoucher, money: money };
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

  function renderChart(chartEl, rows) {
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
      row.setAttribute('class', 'pc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].text;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pc-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].text;
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="petty-cash-voucher-generator"]');
    if (!root) { return; }
    var amount = root.querySelector('#pc-amount');
    var payee = root.querySelector('#pc-payee');
    var description = root.querySelector('#pc-description');
    var dateInput = root.querySelector('#pc-date');
    var result = root.querySelector('#pc-result');
    var error = root.querySelector('#pc-error');
    var status = root.querySelector('#pc-status');
    var chart = root.querySelector('#pc-chart');
    if (!amount || !payee || !description || !dateInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var voucherText;
      var amountNum;
      try {
        voucherText = buildVoucher({ amount: amount.value, payee: payee.value, description: description.value, date: dateInput.value });
        amountNum = Number(amount.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = voucherText;
      renderChart(chart, [
        { label: 'Voucher amount', num: amountNum, text: money(amountNum) }
      ]);
      status.textContent = 'Voucher ready for ' + money(amountNum) + '.';
    }

    function clearAll() {
      amount.value = '';
      payee.value = '';
      description.value = '';
      dateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      amount.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pc-calc').addEventListener('click', calcNow);
    root.querySelector('#pc-clear').addEventListener('click', clearAll);
    root.querySelector('#pc-example').addEventListener('click', function () {
      amount.value = '500';
      payee.value = 'Ali';
      description.value = 'Office pens';
      dateInput.value = '2026-12-06';
      calcNow();
    });
    root.querySelector('#pc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'petty-cash-voucher-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
