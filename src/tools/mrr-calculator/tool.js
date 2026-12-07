(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function percentText(n) {
    return Number(n).toFixed(2) + '%';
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

  function calcMRR(customersText, priceText) {
    var customerCount = readNumber(customersText, 'Paying customers');
    var priceAmount = readNumber(priceText, 'Price per month');
    if (customerCount <= 0) {
      throw new Error('Paying customers must be more than zero.');
    }
    var mrrAmount = customerCount * priceAmount;
    return { customerCount: customerCount, priceAmount: priceAmount, mrrAmount: mrrAmount };
  }

  function mrrText(outcome) {
    var lines = [];
    lines.push('Monthly Recurring Revenue');
    lines.push('Paying customers: ' + outcome.customerCount);
    lines.push('Price per month: ' + money(outcome.priceAmount));
    lines.push('Monthly recurring revenue: ' + money(outcome.mrrAmount));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Paying customers', num: outcome.customerCount, text: String(outcome.customerCount) },
      { label: 'Price per month', num: outcome.priceAmount, text: money(outcome.priceAmount) },
      { label: 'Monthly recurring revenue', num: outcome.mrrAmount, text: money(outcome.mrrAmount) }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcMRR: calcMRR, mrrText: mrrText, chartRows: chartRows, money: money };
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
      row.setAttribute('class', 'mrr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].text;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mrr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mrr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="mrr-calculator"]');
    if (!root) { return; }
    var firstInput = root.querySelector('#mrr-first');
    var secondInput = root.querySelector('#mrr-second');
    var result = root.querySelector('#mrr-result');
    var error = root.querySelector('#mrr-error');
    var status = root.querySelector('#mrr-status');
    var chart = root.querySelector('#mrr-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcMRR(firstInput.value, secondInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = mrrText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Monthly recurring revenue calculated.';
    }

    function clearAll() {
      firstInput.value = '';
      secondInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      firstInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mrr-calc').addEventListener('click', calcNow);
    root.querySelector('#mrr-clear').addEventListener('click', clearAll);
    root.querySelector('#mrr-example').addEventListener('click', function () {
      firstInput.value = '100';
      secondInput.value = '50';
      calcNow();
    });
    root.querySelector('#mrr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mrr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'mrr-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
