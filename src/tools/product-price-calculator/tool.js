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
    if (num < 0) {
      throw new Error(label + ' must not be negative. Type zero or more.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function sellingPrice(costText, marginText) {
    var cost = parseNum(costText, 'Cost');
    var marginPct = parseNum(marginText, 'Margin percent');
    var marginAmount = roundTwo(cost * marginPct / 100);
    var price = roundTwo(cost + marginAmount);
    return { cost: cost, marginPct: marginPct, marginAmount: marginAmount, sellingPrice: price };
  }

  function priceText(outcome) {
    var lines = [];
    lines.push('Product price');
    lines.push('Cost: ' + outcome.cost);
    lines.push('Margin: ' + outcome.marginPct + '%');
    lines.push('Margin amount: ' + outcome.marginAmount);
    lines.push('Selling price: ' + outcome.sellingPrice);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Cost', num: outcome.cost },
      { label: 'Margin amount', num: outcome.marginAmount },
      { label: 'Selling price', num: outcome.sellingPrice }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sellingPrice: sellingPrice, priceText: priceText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'pp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="product-price-calculator"]');
    if (!root) { return; }
    var costInput = root.querySelector('#pp-cost');
    var marginInput = root.querySelector('#pp-margin');
    var result = root.querySelector('#pp-result');
    var error = root.querySelector('#pp-error');
    var status = root.querySelector('#pp-status');
    var chart = root.querySelector('#pp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = sellingPrice(costInput.value, marginInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = priceText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Selling price worked out.';
    }

    function clearAll() {
      costInput.value = '';
      marginInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      costInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pp-calc').addEventListener('click', calcNow);
    root.querySelector('#pp-clear').addEventListener('click', clearAll);
    root.querySelector('#pp-example').addEventListener('click', function () {
      costInput.value = '50';
      marginInput.value = '20';
      calcNow();
    });
    root.querySelector('#pp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'product-price-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
