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

  function takeFromLots(lots, units) {
    var remaining = units;
    var cost = 0;
    var i;
    var take;
    for (i = 0; i < lots.length; i++) {
      if (remaining <= 0) { break; }
      take = Math.min(remaining, lots[i].qty);
      cost = cost + take * lots[i].unitCost;
      remaining = remaining - take;
    }
    return cost;
  }

  function calcFifoLifo(qty1, unitCost1, qty2, unitCost2, sold) {
    var firstQty = parseAmount(qty1, 'First lot quantity');
    var firstCost = parseAmount(unitCost1, 'First lot unit cost');
    var secondQty = parseAmount(qty2, 'Second lot quantity');
    var secondCost = parseAmount(unitCost2, 'Second lot unit cost');
    var soldUnits = parseAmount(sold, 'Units sold');
    if (firstQty === 0 && secondQty === 0) {
      throw new Error('Type a quantity of more than zero for at least one lot.');
    }
    if (soldUnits === 0) {
      throw new Error('Units sold must be more than zero.');
    }
    var totalQty = firstQty + secondQty;
    if (soldUnits > totalQty) {
      throw new Error('Units sold cannot be more than the total units bought (' + totalQty + ').');
    }
    var fifoLots = [{ qty: firstQty, unitCost: firstCost }, { qty: secondQty, unitCost: secondCost }];
    var lifoLots = [{ qty: secondQty, unitCost: secondCost }, { qty: firstQty, unitCost: firstCost }];
    var fifoCogs = takeFromLots(fifoLots, soldUnits);
    var lifoCogs = takeFromLots(lifoLots, soldUnits);
    var totalCost = firstQty * firstCost + secondQty * secondCost;
    var fifoRemaining = totalCost - fifoCogs;
    var lifoRemaining = totalCost - lifoCogs;
    return { qty1: firstQty, cost1: firstCost, qty2: secondQty, cost2: secondCost, sold: soldUnits, totalQty: totalQty, totalCost: totalCost, fifoCogs: fifoCogs, lifoCogs: lifoCogs, fifoRemaining: fifoRemaining, lifoRemaining: lifoRemaining };
  }

  function fifoLifoText(outcome) {
    var lines = [];
    lines.push('FIFO and LIFO Calculator');
    lines.push('First lot: ' + outcome.qty1 + ' units at ' + money(outcome.cost1));
    lines.push('Second lot: ' + outcome.qty2 + ' units at ' + money(outcome.cost2));
    lines.push('Units sold: ' + outcome.sold);
    lines.push('FIFO cost of goods sold: ' + money(outcome.fifoCogs));
    lines.push('LIFO cost of goods sold: ' + money(outcome.lifoCogs));
    lines.push('Stock left under FIFO: ' + money(outcome.fifoRemaining));
    lines.push('Stock left under LIFO: ' + money(outcome.lifoRemaining));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseAmount: parseAmount, takeFromLots: takeFromLots, calcFifoLifo: calcFifoLifo, fifoLifoText: fifoLifoText, money: money };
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
      { label: 'FIFO cost of goods sold', num: outcome.fifoCogs },
      { label: 'LIFO cost of goods sold', num: outcome.lifoCogs }
    ];
    var maxAmount = outcome.fifoCogs;
    if (outcome.lifoCogs > maxAmount) { maxAmount = outcome.lifoCogs; }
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
      row.setAttribute('class', 'fl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="fifo-and-lifo-calculator"]');
    if (!root) { return; }
    var fl_qty1 = root.querySelector('#fl-qty1');
    var fl_cost1 = root.querySelector('#fl-cost1');
    var fl_qty2 = root.querySelector('#fl-qty2');
    var fl_cost2 = root.querySelector('#fl-cost2');
    var fl_sold = root.querySelector('#fl-sold');
    var result = root.querySelector('#fl-result');
    var error = root.querySelector('#fl-error');
    var status = root.querySelector('#fl-status');
    var chart = root.querySelector('#fl-chart');
    if (!fl_qty1 || !fl_cost1 || !fl_qty2 || !fl_cost2 || !fl_sold || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcFifoLifo(fl_qty1.value, fl_cost1.value, fl_qty2.value, fl_cost2.value, fl_sold.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = fifoLifoText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'FIFO cost of goods sold is ' + money(outcome.fifoCogs) + ' and LIFO cost of goods sold is ' + money(outcome.lifoCogs) + '.';
    }

    function clearAll() {
      fl_qty1.value = '';
      fl_cost1.value = '';
      fl_qty2.value = '';
      fl_cost2.value = '';
      fl_sold.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      fl_qty1.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fl-calc').addEventListener('click', calcNow);
    root.querySelector('#fl-clear').addEventListener('click', clearAll);
    root.querySelector('#fl-example').addEventListener('click', function () {
      fl_qty1.value = '10';
      fl_cost1.value = '10';
      fl_qty2.value = '10';
      fl_cost2.value = '12';
      fl_sold.value = '15';
      calcNow();
    });
    root.querySelector('#fl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'fifo-and-lifo-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
