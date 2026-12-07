(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseCosts(text) {
    var costs = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var pos;
    var name;
    var amount;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each cost line needs the form name=amount, for example equipment=50000.');
      }
      name = line.slice(0, pos).trim();
      amount = Number(line.slice(pos + 1).trim());
      if (name === '') {
        throw new Error('Each cost line needs a name before the equals sign.');
      }
      if (isNaN(amount) || amount < 0) {
        throw new Error('Each cost amount must be a number of zero or more.');
      }
      costs.push({ name: name, amount: amount });
    }
    return costs;
  }

  function sumCosts(costs) {
    var total = 0;
    var i;
    for (i = 0; i < costs.length; i++) {
      total = total + costs[i].amount;
    }
    return total;
  }

  function calcStartupCosts(costText) {
    var costs = parseCosts(costText);
    if (costs.length === 0) {
      throw new Error('Type at least one startup cost.');
    }
    var totalAmount = sumCosts(costs);
    return { costs: costs, totalAmount: totalAmount };
  }

  function startupCostsText(outcome) {
    var lines = [];
    var i;
    lines.push('Startup Costs');
    for (i = 0; i < outcome.costs.length; i++) {
      lines.push('  ' + outcome.costs[i].name + ': ' + money(outcome.costs[i].amount));
    }
    lines.push('Total startup costs: ' + money(outcome.totalAmount));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.costs.length; i++) {
      rows.push({ label: outcome.costs[i].name, num: outcome.costs[i].amount });
    }
    rows.push({ label: 'Total startup costs', num: outcome.totalAmount });
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseCosts: parseCosts, sumCosts: sumCosts, calcStartupCosts: calcStartupCosts, startupCostsText: startupCostsText, chartRows: chartRows, money: money };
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
      row.setAttribute('class', 'sc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="startup-cost-calculator"]');
    if (!root) { return; }
    var costs = root.querySelector('#sc-costs');
    var result = root.querySelector('#sc-result');
    var error = root.querySelector('#sc-error');
    var status = root.querySelector('#sc-status');
    var chart = root.querySelector('#sc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcStartupCosts(costs.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = startupCostsText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Total startup costs calculated.';
    }

    function clearAll() {
      costs.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      costs.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sc-calc').addEventListener('click', calcNow);
    root.querySelector('#sc-clear').addEventListener('click', clearAll);
    root.querySelector('#sc-example').addEventListener('click', function () {
      costs.value = 'equipment=50000\nrent=12000\nother costs=8000';
      calcNow();
    });
    root.querySelector('#sc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'startup-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
