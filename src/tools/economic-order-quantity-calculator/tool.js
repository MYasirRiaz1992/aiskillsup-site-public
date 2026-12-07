(function () {
  'use strict';

  function parseNonNegative(raw, label) {
    var text = raw === undefined || raw === null ? '' : String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' must not be negative. Type 0 or more.');
    }
    return num;
  }

  function parsePositive(raw, label) {
    var num = parseNonNegative(raw, label);
    if (num <= 0) {
      throw new Error(label + ' must be more than 0.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcOrderQuantity(demandText, orderText, holdingText) {
    var demand = parsePositive(demandText, 'Annual demand');
    var order = parseNonNegative(orderText, 'Order cost');
    var holding = parsePositive(holdingText, 'Holding cost');
    var qty = roundTwo(Math.sqrt(2 * demand * order / holding));
    return { demand: demand, order: order, holding: holding, qty: qty };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Economic order quantity');
    lines.push('Annual demand: ' + outcome.demand + ' units');
    lines.push('Order cost: ' + outcome.order);
    lines.push('Holding cost per unit per year: ' + outcome.holding);
    lines.push('Economic order quantity: ' + outcome.qty.toFixed(2) + ' units');
    lines.push('Formula: the square root of (2 times annual demand times order cost divided by holding cost).');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Annual demand', num: outcome.demand },
      { label: 'Order cost', num: outcome.order },
      { label: 'Economic order quantity', num: outcome.qty }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcOrderQuantity: calcOrderQuantity, resultText: resultText, chartRows: chartRows };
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
      row.setAttribute('class', 'eq-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'eq-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'eq-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="economic-order-quantity-calculator"]');
    if (!root) { return; }
    var demandInput = root.querySelector('#eq-demand');
    var orderInput = root.querySelector('#eq-order');
    var holdingInput = root.querySelector('#eq-holding');
    var result = root.querySelector('#eq-result');
    var error = root.querySelector('#eq-error');
    var status = root.querySelector('#eq-status');
    var chart = root.querySelector('#eq-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcOrderQuantity(demandInput.value, orderInput.value, holdingInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Order quantity worked out.';
    }

    function clearAll() {
      demandInput.value = '';
      orderInput.value = '';
      holdingInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      demandInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#eq-calc').addEventListener('click', calcNow);
    root.querySelector('#eq-clear').addEventListener('click', clearAll);
    root.querySelector('#eq-example').addEventListener('click', function () {
      demandInput.value = '1200';
      orderInput.value = '50';
      holdingInput.value = '2';
      calcNow();
    });
    root.querySelector('#eq-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#eq-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'economic-order-quantity-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
