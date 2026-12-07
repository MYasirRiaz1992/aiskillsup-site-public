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

  function grossMargin(revenueText, cogsText) {
    var revenue = parseNumber(revenueText, 'Revenue');
    var cogs = parseNumber(cogsText, 'Cost of goods sold');
    if (revenue <= 0) {
      throw new Error('Revenue must be above zero to work out a margin.');
    }
    var profit = revenue - cogs;
    var margin = profit / revenue * 100;
    return { revenue: revenue, cogs: cogs, profit: profit, margin: margin };
  }

  function grossMarginText(outcome) {
    var lines = [];
    lines.push('Gross Margin');
    lines.push('Revenue: ' + money(outcome.revenue));
    lines.push('Cost of goods sold: ' + money(outcome.cogs));
    lines.push('Gross profit: ' + money(outcome.profit));
    lines.push('Gross margin: ' + outcome.margin.toFixed(2) + '%');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { grossMargin: grossMargin, grossMarginText: grossMarginText, money: money };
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
      { label: 'Gross profit', num: outcome.profit }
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
      row.setAttribute('class', 'gm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gm-chart-bar');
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
    var revenue = root.querySelector('#gm-revenue');
    var cogs = root.querySelector('#gm-cogs');
    var result = root.querySelector('#gm-result');
    var error = root.querySelector('#gm-error');
    var status = root.querySelector('#gm-status');
    var chart = root.querySelector('#gm-chart');
    if (!result || !error || !status || !chart || !revenue || !cogs) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = grossMargin(revenue.value, cogs.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = grossMarginText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Gross margin found.';
    }

    function clearAll() {
      revenue.value = '';
      cogs.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      revenue.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gm-calc').addEventListener('click', calcNow);
    root.querySelector('#gm-clear').addEventListener('click', clearAll);
    root.querySelector('#gm-example').addEventListener('click', function () {
      revenue.value = '100000';
      cogs.value = '60000';
      calcNow();
    });
    root.querySelector('#gm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'gross-margin-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
