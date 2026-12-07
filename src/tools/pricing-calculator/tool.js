(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseAmount(raw, label) {
    var text = String(raw === undefined || raw === null ? '' : raw).trim();
    if (text === '') { throw new Error('Type a number for ' + label + '.'); }
    var num = Number(text);
    if (isNaN(num)) { throw new Error(label + ' must be a number.'); }
    if (num < 0) { throw new Error(label + ' cannot be negative.'); }
    return num;
  }

  function parseRate(raw, label) {
    var num = parseAmount(raw, label);
    if (num > 100) { throw new Error(label + ' cannot be more than 100.'); }
    return num;
  }

  function parsePositive(raw, label) {
    var num = parseAmount(raw, label);
    if (num <= 0) { throw new Error(label + ' must be more than zero.'); }
    return num;
  }

  function calculate(costRaw, markupRaw) {
    var costAmount = parseAmount(costRaw, 'cost');
    var markupRate = parseAmount(markupRaw, 'markup percent');
    var markupAmount = costAmount * markupRate / 100;
    var sellingPrice = costAmount + markupAmount;
    var profitAmount = sellingPrice - costAmount;
    return { costAmount: costAmount, markupRate: markupRate, markupAmount: markupAmount, sellingPrice: sellingPrice, profitAmount: profitAmount };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Pricing Calculator');
    lines.push('Cost: ' + money(outcome.costAmount));
    lines.push('Markup percent: ' + outcome.markupRate + '%');
    lines.push('Markup amount: ' + money(outcome.markupAmount));
    lines.push('Selling price: ' + money(outcome.sellingPrice));
    lines.push('Profit per sale: ' + money(outcome.profitAmount));
    lines.push('The selling price is ' + money(outcome.sellingPrice) + ' and the profit on each sale is ' + money(outcome.profitAmount) + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculate: calculate, resultText: resultText, money: money };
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
      { label: 'Cost', num: outcome.costAmount },
      { label: 'Selling price', num: outcome.sellingPrice }
    ];
    var maxAmount = rows[0].num;
    var i;
    for (i = 1; i < rows.length; i++) {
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
      row.setAttribute('class', 'pc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="pricing-calculator"]');
    if (!root) { return; }
    var pcCost = root.querySelector('#pc-cost');
    var pcMarkup = root.querySelector('#pc-markup');
    var result = root.querySelector('#pc-result');
    var error = root.querySelector('#pc-error');
    var status = root.querySelector('#pc-status');
    var chart = root.querySelector('#pc-chart');
    if (!pcCost || !pcMarkup || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calculate(pcCost.value, pcMarkup.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Result ready.';
    }

    function clearAll() {
      pcCost.value = '';
      pcMarkup.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      pcCost.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pc-calc').addEventListener('click', calcNow);
    root.querySelector('#pc-clear').addEventListener('click', clearAll);
    root.querySelector('#pc-example').addEventListener('click', function () {
      pcCost.value = '80';
      pcMarkup.value = '25';
      calcNow();
    });
    root.querySelector('#pc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pricing-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
