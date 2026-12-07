(function () {
  'use strict';

  function parseNum(raw, label, allowZero) {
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
      throw new Error(label + ' cannot be negative. Type zero or more.');
    }
    if (!allowZero && num === 0) {
      throw new Error(label + ' must be more than zero.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcAverageOrder(revenueRaw, ordersRaw) {
    var revenue = parseNum(revenueRaw, 'Total revenue', true);
    var orders = parseNum(ordersRaw, 'Number of orders', false);
    var average = roundTwo(revenue / orders);
    return { revenue: revenue, orders: orders, average: average };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Average order value');
    lines.push('Total revenue: ' + outcome.revenue);
    lines.push('Number of orders: ' + outcome.orders);
    lines.push('Average order value: ' + outcome.average);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Total revenue', num: outcome.revenue },
      { label: 'Average order', num: outcome.average }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcAverageOrder: calcAverageOrder, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'aov-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'aov-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'aov-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="average-order-value-calculator"]');
    if (!root) { return; }
    var revenueInput = root.querySelector('#aov-revenue');
    var ordersInput = root.querySelector('#aov-orders');
    var result = root.querySelector('#aov-result');
    var error = root.querySelector('#aov-error');
    var status = root.querySelector('#aov-status');
    var chart = root.querySelector('#aov-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcAverageOrder(revenueInput.value, ordersInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Average order value calculated.';
    }

    function clearAll() {
      revenueInput.value = '';
      ordersInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      revenueInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#aov-calc').addEventListener('click', calcNow);
    root.querySelector('#aov-clear').addEventListener('click', clearAll);
    root.querySelector('#aov-example').addEventListener('click', function () {
      revenueInput.value = '5000';
      ordersInput.value = '100';
      calcNow();
    });
    root.querySelector('#aov-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#aov-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'average-order-value-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
