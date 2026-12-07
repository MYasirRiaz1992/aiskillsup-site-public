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

  function formatMonths(n) {
    var rounded = Math.round(n * 10) / 10;
    return String(rounded);
  }

  function calcRunway(cashText, burnText) {
    var cashAmount = readNumber(cashText, 'Cash');
    var burnAmount = readNumber(burnText, 'Burn rate');
    if (burnAmount <= 0) {
      throw new Error('Burn rate must be more than zero.');
    }
    var monthsAmount = cashAmount / burnAmount;
    return { cashAmount: cashAmount, burnAmount: burnAmount, monthsAmount: monthsAmount };
  }

  function runwayText(outcome) {
    var lines = [];
    lines.push('Runway');
    lines.push('Cash: ' + money(outcome.cashAmount));
    lines.push('Burn rate: ' + money(outcome.burnAmount) + ' per month');
    lines.push('Runway: ' + formatMonths(outcome.monthsAmount) + ' months');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Cash', num: outcome.cashAmount },
      { label: 'Monthly burn rate', num: outcome.burnAmount }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcRunway: calcRunway, runwayText: runwayText, chartRows: chartRows, money: money, formatMonths: formatMonths };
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
      row.setAttribute('class', 'rw-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rw-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rw-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="runway-calculator"]');
    if (!root) { return; }
    var cash = root.querySelector('#rw-cash');
    var burn = root.querySelector('#rw-burn');
    var result = root.querySelector('#rw-result');
    var error = root.querySelector('#rw-error');
    var status = root.querySelector('#rw-status');
    var chart = root.querySelector('#rw-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcRunway(cash.value, burn.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = runwayText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Runway calculated.';
    }

    function clearAll() {
      cash.value = '';
      burn.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      cash.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rw-calc').addEventListener('click', calcNow);
    root.querySelector('#rw-clear').addEventListener('click', clearAll);
    root.querySelector('#rw-example').addEventListener('click', function () {
      cash.value = '100000';
      burn.value = '10000';
      calcNow();
    });
    root.querySelector('#rw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'runway-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
