(function () {
  'use strict';

  function parseNum(raw, label) {
    var text = String(raw === undefined || raw === null ? '' : raw).trim();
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

  function calcConversionRate(conversions, visitors) {
    var conv = parseNum(conversions, 'Conversions');
    var visit = parseNum(visitors, 'Visitors');
    if (visit === 0) {
      throw new Error('Visitors cannot be zero. Type a number above zero.');
    }
    var rate = conv / visit * 100;
    return { conversions: conv, visitors: visit, rate: rate };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Conversion rate');
    lines.push('Conversions: ' + outcome.conversions);
    lines.push('Visitors: ' + outcome.visitors);
    lines.push('Conversion rate: ' + outcome.rate.toFixed(2) + '%');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Conversions', num: outcome.conversions },
      { label: 'Visitors', num: outcome.visitors }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcConversionRate: calcConversionRate, resultText: resultText, chartRows: chartRows };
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
      row.setAttribute('class', 'cr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="conversion-rate-calculator"]');
    if (!root) { return; }
    var conversions = root.querySelector('#cr-conversions');
    var visitors = root.querySelector('#cr-visitors');
    var result = root.querySelector('#cr-result');
    var error = root.querySelector('#cr-error');
    var status = root.querySelector('#cr-status');
    var chart = root.querySelector('#cr-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcConversionRate(conversions.value, visitors.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Conversion rate worked out.';
    }

    function clearAll() {
      conversions.value = '';
      visitors.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      conversions.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cr-calc').addEventListener('click', calcNow);
    root.querySelector('#cr-clear').addEventListener('click', clearAll);
    root.querySelector('#cr-example').addEventListener('click', function () {
      conversions.value = '50';
      visitors.value = '1000';
      calcNow();
    });
    root.querySelector('#cr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'conversion-rate-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
