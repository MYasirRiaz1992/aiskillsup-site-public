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

  function calcInventoryTurnover(cogs, inventory) {
    var cogsAmount = parseAmount(cogs, 'Cost of goods sold');
    var inventoryAmount = parseAmount(inventory, 'Average inventory');
    if (inventoryAmount === 0) {
      throw new Error('Average inventory must be more than zero to work out turnover.');
    }
    var turnover = cogsAmount / inventoryAmount;
    var daysInInventory = 365 / turnover;
    return { cogs: cogsAmount, inventory: inventoryAmount, turnover: turnover, daysInInventory: daysInInventory };
  }

  function inventoryTurnoverText(outcome) {
    var lines = [];
    lines.push('Inventory Turnover Calculator');
    lines.push('Cost of goods sold: ' + money(outcome.cogs));
    lines.push('Average inventory: ' + money(outcome.inventory));
    lines.push('Inventory turnover: ' + outcome.turnover.toFixed(2) + ' times');
    if (outcome.turnover > 0) {
      lines.push('Days in inventory: about ' + Math.round(outcome.daysInInventory) + ' days.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseAmount: parseAmount, calcInventoryTurnover: calcInventoryTurnover, inventoryTurnoverText: inventoryTurnoverText, money: money };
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
      { label: 'Cost of goods sold', num: outcome.cogs },
      { label: 'Average inventory', num: outcome.inventory }
    ];
    var maxAmount = outcome.cogs;
    if (outcome.inventory > maxAmount) { maxAmount = outcome.inventory; }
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
      row.setAttribute('class', 'it-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'it-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'it-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="inventory-turnover-calculator"]');
    if (!root) { return; }
    var it_cogs = root.querySelector('#it-cogs');
    var it_inventory = root.querySelector('#it-inventory');
    var result = root.querySelector('#it-result');
    var error = root.querySelector('#it-error');
    var status = root.querySelector('#it-status');
    var chart = root.querySelector('#it-chart');
    if (!it_cogs || !it_inventory || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcInventoryTurnover(it_cogs.value, it_inventory.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = inventoryTurnoverText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Inventory turnover is ' + outcome.turnover.toFixed(2) + ' times.';
    }

    function clearAll() {
      it_cogs.value = '';
      it_inventory.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      it_cogs.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#it-calc').addEventListener('click', calcNow);
    root.querySelector('#it-clear').addEventListener('click', clearAll);
    root.querySelector('#it-example').addEventListener('click', function () {
      it_cogs.value = '60000';
      it_inventory.value = '10000';
      calcNow();
    });
    root.querySelector('#it-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#it-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'inventory-turnover-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
