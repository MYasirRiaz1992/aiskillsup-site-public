(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function readText(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type something for it.');
    }
    return raw;
  }

  function parseItems(text) {
    var items = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var first;
    var second;
    var name;
    var quantity;
    var price;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      first = line.indexOf('=');
      second = line.indexOf('=', first + 1);
      if (first <= 0 || second <= first + 1 || line.indexOf('=', second + 1) !== -1) {
        throw new Error('Each item line needs the form name=quantity=price, for example Pens=10=50.');
      }
      name = line.slice(0, first).trim();
      quantity = Number(line.slice(first + 1, second).trim());
      price = Number(line.slice(second + 1).trim());
      if (name === '') {
        throw new Error('Each item line needs a name before the first equals sign.');
      }
      if (isNaN(quantity) || quantity <= 0) {
        throw new Error('Each item quantity must be a number above zero.');
      }
      if (isNaN(price) || price < 0) {
        throw new Error('Each item price must be a number of zero or more.');
      }
      items.push({ name: name, quantity: quantity, price: price, lineTotal: quantity * price });
    }
    return items;
  }

  function buildProformaInvoice(customerText, dateText, itemsText) {
    var customer = readText(customerText, 'Customer');
    var date = readText(dateText, 'Invoice date');
    var items = parseItems(itemsText);
    if (items.length === 0) {
      throw new Error('Type at least one item.');
    }
    var total = 0;
    var i;
    for (i = 0; i < items.length; i++) {
      total = total + items[i].lineTotal;
    }
    return { customer: customer, date: date, items: items, total: total };
  }

  function proformaInvoiceText(outcome) {
    var lines = [];
    var i;
    lines.push('Proforma Invoice');
    lines.push('Customer: ' + outcome.customer);
    lines.push('Invoice date: ' + outcome.date);
    lines.push('Items:');
    for (i = 0; i < outcome.items.length; i++) {
      lines.push('  ' + outcome.items[i].name + ': ' + outcome.items[i].quantity + ' x ' + money(outcome.items[i].price) + ' = ' + money(outcome.items[i].lineTotal));
    }
    lines.push('Total: ' + money(outcome.total));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.items.length; i++) {
      rows.push({ label: outcome.items[i].name, num: outcome.items[i].lineTotal });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseItems: parseItems, buildProformaInvoice: buildProformaInvoice, proformaInvoiceText: proformaInvoiceText, chartRows: chartRows, money: money };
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
      row.setAttribute('class', 'pi-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pi-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pi-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="proforma-invoice-generator"]');
    if (!root) { return; }
    var customer = root.querySelector('#pi-customer');
    var date = root.querySelector('#pi-date');
    var items = root.querySelector('#pi-items');
    var result = root.querySelector('#pi-result');
    var error = root.querySelector('#pi-error');
    var status = root.querySelector('#pi-status');
    var chart = root.querySelector('#pi-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildProformaInvoice(customer.value, date.value, items.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = proformaInvoiceText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Proforma invoice generated.';
    }

    function clearAll() {
      customer.value = '';
      date.value = '';
      items.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      customer.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pi-calc').addEventListener('click', calcNow);
    root.querySelector('#pi-clear').addEventListener('click', clearAll);
    root.querySelector('#pi-example').addEventListener('click', function () {
      customer.value = 'Sara Ahmed';
      date.value = '2026-12-06';
      items.value = 'Pens=10=50';
      calcNow();
    });
    root.querySelector('#pi-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pi-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'proforma-invoice-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
