(function () {
  'use strict';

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
    var pos;
    var name;
    var quantity;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0 || line.indexOf('=', pos + 1) !== -1) {
        throw new Error('Each item line needs the form name=quantity, for example Pens=10.');
      }
      name = line.slice(0, pos).trim();
      quantity = Number(line.slice(pos + 1).trim());
      if (name === '') {
        throw new Error('Each item line needs a name before the equals sign.');
      }
      if (isNaN(quantity) || quantity <= 0) {
        throw new Error('Each item quantity must be a number above zero.');
      }
      items.push({ name: name, quantity: quantity });
    }
    return items;
  }

  function buildDeliveryNote(recipientText, dateText, itemsText) {
    var recipient = readText(recipientText, 'Recipient');
    var date = readText(dateText, 'Delivery date');
    var items = parseItems(itemsText);
    if (items.length === 0) {
      throw new Error('Type at least one item.');
    }
    var totalQuantity = 0;
    var i;
    for (i = 0; i < items.length; i++) {
      totalQuantity = totalQuantity + items[i].quantity;
    }
    return { recipient: recipient, date: date, items: items, totalQuantity: totalQuantity };
  }

  function deliveryNoteText(outcome) {
    var lines = [];
    var i;
    lines.push('Delivery Note');
    lines.push('Recipient: ' + outcome.recipient);
    lines.push('Delivery date: ' + outcome.date);
    lines.push('Items:');
    for (i = 0; i < outcome.items.length; i++) {
      lines.push('  ' + outcome.items[i].name + ': ' + outcome.items[i].quantity + ' units');
    }
    lines.push('Total units: ' + outcome.totalQuantity);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.items.length; i++) {
      rows.push({ label: outcome.items[i].name, num: outcome.items[i].quantity });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseItems: parseItems, buildDeliveryNote: buildDeliveryNote, deliveryNoteText: deliveryNoteText, chartRows: chartRows };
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
      row.setAttribute('class', 'dn-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num + ' units';
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'dn-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'dn-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="delivery-note-generator"]');
    if (!root) { return; }
    var recipient = root.querySelector('#dn-recipient');
    var date = root.querySelector('#dn-date');
    var items = root.querySelector('#dn-items');
    var result = root.querySelector('#dn-result');
    var error = root.querySelector('#dn-error');
    var status = root.querySelector('#dn-status');
    var chart = root.querySelector('#dn-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildDeliveryNote(recipient.value, date.value, items.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = deliveryNoteText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Delivery note generated.';
    }

    function clearAll() {
      recipient.value = '';
      date.value = '';
      items.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      recipient.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#dn-calc').addEventListener('click', calcNow);
    root.querySelector('#dn-clear').addEventListener('click', clearAll);
    root.querySelector('#dn-example').addEventListener('click', function () {
      recipient.value = 'Sara Ahmed';
      date.value = '2026-12-06';
      items.value = 'Pens=10';
      calcNow();
    });
    root.querySelector('#dn-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#dn-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'delivery-note-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
