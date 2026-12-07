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

  function calcCostOfGoodsSold(opening, purchases, closing) {
    var openingAmount = parseAmount(opening, 'Opening inventory');
    var purchasesAmount = parseAmount(purchases, 'Purchases');
    var closingAmount = parseAmount(closing, 'Closing inventory');
    var goodsAvailable = openingAmount + purchasesAmount;
    var cogsAmount = goodsAvailable - closingAmount;
    if (cogsAmount < 0) {
      throw new Error('Closing inventory is more than goods available for sale. Check the closing inventory amount.');
    }
    return { opening: openingAmount, purchases: purchasesAmount, closing: closingAmount, goodsAvailable: goodsAvailable, cogs: cogsAmount };
  }

  function costOfGoodsSoldText(outcome) {
    var lines = [];
    lines.push('Cost of Goods Sold Calculator');
    lines.push('Opening inventory: ' + money(outcome.opening));
    lines.push('Purchases: ' + money(outcome.purchases));
    lines.push('Goods available for sale: ' + money(outcome.goodsAvailable));
    lines.push('Closing inventory: ' + money(outcome.closing));
    lines.push('Cost of goods sold: ' + money(outcome.cogs));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseAmount: parseAmount, calcCostOfGoodsSold: calcCostOfGoodsSold, costOfGoodsSoldText: costOfGoodsSoldText, money: money };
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
      { label: 'Goods available for sale', num: outcome.goodsAvailable },
      { label: 'Closing inventory', num: outcome.closing }
    ];
    var maxAmount = outcome.goodsAvailable;
    if (outcome.closing > maxAmount) { maxAmount = outcome.closing; }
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
      row.setAttribute('class', 'cogs-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cogs-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cogs-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="cost-of-goods-sold-calculator"]');
    if (!root) { return; }
    var cogs_opening = root.querySelector('#cogs-opening');
    var cogs_purchases = root.querySelector('#cogs-purchases');
    var cogs_closing = root.querySelector('#cogs-closing');
    var result = root.querySelector('#cogs-result');
    var error = root.querySelector('#cogs-error');
    var status = root.querySelector('#cogs-status');
    var chart = root.querySelector('#cogs-chart');
    if (!cogs_opening || !cogs_purchases || !cogs_closing || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCostOfGoodsSold(cogs_opening.value, cogs_purchases.value, cogs_closing.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = costOfGoodsSoldText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Cost of goods sold is ' + money(outcome.cogs) + '.';
    }

    function clearAll() {
      cogs_opening.value = '';
      cogs_purchases.value = '';
      cogs_closing.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      cogs_opening.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cogs-calc').addEventListener('click', calcNow);
    root.querySelector('#cogs-clear').addEventListener('click', clearAll);
    root.querySelector('#cogs-example').addEventListener('click', function () {
      cogs_opening.value = '10000';
      cogs_purchases.value = '50000';
      cogs_closing.value = '15000';
      calcNow();
    });
    root.querySelector('#cogs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cogs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cost-of-goods-sold-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
