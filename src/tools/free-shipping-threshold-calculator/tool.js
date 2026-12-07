(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' must not be negative. Type a number of 0 or more.');
    }
    return num;
  }

  function calcThreshold(shippingCostText, marginText) {
    var shippingCost = parseNum(shippingCostText, 'Shipping cost');
    var margin = parseNum(marginText, 'Profit margin percent');
    if (margin <= 0) {
      throw new Error('Profit margin percent must be above 0.');
    }
    if (margin >= 100) {
      throw new Error('Profit margin percent must be below 100.');
    }
    var threshold = shippingCost / (margin / 100);
    return { shippingCost: shippingCost, margin: margin, threshold: threshold };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Free shipping threshold');
    lines.push('Shipping cost: ' + outcome.shippingCost);
    lines.push('Profit margin: ' + outcome.margin + ' percent');
    lines.push('Formula: shipping cost divided by profit margin as a decimal');
    lines.push('Threshold: ' + outcome.threshold);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Shipping cost', num: outcome.shippingCost },
      { label: 'Free shipping threshold', num: outcome.threshold }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcThreshold: calcThreshold, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'fs-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fs-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fs-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="free-shipping-threshold-calculator"]');
    if (!root) { return; }
    var shippingInput = root.querySelector('#fs-shipping');
    var marginInput = root.querySelector('#fs-margin');
    var result = root.querySelector('#fs-result');
    var error = root.querySelector('#fs-error');
    var status = root.querySelector('#fs-status');
    var chart = root.querySelector('#fs-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcThreshold(shippingInput.value, marginInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Threshold calculated.';
    }

    function clearAll() {
      shippingInput.value = '';
      marginInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      shippingInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fs-calc').addEventListener('click', calcNow);
    root.querySelector('#fs-clear').addEventListener('click', clearAll);
    root.querySelector('#fs-example').addEventListener('click', function () {
      shippingInput.value = '10';
      marginInput.value = '40';
      calcNow();
    });
    root.querySelector('#fs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'free-shipping-threshold-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
