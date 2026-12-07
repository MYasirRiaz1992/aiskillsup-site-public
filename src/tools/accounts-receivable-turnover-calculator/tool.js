(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseAmount(raw, label) {
    if (raw === null || raw === undefined || String(raw).trim() === '') {
      throw new Error(label + ' is empty. Type a number of zero or more.');
    }
    var amount = Number(raw);
    if (isNaN(amount) || amount < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return amount;
  }

  function calcReceivablesTurnover(sales, receivables) {
    var salesAmount = parseAmount(sales, 'Net credit sales');
    var receivablesAmount = parseAmount(receivables, 'Average accounts receivable');
    if (receivablesAmount === 0) {
      throw new Error('Average accounts receivable must be more than zero to work out turnover.');
    }
    var turnover = salesAmount / receivablesAmount;
    var daysOutstanding = 365 / turnover;
    return { sales: salesAmount, receivables: receivablesAmount, turnover: turnover, daysOutstanding: daysOutstanding };
  }

  function receivablesTurnoverText(outcome) {
    var lines = [];
    lines.push('Accounts Receivable Turnover Calculator');
    lines.push('Net credit sales: ' + money(outcome.sales));
    lines.push('Average accounts receivable: ' + money(outcome.receivables));
    lines.push('Receivables turnover: ' + outcome.turnover.toFixed(2) + ' times');
    if (outcome.turnover > 0) {
      lines.push('Days sales outstanding: about ' + Math.round(outcome.daysOutstanding) + ' days.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseAmount: parseAmount, calcReceivablesTurnover: calcReceivablesTurnover, receivablesTurnoverText: receivablesTurnoverText, money: money };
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
      { label: 'Net credit sales', num: outcome.sales },
      { label: 'Average receivables', num: outcome.receivables }
    ];
    var maxAmount = outcome.sales;
    if (outcome.receivables > maxAmount) { maxAmount = outcome.receivables; }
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
      row.setAttribute('class', 'ar-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ar-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ar-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="accounts-receivable-turnover-calculator"]');
    if (!root) { return; }
    var ar_sales = root.querySelector('#ar-sales');
    var ar_receivables = root.querySelector('#ar-receivables');
    var result = root.querySelector('#ar-result');
    var error = root.querySelector('#ar-error');
    var status = root.querySelector('#ar-status');
    var chart = root.querySelector('#ar-chart');
    if (!ar_sales || !ar_receivables || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcReceivablesTurnover(ar_sales.value, ar_receivables.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = receivablesTurnoverText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Receivables turnover is ' + outcome.turnover.toFixed(2) + ' times.';
    }

    function clearAll() {
      ar_sales.value = '';
      ar_receivables.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      ar_sales.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ar-calc').addEventListener('click', calcNow);
    root.querySelector('#ar-clear').addEventListener('click', clearAll);
    root.querySelector('#ar-example').addEventListener('click', function () {
      ar_sales.value = '120000';
      ar_receivables.value = '20000';
      calcNow();
    });
    root.querySelector('#ar-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ar-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'accounts-receivable-turnover-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
