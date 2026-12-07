(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function calcProfitLoss(revenue, cogs, other) {
    var cleanRevenue = Number(revenue);
    var cleanCogs = Number(cogs);
    var cleanOther = Number(other);
    if (isNaN(cleanRevenue) || cleanRevenue < 0) {
      throw new Error('Enter a revenue of zero or more.');
    }
    if (isNaN(cleanCogs) || cleanCogs < 0) {
      throw new Error('Enter a cost of goods sold of zero or more.');
    }
    if (isNaN(cleanOther) || cleanOther < 0) {
      throw new Error('Enter other expenses of zero or more.');
    }
    var grossProfit = cleanRevenue - cleanCogs;
    var netProfit = grossProfit - cleanOther;
    return { revenue: cleanRevenue, cogs: cleanCogs, other: cleanOther, grossProfit: grossProfit, netProfit: netProfit };
  }

  function profitLossText(outcome) {
    var lines = [];
    lines.push('Profit and Loss Statement');
    lines.push('Revenue: ' + money(outcome.revenue));
    lines.push('Cost of goods sold: ' + money(outcome.cogs));
    lines.push('Gross profit: ' + money(outcome.grossProfit));
    lines.push('Other expenses: ' + money(outcome.other));
    lines.push('Net profit: ' + money(outcome.netProfit));
    if (outcome.netProfit < 0) {
      lines.push('This is a net loss of ' + money(Math.abs(outcome.netProfit)) + '.');
    } else {
      lines.push('This is a net profit of ' + money(outcome.netProfit) + '.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcProfitLoss: calcProfitLoss, profitLossText: profitLossText, money: money };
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
      { label: 'Revenue', num: outcome.revenue },
      { label: 'Cost of goods sold', num: outcome.cogs },
      { label: 'Other expenses', num: outcome.other },
      { label: 'Net profit', num: outcome.netProfit }
    ];
    var maxAmount = outcome.revenue;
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
      row.setAttribute('class', 'pl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="profit-and-loss-statement-template"]');
    if (!root) { return; }
    var revenue = root.querySelector('#pl-revenue');
    var cogs = root.querySelector('#pl-cogs');
    var other = root.querySelector('#pl-other');
    var result = root.querySelector('#pl-result');
    var error = root.querySelector('#pl-error');
    var status = root.querySelector('#pl-status');
    var chart = root.querySelector('#pl-chart');
    if (!revenue || !cogs || !other || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcProfitLoss(revenue.value, cogs.value, other.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = profitLossText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Profit and loss statement built.';
    }

    function clearAll() {
      revenue.value = '';
      cogs.value = '';
      other.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      revenue.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pl-calc').addEventListener('click', calcNow);
    root.querySelector('#pl-clear').addEventListener('click', clearAll);
    root.querySelector('#pl-example').addEventListener('click', function () {
      revenue.value = '100000';
      cogs.value = '0';
      other.value = '60000';
      calcNow();
    });
    root.querySelector('#pl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'profit-and-loss-statement-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
