(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseNumber(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(raw);
    if (isNaN(num) || num < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return num;
  }

  function parsePurchases(text) {
    var purchases = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var pos;
    var units;
    var price;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each purchase line needs the form units=price, for example 10=10.');
      }
      units = Number(line.slice(0, pos).trim());
      price = Number(line.slice(pos + 1).trim());
      if (isNaN(units) || units <= 0) {
        throw new Error('Each purchase needs a units number above zero.');
      }
      if (isNaN(price) || price < 0) {
        throw new Error('Each purchase price must be a number of zero or more.');
      }
      purchases.push({ units: units, price: price, total: units * price });
    }
    return purchases;
  }

  function weightedAverageCost(purchasesText) {
    var purchases = parsePurchases(purchasesText);
    if (purchases.length === 0) {
      throw new Error('Type at least one purchase.');
    }
    var totalUnits = 0;
    var totalCost = 0;
    var i;
    for (i = 0; i < purchases.length; i++) {
      totalUnits = totalUnits + purchases[i].units;
      totalCost = totalCost + purchases[i].total;
    }
    if (totalUnits <= 0) {
      throw new Error('Total units must be above zero.');
    }
    var average = totalCost / totalUnits;
    return { purchases: purchases, totalUnits: totalUnits, totalCost: totalCost, average: average };
  }

  function weightedAverageCostText(outcome) {
    var lines = [];
    var i;
    lines.push('Weighted Average Cost');
    for (i = 0; i < outcome.purchases.length; i++) {
      lines.push('  ' + outcome.purchases[i].units + ' units at ' + money(outcome.purchases[i].price) + ' = ' + money(outcome.purchases[i].total));
    }
    lines.push('Total units: ' + outcome.totalUnits);
    lines.push('Total cost: ' + money(outcome.totalCost));
    lines.push('Weighted average cost per unit: ' + money(outcome.average));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parsePurchases: parsePurchases, weightedAverageCost: weightedAverageCost, weightedAverageCostText: weightedAverageCostText, money: money };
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
      { label: 'Purchase 1 cost', num: outcome.purchases.length > 0 ? outcome.purchases[0].total : 0 },
      { label: 'Purchase 2 cost', num: outcome.purchases.length > 1 ? outcome.purchases[1].total : 0 },
      { label: 'Total cost', num: outcome.totalCost }
    ];
    var maxAmount = 0;
    var i;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'wac-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'wac-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'wac-chart-bar');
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
    var root = document.querySelector('[data-tool-shell= + slug + ]');
    if (!root) { return; }
    var purchases = root.querySelector('#wac-purchases');
    var result = root.querySelector('#wac-result');
    var error = root.querySelector('#wac-error');
    var status = root.querySelector('#wac-status');
    var chart = root.querySelector('#wac-chart');
    if (!purchases || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = weightedAverageCost(purchases.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = weightedAverageCostText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Weighted average cost found.';
    }

    function clearAll() {
      purchases.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      purchases.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#wac-calc').addEventListener('click', calcNow);
    root.querySelector('#wac-clear').addEventListener('click', clearAll);
    root.querySelector('#wac-example').addEventListener('click', function () {
      purchases.value = '10=10\n10=12';
      calcNow();
    });
    root.querySelector('#wac-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wac-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'weighted-average-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
