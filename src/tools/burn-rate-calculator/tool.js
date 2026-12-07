(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function readNumber(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type a number of zero or more.');
    }
    var num = Number(raw);
    if (isNaN(num) || num < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return num;
  }

  function calcBurnRate(startText, endText, monthsText) {
    var startCash = readNumber(startText, 'Starting cash');
    var endCash = readNumber(endText, 'Ending cash');
    var months = readNumber(monthsText, 'Months');
    if (months <= 0) {
      throw new Error('Months must be more than zero.');
    }
    if (endCash > startCash) {
      throw new Error('Ending cash must not be more than starting cash.');
    }
    var spentAmount = startCash - endCash;
    var burnAmount = spentAmount / months;
    return { startCash: startCash, endCash: endCash, months: months, spentAmount: spentAmount, burnAmount: burnAmount };
  }

  function burnRateText(outcome) {
    var lines = [];
    lines.push('Burn Rate');
    lines.push('Starting cash: ' + money(outcome.startCash));
    lines.push('Ending cash: ' + money(outcome.endCash));
    lines.push('Cash spent: ' + money(outcome.spentAmount));
    lines.push('Months: ' + outcome.months);
    lines.push('Burn rate: ' + money(outcome.burnAmount) + ' per month');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Starting cash', num: outcome.startCash },
      { label: 'Ending cash', num: outcome.endCash },
      { label: 'Monthly burn rate', num: outcome.burnAmount }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBurnRate: calcBurnRate, burnRateText: burnRateText, chartRows: chartRows, money: money };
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
      row.setAttribute('class', 'br-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'br-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'br-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="burn-rate-calculator"]');
    if (!root) { return; }
    var startCash = root.querySelector('#br-start');
    var endCash = root.querySelector('#br-end');
    var months = root.querySelector('#br-months');
    var result = root.querySelector('#br-result');
    var error = root.querySelector('#br-error');
    var status = root.querySelector('#br-status');
    var chart = root.querySelector('#br-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBurnRate(startCash.value, endCash.value, months.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = burnRateText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Burn rate calculated.';
    }

    function clearAll() {
      startCash.value = '';
      endCash.value = '';
      months.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      startCash.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#br-calc').addEventListener('click', calcNow);
    root.querySelector('#br-clear').addEventListener('click', clearAll);
    root.querySelector('#br-example').addEventListener('click', function () {
      startCash.value = '120000';
      endCash.value = '100000';
      months.value = '2';
      calcNow();
    });
    root.querySelector('#br-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#br-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'burn-rate-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
