(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function readAmount(raw) {
    var text = String(raw || '').trim();
    if (text === '') {
      throw new Error('Type the amount paid.');
    }
    var amount = Number(text);
    if (isNaN(amount)) {
      throw new Error('The amount must be a number.');
    }
    if (amount < 0) {
      throw new Error('The amount must be zero or more.');
    }
    return amount;
  }

  function readText(raw, label) {
    var text = String(raw || '').trim();
    if (text === '') {
      throw new Error('Type ' + label + '.');
    }
    return text;
  }

  function generateReceipt(amountRaw, payerRaw, descriptionRaw) {
    var amount = readAmount(amountRaw);
    var payer = readText(payerRaw, 'who paid');
    var description = readText(descriptionRaw, 'a short description');
    return { amount: amount, payer: payer, description: description, total: amount };
  }

  function receiptText(outcome) {
    var lines = [];
    lines.push('Receipt');
    lines.push('Received from: ' + outcome.payer);
    lines.push('Description: ' + outcome.description);
    lines.push('Amount: ' + money(outcome.amount));
    lines.push('Total: ' + money(outcome.total));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateReceipt: generateReceipt, receiptText: receiptText, money: money, readAmount: readAmount };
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
      { label: 'Receipt amount', num: outcome.amount }
    ];
    var maxAmount = outcome.amount;
    if (maxAmount <= 0) { maxAmount = 1; }
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'rg-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rg-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="receipt-generator"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#rg-amount');
    var payerInput = root.querySelector('#rg-payer');
    var descriptionInput = root.querySelector('#rg-description');
    var result = root.querySelector('#rg-result');
    var error = root.querySelector('#rg-error');
    var status = root.querySelector('#rg-status');
    var chart = root.querySelector('#rg-chart');
    if (!amountInput || !payerInput || !descriptionInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = generateReceipt(amountInput.value, payerInput.value, descriptionInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = receiptText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Receipt ready for ' + money(outcome.total) + '.';
    }

    function clearAll() {
      amountInput.value = '';
      payerInput.value = '';
      descriptionInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      amountInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rg-calc').addEventListener('click', calcNow);
    root.querySelector('#rg-clear').addEventListener('click', clearAll);
    root.querySelector('#rg-example').addEventListener('click', function () {
      amountInput.value = '500';
      payerInput.value = 'Ali Khan';
      descriptionInput.value = 'Consulting fee';
      calcNow();
    });
    root.querySelector('#rg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'receipt-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
