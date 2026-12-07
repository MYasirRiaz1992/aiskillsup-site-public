(function () {
  'use strict';

  function parseNonNegative(raw, label) {
    var text = raw === undefined || raw === null ? '' : String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' must not be negative. Type 0 or more.');
    }
    return num;
  }

  function formatNum(num) {
    if (Number.isInteger(num)) { return String(num); }
    return num.toFixed(2);
  }

  function calcReorderPoint(usageText, leadText) {
    var usage = parseNonNegative(usageText, 'Daily usage');
    var lead = parseNonNegative(leadText, 'Lead time');
    var point = usage * lead;
    return { usage: usage, lead: lead, point: point };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Reorder point');
    lines.push('Daily usage: ' + formatNum(outcome.usage) + ' units');
    lines.push('Lead time: ' + formatNum(outcome.lead) + ' days');
    lines.push('Reorder point: ' + formatNum(outcome.point) + ' units');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Daily usage', num: outcome.usage },
      { label: 'Lead time in days', num: outcome.lead },
      { label: 'Reorder point', num: outcome.point }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcReorderPoint: calcReorderPoint, resultText: resultText, chartRows: chartRows };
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
      row.setAttribute('class', 'rp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="inventory-reorder-point-calculator"]');
    if (!root) { return; }
    var usageInput = root.querySelector('#rp-usage');
    var leadInput = root.querySelector('#rp-lead');
    var result = root.querySelector('#rp-result');
    var error = root.querySelector('#rp-error');
    var status = root.querySelector('#rp-status');
    var chart = root.querySelector('#rp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcReorderPoint(usageInput.value, leadInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Reorder point worked out.';
    }

    function clearAll() {
      usageInput.value = '';
      leadInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      usageInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rp-calc').addEventListener('click', calcNow);
    root.querySelector('#rp-clear').addEventListener('click', clearAll);
    root.querySelector('#rp-example').addEventListener('click', function () {
      usageInput.value = '10';
      leadInput.value = '5';
      calcNow();
    });
    root.querySelector('#rp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'inventory-reorder-point-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
