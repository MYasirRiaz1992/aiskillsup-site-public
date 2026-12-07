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

  function calculate(fixedRaw, priceRaw, variableRaw) {
    var fixedCosts = parseAmount(fixedRaw, 'fixed costs');
    var unitPrice = parseAmount(priceRaw, 'price per unit');
    var variableCost = parseAmount(variableRaw, 'variable cost per unit');
    if (unitPrice <= 0) { throw new Error('Price per unit must be more than zero.'); }
    var contribution = unitPrice - variableCost;
    if (contribution <= 0) { throw new Error('Price per unit must be higher than variable cost per unit, or the break-even point does not exist.'); }
    var breakEvenUnits = fixedCosts / contribution;
    var breakEvenRevenue = breakEvenUnits * unitPrice;
    return { fixedCosts: fixedCosts, unitPrice: unitPrice, variableCost: variableCost, contribution: contribution, breakEvenUnits: breakEvenUnits, breakEvenRevenue: breakEvenRevenue };
  }

  function resultText(outcome) {
    var lines = [];
    var units = Math.round(outcome.breakEvenUnits * 100) / 100;
    lines.push('Break-Even Calculator');
    lines.push('Fixed costs: ' + money(outcome.fixedCosts));
    lines.push('Price per unit: ' + money(outcome.unitPrice));
    lines.push('Variable cost per unit: ' + money(outcome.variableCost));
    lines.push('Contribution per unit: ' + money(outcome.contribution));
    lines.push('Break-even point: ' + units + ' units');
    lines.push('Revenue at break-even: ' + money(outcome.breakEvenRevenue));
    lines.push('You need to sell ' + units + ' units to cover all your costs. After that, each extra unit adds ' + money(outcome.contribution) + ' to profit.');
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
      { label: 'Fixed costs', num: outcome.fixedCosts },
      { label: 'Revenue at break-even', num: outcome.breakEvenRevenue }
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
      row.setAttribute('class', 'be-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'be-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'be-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="break-even-calculator"]');
    if (!root) { return; }
    var beFixed = root.querySelector('#be-fixed');
    var bePrice = root.querySelector('#be-price');
    var beVariable = root.querySelector('#be-variable');
    var result = root.querySelector('#be-result');
    var error = root.querySelector('#be-error');
    var status = root.querySelector('#be-status');
    var chart = root.querySelector('#be-chart');
    if (!beFixed || !bePrice || !beVariable || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calculate(beFixed.value, bePrice.value, beVariable.value);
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
      beFixed.value = '';
      bePrice.value = '';
      beVariable.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      beFixed.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#be-calc').addEventListener('click', calcNow);
    root.querySelector('#be-clear').addEventListener('click', clearAll);
    root.querySelector('#be-example').addEventListener('click', function () {
      beFixed.value = '10000';
      bePrice.value = '50';
      beVariable.value = '30';
      calcNow();
    });
    root.querySelector('#be-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#be-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'break-even-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
