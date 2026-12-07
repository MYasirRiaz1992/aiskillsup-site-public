(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' cannot be below zero. Type zero or more.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcProfit(sellingText, costText, feesText) {
    var selling = parseNum(sellingText, 'Selling price');
    var cost = parseNum(costText, 'Product cost');
    var fees = parseNum(feesText, 'Fees');
    var profit = roundTwo(selling - cost - fees);
    var margin = 0;
    if (selling > 0) {
      margin = roundTwo(profit / selling * 100);
    }
    return { selling: selling, cost: cost, fees: fees, profit: profit, margin: margin };
  }

  function profitText(outcome) {
    var lines = [];
    lines.push('Dropshipping profit');
    lines.push('Selling price: ' + outcome.selling);
    lines.push('Product cost: ' + outcome.cost);
    lines.push('Fees: ' + outcome.fees);
    lines.push('Profit: ' + outcome.profit);
    lines.push('Margin: ' + outcome.margin + '%');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Profit', num: outcome.profit },
      { label: 'Product cost', num: outcome.cost },
      { label: 'Fees', num: outcome.fees }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcProfit: calcProfit, profitText: profitText, chartRows: chartRows };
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
      row.setAttribute('class', 'dp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'dp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'dp-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="dropshipping-profit-calculator"]');
    if (!root) { return; }
    var sellingInput = root.querySelector('#dp-selling');
    var costInput = root.querySelector('#dp-cost');
    var feesInput = root.querySelector('#dp-fees');
    var result = root.querySelector('#dp-result');
    var error = root.querySelector('#dp-error');
    var status = root.querySelector('#dp-status');
    var chart = root.querySelector('#dp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcProfit(sellingInput.value, costInput.value, feesInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = profitText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Profit calculated.';
    }

    function clearAll() {
      sellingInput.value = '';
      costInput.value = '';
      feesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      sellingInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dp-calc').addEventListener('click', calcNow);
    root.querySelector('#dp-clear').addEventListener('click', clearAll);
    root.querySelector('#dp-example').addEventListener('click', function () {
      sellingInput.value = '50';
      costInput.value = '30';
      feesInput.value = '5';
      calcNow();
    });
    root.querySelector('#dp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'dropshipping-profit-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
