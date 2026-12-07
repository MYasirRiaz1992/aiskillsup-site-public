(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function toNumber(text, label) {
    var raw = String(text === null || text === undefined ? '' : text).trim();
    if (raw === '') {
      throw new Error(label + ' must be a number.');
    }
    var n = Number(raw);
    if (isNaN(n) || !isFinite(n)) {
      throw new Error(label + ' must be a number.');
    }
    return n;
  }

  function adjustedBalance(bookBalance, depositsInTransit, outstandingCheques) {
    var book = toNumber(bookBalance, 'The book balance');
    var deposits = toNumber(depositsInTransit, 'Deposits in transit');
    var cheques = toNumber(outstandingCheques, 'Outstanding cheques');
    if (deposits < 0) {
      throw new Error('Deposits in transit must be a number of zero or more.');
    }
    if (cheques < 0) {
      throw new Error('Outstanding cheques must be a number of zero or more.');
    }
    return book + deposits - cheques;
  }

  function reconcile(bookBalance, depositsInTransit, outstandingCheques) {
    var result = adjustedBalance(bookBalance, depositsInTransit, outstandingCheques);
    return { bookBalance: toNumber(bookBalance, 'The book balance'), depositsInTransit: toNumber(depositsInTransit, 'Deposits in transit'), outstandingCheques: toNumber(outstandingCheques, 'Outstanding cheques'), adjustedBalance: result };
  }

  function reconciliationText(outcome) {
    var lines = [];
    lines.push('Bank Reconciliation');
    lines.push('Book balance: ' + money(outcome.bookBalance));
    lines.push('Add deposits in transit: ' + money(outcome.depositsInTransit));
    lines.push('Less outstanding cheques: ' + money(outcome.outstandingCheques));
    lines.push('Adjusted balance: ' + money(outcome.adjustedBalance));
    lines.push('Compare the adjusted balance with the bank statement balance. If they match, the books and the bank agree.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { adjustedBalance: adjustedBalance, reconcile: reconcile, reconciliationText: reconciliationText, money: money };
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
      row.setAttribute('class', 'br-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].text;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'br-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'br-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="bank-reconciliation-template"]');
    if (!root) { return; }
    var book = root.querySelector('#br-book');
    var deposits = root.querySelector('#br-deposits');
    var cheques = root.querySelector('#br-cheques');
    var result = root.querySelector('#br-result');
    var error = root.querySelector('#br-error');
    var status = root.querySelector('#br-status');
    var chart = root.querySelector('#br-chart');
    if (!book || !deposits || !cheques || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = reconcile(book.value, deposits.value, cheques.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = reconciliationText(outcome);
      renderChart(chart, [
        { label: 'Book balance', num: outcome.bookBalance, text: money(outcome.bookBalance) },
        { label: 'Adjusted balance', num: outcome.adjustedBalance, text: money(outcome.adjustedBalance) }
      ]);
      status.textContent = 'The adjusted balance is ' + money(outcome.adjustedBalance) + '.';
    }

    function clearAll() {
      book.value = '';
      deposits.value = '';
      cheques.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      book.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#br-calc').addEventListener('click', calcNow);
    root.querySelector('#br-clear').addEventListener('click', clearAll);
    root.querySelector('#br-example').addEventListener('click', function () {
      book.value = '10000';
      deposits.value = '1000';
      cheques.value = '2000';
      calcNow();
    });
    root.querySelector('#br-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#br-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bank-reconciliation-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
