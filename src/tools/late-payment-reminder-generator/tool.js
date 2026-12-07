(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something in.');
    }
    return raw;
  }

  function readNumber(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type a number of zero or more.');
    }
    var num = Number(raw);
    if (isNaN(num) || num < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return num;
  }

  function buildReminder(clientText, invoiceText, amountText, dueText, daysText) {
    var clientName = readText(clientText, 'Client name');
    var invoiceNumber = readText(invoiceText, 'Invoice number');
    var amountDue = readNumber(amountText, 'Amount due');
    if (amountDue <= 0) {
      throw new Error('Amount due must be more than zero.');
    }
    var dueDate = readText(dueText, 'Due date');
    var daysOverdue = readNumber(daysText, 'Days overdue');
    return { clientName: clientName, invoiceNumber: invoiceNumber, amountDue: amountDue, dueDate: dueDate, daysOverdue: daysOverdue };
  }

  function reminderText(outcome) {
    var lines = [];
    lines.push('Late payment reminder');
    lines.push('Client: ' + outcome.clientName);
    lines.push('Invoice: ' + outcome.invoiceNumber);
    lines.push('Amount due: ' + money(outcome.amountDue));
    lines.push('Due date: ' + outcome.dueDate);
    lines.push('Days overdue: ' + outcome.daysOverdue);
    lines.push('');
    lines.push('Dear ' + outcome.clientName + ',');
    lines.push('');
    lines.push('This is a friendly reminder that invoice ' + outcome.invoiceNumber + ' for ' + money(outcome.amountDue) + ' was due on ' + outcome.dueDate + ' and is now ' + outcome.daysOverdue + ' days overdue.');
    lines.push('');
    lines.push('Please arrange payment as soon as you can. If you have already paid, please ignore this message. If there is a problem with the invoice, please let us know so we can fix it together.');
    lines.push('');
    lines.push('Thank you.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Amount due', num: outcome.amountDue },
      { label: 'Days overdue', num: outcome.daysOverdue }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildReminder: buildReminder, reminderText: reminderText, chartRows: chartRows, money: money };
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
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'lp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'lp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'lp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="late-payment-reminder-generator"]');
    if (!root) { return; }
    var client = root.querySelector('#lp-client');
    var invoice = root.querySelector('#lp-invoice');
    var amount = root.querySelector('#lp-amount');
    var due = root.querySelector('#lp-due');
    var days = root.querySelector('#lp-days');
    var result = root.querySelector('#lp-result');
    var error = root.querySelector('#lp-error');
    var status = root.querySelector('#lp-status');
    var chart = root.querySelector('#lp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildReminder(client.value, invoice.value, amount.value, due.value, days.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = reminderText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Reminder built.';
    }

    function clearAll() {
      client.value = '';
      invoice.value = '';
      amount.value = '';
      due.value = '';
      days.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      client.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#lp-calc').addEventListener('click', calcNow);
    root.querySelector('#lp-clear').addEventListener('click', clearAll);
    root.querySelector('#lp-example').addEventListener('click', function () {
      client.value = 'Bright Media';
      invoice.value = 'INV-1042';
      amount.value = '250';
      due.value = '2026-11-20';
      days.value = '16';
      calcNow();
    });
    root.querySelector('#lp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'late-payment-reminder-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
