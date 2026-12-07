(function () {
  'use strict';

  function clean(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function money(n) {
    return '$' + n.toFixed(2);
  }

  function moneyValue(n) {
    return n.toFixed(2);
  }

  // Builds an invoice from the business and client details and the line
  // items. Each item total is quantity times unit price.
  function buildInvoice(data) {
    data = data || {};
    var items = [];
    (data.items || []).forEach(function (item) {
      if (!item) { return; }
      var desc = clean(item.description);
      var qty = Number(item.quantity);
      var price = Number(item.price);
      if (isNaN(qty) || qty < 0) { qty = 0; }
      if (isNaN(price) || price < 0) { price = 0; }
      if (!desc && qty === 0 && price === 0) { return; }
      var lineTotal = Math.round(qty * price * 100) / 100;
      items.push({ description: desc, quantity: qty, price: price, lineTotal: lineTotal });
    });
    var total = 0;
    items.forEach(function (item) { total += item.lineTotal; });
    total = Math.round(total * 100) / 100;
    var lines = [];
    lines.push('Invoice ' + (clean(data.number) || ''));
    if (clean(data.business)) { lines.push('Business: ' + clean(data.business)); }
    if (clean(data.client)) { lines.push('Client: ' + clean(data.client)); }
    if (clean(data.date)) { lines.push('Date: ' + clean(data.date)); }
    lines.push('Items');
    items.forEach(function (item, index) {
      lines.push((index + 1) + '. ' + (item.description || 'Item') + ', ' + item.quantity + ' x ' + moneyValue(item.price) + ' = ' + moneyValue(item.lineTotal));
    });
    lines.push('Total: ' + moneyValue(total));
    return { text: lines.join('\n'), items: items, total: total, itemCount: items.length };
  }

  function invoiceVisual(data) {
    var built = buildInvoice(data);
    if (built.itemCount === 0) { return null; }
    return {
      items: built.itemCount,
      total: built.total,
      text: built.itemCount + ' items, total ' + money(built.total)
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildInvoice: buildInvoice, invoiceVisual: invoiceVisual, money: money };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="invoice-generator"]');
    if (!root) { return; }
    var businessInput = root.querySelector('#ig-business');
    var clientInput = root.querySelector('#ig-client');
    var numberInput = root.querySelector('#ig-number');
    var dateInput = root.querySelector('#ig-date');
    var result = root.querySelector('#ig-result');
    var error = root.querySelector('#ig-error');
    var status = root.querySelector('#ig-status');
    var visualEmpty = root.querySelector('#ig-visual-empty');
    var visualContent = root.querySelector('#ig-visual-content');
    var visualText = root.querySelector('#ig-visual-text');
    var prevBusiness = root.querySelector('#ig-prev-business');
    var prevClient = root.querySelector('#ig-prev-client');
    var prevNumber = root.querySelector('#ig-prev-number');
    var prevDate = root.querySelector('#ig-prev-date');
    var prevItems = root.querySelector('#ig-prev-items');
    var prevTotal = root.querySelector('#ig-prev-total');
    if (!businessInput || !clientInput || !numberInput || !dateInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !prevBusiness || !prevClient || !prevNumber || !prevDate || !prevItems || !prevTotal) { return; }

    function itemInput(n, field) {
      return root.querySelector('#ig-item' + n + '-' + field);
    }

    function collectData() {
      var items = [];
      for (var n = 1; n <= 5; n++) {
        items.push({
          description: itemInput(n, 'desc').value,
          quantity: itemInput(n, 'qty').value,
          price: itemInput(n, 'price').value
        });
      }
      return {
        business: businessInput.value,
        client: clientInput.value,
        number: numberInput.value,
        date: dateInput.value,
        items: items
      };
    }

    function renderVisual(data, built, raw) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      prevBusiness.textContent = clean(raw.business) ? 'Business: ' + clean(raw.business) : '';
      prevClient.textContent = clean(raw.client) ? 'Client: ' + clean(raw.client) : '';
      prevNumber.textContent = clean(raw.number) ? 'Invoice ' + clean(raw.number) : '';
      prevDate.textContent = clean(raw.date) ? 'Date: ' + clean(raw.date) : '';
      while (prevItems.firstChild) { prevItems.removeChild(prevItems.firstChild); }
      built.items.forEach(function (item, index) {
        var li = document.createElement('li');
        li.textContent = (index + 1) + '. ' + (item.description || 'Item') + ', ' + item.quantity + ' x ' + moneyValue(item.price) + ' = ' + moneyValue(item.lineTotal);
        prevItems.appendChild(li);
      });
      prevTotal.textContent = 'Total: ' + money(built.total);
    }

    function build() {
      error.textContent = '';
      status.textContent = '';
      var data = collectData();
      var built = buildInvoice(data);
      if (built.itemCount === 0) {
        error.textContent = 'Add at least one item first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = built.text;
      renderVisual(invoiceVisual(data), built, data);
    }
    root.querySelector('#ig-build').addEventListener('click', build);

    function clearAll() {
      businessInput.value = '';
      clientInput.value = '';
      numberInput.value = '';
      dateInput.value = '';
      for (var n = 1; n <= 5; n++) {
        itemInput(n, 'desc').value = '';
        itemInput(n, 'qty').value = '';
        itemInput(n, 'price').value = '';
      }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      businessInput.focus();
    }
    root.querySelector('#ig-clear').addEventListener('click', clearAll);

    var textInputs = [businessInput, clientInput, numberInput, dateInput];
    for (var m = 1; m <= 5; m++) {
      textInputs.push(itemInput(m, 'desc'));
      textInputs.push(itemInput(m, 'qty'));
      textInputs.push(itemInput(m, 'price'));
    }
    textInputs.forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); build(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#ig-example').addEventListener('click', function () {
      businessInput.value = 'Bright Media';
      clientInput.value = 'Green Shop';
      numberInput.value = 'INV-001';
      dateInput.value = '2026-12-06';
      itemInput(1, 'desc').value = 'Web design';
      itemInput(1, 'qty').value = '3';
      itemInput(1, 'price').value = '10';
      itemInput(2, 'desc').value = 'Logo design';
      itemInput(2, 'qty').value = '3';
      itemInput(2, 'price').value = '10';
      build();
    });
    root.querySelector('#ig-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ig-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'invoice.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
