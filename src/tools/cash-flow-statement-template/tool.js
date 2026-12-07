(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function calcCashFlow(opening, inflows, outflows) {
    var cleanOpening = Number(opening);
    var cleanInflows = Number(inflows);
    var cleanOutflows = Number(outflows);
    if (isNaN(cleanOpening) || cleanOpening < 0) {
      throw new Error('Enter opening cash of zero or more.');
    }
    if (isNaN(cleanInflows) || cleanInflows < 0) {
      throw new Error('Enter cash inflows of zero or more.');
    }
    if (isNaN(cleanOutflows) || cleanOutflows < 0) {
      throw new Error('Enter cash outflows of zero or more.');
    }
    var netFlow = cleanInflows - cleanOutflows;
    var closing = cleanOpening + netFlow;
    return { opening: cleanOpening, inflows: cleanInflows, outflows: cleanOutflows, netFlow: netFlow, closing: closing };
  }

  function cashFlowText(outcome) {
    var lines = [];
    lines.push('Cash Flow Statement');
    lines.push('Opening cash: ' + money(outcome.opening));
    lines.push('Cash inflows: ' + money(outcome.inflows));
    lines.push('Cash outflows: ' + money(outcome.outflows));
    if (outcome.netFlow >= 0) {
      lines.push('Net cash flow: +' + money(outcome.netFlow));
    } else {
      lines.push('Net cash flow: -' + money(Math.abs(outcome.netFlow)));
    }
    lines.push('Closing cash: ' + money(outcome.closing));
    if (outcome.closing < 0) {
      lines.push('Warning: closing cash is below zero. Outflows are higher than opening cash plus inflows.');
    } else {
      lines.push('Closing cash is ' + money(outcome.closing) + '.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCashFlow: calcCashFlow, cashFlowText: cashFlowText, money: money };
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
      { label: 'Opening cash', num: outcome.opening },
      { label: 'Cash inflows', num: outcome.inflows },
      { label: 'Cash outflows', num: outcome.outflows },
      { label: 'Closing cash', num: outcome.closing }
    ];
    var maxAmount = outcome.opening;
    if (outcome.inflows > maxAmount) { maxAmount = outcome.inflows; }
    if (outcome.outflows > maxAmount) { maxAmount = outcome.outflows; }
    if (outcome.closing > maxAmount) { maxAmount = outcome.closing; }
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
      row.setAttribute('class', 'cf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="cash-flow-statement-template"]');
    if (!root) { return; }
    var opening = root.querySelector('#cf-opening');
    var inflows = root.querySelector('#cf-inflows');
    var outflows = root.querySelector('#cf-outflows');
    var result = root.querySelector('#cf-result');
    var error = root.querySelector('#cf-error');
    var status = root.querySelector('#cf-status');
    var chart = root.querySelector('#cf-chart');
    if (!opening || !inflows || !outflows || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCashFlow(opening.value, inflows.value, outflows.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = cashFlowText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Cash flow statement built.';
    }

    function clearAll() {
      opening.value = '';
      inflows.value = '';
      outflows.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      opening.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cf-calc').addEventListener('click', calcNow);
    root.querySelector('#cf-clear').addEventListener('click', clearAll);
    root.querySelector('#cf-example').addEventListener('click', function () {
      opening.value = '10000';
      inflows.value = '50000';
      outflows.value = '40000';
      calcNow();
    });
    root.querySelector('#cf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cash-flow-statement-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
