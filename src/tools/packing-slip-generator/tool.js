(function () {
  'use strict';

  function parseItems(itemsText) {
    if (itemsText === undefined || itemsText === null) {
      throw new Error('Items are empty. Type at least one item.');
    }
    var rawLines = String(itemsText).split('\n');
    var items = [];
    var i;
    var line;
    var qty;
    var match;
    var name;
    for (i = 0; i < rawLines.length; i++) {
      line = rawLines[i].trim();
      if (line === '') { continue; }
      match = line.match(/^(.*?)\s*x\s*(\d+)\s*$/i);
      if (match) {
        name = match[1].trim();
        qty = parseInt(match[2], 10);
        if (name === '') {
          throw new Error('An item line has a quantity but no item name.');
        }
        items.push({ name: name, qty: qty, line: line });
      } else {
        items.push({ name: line, qty: 1, line: line });
      }
    }
    if (items.length === 0) {
      throw new Error('Items are empty. Type at least one item.');
    }
    return items;
  }

  function buildSlip(orderText, customerText, itemsText) {
    if (orderText === undefined || orderText === null || String(orderText).trim() === '') {
      throw new Error('Order number is empty. Type an order number.');
    }
    if (customerText === undefined || customerText === null || String(customerText).trim() === '') {
      throw new Error('Customer name is empty. Type a customer name.');
    }
    var items = parseItems(itemsText);
    var totalQty = 0;
    var i;
    for (i = 0; i < items.length; i++) { totalQty = totalQty + items[i].qty; }
    return { order: String(orderText).trim(), customer: String(customerText).trim(), items: items, totalQty: totalQty };
  }

  function slipText(outcome) {
    var lines = [];
    var i;
    lines.push('Packing slip');
    lines.push('Order: ' + outcome.order);
    lines.push('Customer: ' + outcome.customer);
    lines.push('Items:');
    for (i = 0; i < outcome.items.length; i++) {
      lines.push(outcome.items[i].name + ' x' + outcome.items[i].qty);
    }
    lines.push('Total items: ' + outcome.totalQty);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Item lines', num: outcome.items.length },
      { label: 'Total quantity', num: outcome.totalQty }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildSlip: buildSlip, parseItems: parseItems, slipText: slipText, chartRows: chartRows };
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
      row.setAttribute('class', 'ps-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ps-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ps-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="packing-slip-generator"]');
    if (!root) { return; }
    var orderInput = root.querySelector('#ps-order');
    var customerInput = root.querySelector('#ps-customer');
    var itemsInput = root.querySelector('#ps-items');
    var result = root.querySelector('#ps-result');
    var error = root.querySelector('#ps-error');
    var status = root.querySelector('#ps-status');
    var chart = root.querySelector('#ps-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildSlip(orderInput.value, customerInput.value, itemsInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = slipText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Packing slip made.';
    }

    function clearAll() {
      orderInput.value = '';
      customerInput.value = '';
      itemsInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      orderInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ps-calc').addEventListener('click', calcNow);
    root.querySelector('#ps-clear').addEventListener('click', clearAll);
    root.querySelector('#ps-example').addEventListener('click', function () {
      orderInput.value = 'ORD-1001';
      customerInput.value = 'Sara';
      itemsInput.value = 'Notebook x2\nPen x5';
      calcNow();
    });
    root.querySelector('#ps-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ps-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'packing-slip-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
