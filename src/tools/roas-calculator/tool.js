(function () {
  'use strict';

  function parseNum(raw, label) {
    var text = (raw === undefined || raw === null) ? '' : String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' cannot be negative. Type zero or more.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcRoas(revenue, spend) {
    var revenueNum = parseNum(revenue, 'Revenue');
    var spendNum = parseNum(spend, 'Ad spend');
    if (spendNum === 0) {
      throw new Error('Ad spend cannot be zero. Type a number above zero.');
    }
    var rate = roundTwo(revenueNum / spendNum);
    return { revenue: revenueNum, spend: spendNum, rate: rate };
  }

  function roasText(outcome) {
    var lines = [];
    lines.push('Return on ad spend');
    lines.push('Revenue: ' + outcome.revenue);
    lines.push('Ad spend: ' + outcome.spend);
    lines.push('Return on ad spend: ' + outcome.rate);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Revenue', num: outcome.revenue },
      { label: 'Ad spend', num: outcome.spend }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcRoas: calcRoas, roasText: roasText, chartRows: chartRows };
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
      row.setAttribute('class', 'ro-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ro-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ro-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="roas-calculator"]');
    if (!root) { return; }
    var revenue = root.querySelector('#ro-revenue');
    var spend = root.querySelector('#ro-spend');
    var result = root.querySelector('#ro-result');
    var error = root.querySelector('#ro-error');
    var status = root.querySelector('#ro-status');
    var chart = root.querySelector('#ro-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcRoas(revenue.value, spend.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = roasText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Return on ad spend worked out.';
    }

    function clearAll() {
      revenue.value = '';
      spend.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      revenue.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ro-calc').addEventListener('click', calcNow);
    root.querySelector('#ro-clear').addEventListener('click', clearAll);
    root.querySelector('#ro-example').addEventListener('click', function () {
      revenue.value = '5000';
      spend.value = '1000';
      calcNow();
    });
    root.querySelector('#ro-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ro-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'roas-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
