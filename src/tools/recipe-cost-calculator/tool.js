(function () {
  'use strict';

  function parseNum(raw, label) {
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
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function parsePrice(raw, label) {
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
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function calcRecipeCost(items) {
    if (items === undefined || items === null || items.length === 0) {
      throw new Error('Ingredients are empty. Add at least one ingredient.');
    }
    var outItems = [];
    var total = 0;
    var i;
    var amount;
    var price;
    var cost;
    for (i = 0; i < items.length; i++) {
      amount = parseNum(items[i].amount, 'Amount in grams');
      price = parsePrice(items[i].pricePer100, 'Price per 100 g');
      cost = amount / 100 * price;
      total += cost;
      outItems.push({ name: items[i].name, amount: amount, pricePer100: price, cost: cost });
    }
    return { items: outItems, total: total };
  }

  function resultText(outcome) {
    var lines = [];
    var i;
    lines.push('Recipe cost');
    for (i = 0; i < outcome.items.length; i++) {
      lines.push(outcome.items[i].name + ': ' + outcome.items[i].amount + ' g at ' + outcome.items[i].pricePer100 + ' per 100 g costs ' + outcome.items[i].cost.toFixed(2));
    }
    lines.push('Total cost: ' + outcome.total.toFixed(2));
    lines.push('The prices are the ones you enter, not live shop prices.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.items.length; i++) {
      rows.push({ label: outcome.items[i].name + ' cost', num: outcome.items[i].cost });
    }
    rows.push({ label: 'Total cost', num: outcome.total });
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcRecipeCost: calcRecipeCost, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parsePrice: parsePrice };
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
      row.setAttribute('class', 'rc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="recipe-cost-calculator"]');
    if (!root) { return; }
    var flourAmount = root.querySelector('#rc-flour-amount');
    var flourPrice = root.querySelector('#rc-flour-price');
    var sugarAmount = root.querySelector('#rc-sugar-amount');
    var sugarPrice = root.querySelector('#rc-sugar-price');
    var result = root.querySelector('#rc-result');
    var error = root.querySelector('#rc-error');
    var status = root.querySelector('#rc-status');
    var chart = root.querySelector('#rc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcRecipeCost([
          { name: 'Flour', amount: flourAmount.value, pricePer100: flourPrice.value },
          { name: 'Sugar', amount: sugarAmount.value, pricePer100: sugarPrice.value }
        ]);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Recipe cost calculated.';
    }

    function clearAll() {
      flourAmount.value = '';
      flourPrice.value = '';
      sugarAmount.value = '';
      sugarPrice.value = '';
      flourAmount.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#rc-calc').addEventListener('click', calcNow);
    root.querySelector('#rc-clear').addEventListener('click', clearAll);
    root.querySelector('#rc-example').addEventListener('click', function () {
      flourAmount.value = '200';
      flourPrice.value = '0.5';
      sugarAmount.value = '100';
      sugarPrice.value = '0.8';
      calcNow();
    });
    root.querySelector('#rc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'recipe-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
