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

  function calcCartRate(cartsRaw, ordersRaw) {
    var carts = parseNum(cartsRaw, 'Carts started', false);
    var orders = parseNum(ordersRaw, 'Orders completed', true);
    if (orders > carts) {
      throw new Error('Orders completed cannot be more than carts started.');
    }
    var abandoned = carts - orders;
    var rate = roundTwo(abandoned / carts * 100);
    return { carts: carts, orders: orders, abandoned: abandoned, rate: rate };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Cart abandonment rate');
    lines.push('Carts started: ' + outcome.carts);
    lines.push('Orders completed: ' + outcome.orders);
    lines.push('Carts abandoned: ' + outcome.abandoned);
    lines.push('Cart abandonment rate: ' + outcome.rate + '%');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Carts started', num: outcome.carts },
      { label: 'Orders completed', num: outcome.orders },
      { label: 'Carts abandoned', num: outcome.abandoned }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCartRate: calcCartRate, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'ca-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ca-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ca-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="cart-abandonment-rate-calculator"]');
    if (!root) { return; }
    var cartsInput = root.querySelector('#ca-carts');
    var ordersInput = root.querySelector('#ca-orders');
    var result = root.querySelector('#ca-result');
    var error = root.querySelector('#ca-error');
    var status = root.querySelector('#ca-status');
    var chart = root.querySelector('#ca-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCartRate(cartsInput.value, ordersInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Cart abandonment rate calculated.';
    }

    function clearAll() {
      cartsInput.value = '';
      ordersInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      cartsInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ca-calc').addEventListener('click', calcNow);
    root.querySelector('#ca-clear').addEventListener('click', clearAll);
    root.querySelector('#ca-example').addEventListener('click', function () {
      cartsInput.value = '100';
      ordersInput.value = '30';
      calcNow();
    });
    root.querySelector('#ca-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ca-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cart-abandonment-rate-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
