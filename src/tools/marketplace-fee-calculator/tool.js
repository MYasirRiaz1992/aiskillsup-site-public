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
      throw new Error(label + ' cannot be below zero. Type zero or more.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcFee(priceText, rateText) {
    var price = parseNum(priceText, 'Sale price');
    var rate = parseNum(rateText, 'Fee rate');
    var fee = roundTwo(price * rate / 100);
    var net = roundTwo(price - fee);
    return { price: price, rate: rate, fee: fee, net: net };
  }

  function feeText(outcome) {
    var lines = [];
    lines.push('Marketplace fee');
    lines.push('Sale price: ' + outcome.price);
    lines.push('Fee rate: ' + outcome.rate + '%');
    lines.push('Fee: ' + outcome.fee);
    lines.push('You keep: ' + outcome.net);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Fee', num: outcome.fee },
      { label: 'You keep', num: outcome.net }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcFee: calcFee, feeText: feeText, chartRows: chartRows };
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
      row.setAttribute('class', 'mf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="marketplace-fee-calculator"]');
    if (!root) { return; }
    var priceInput = root.querySelector('#mf-price');
    var rateInput = root.querySelector('#mf-rate');
    var result = root.querySelector('#mf-result');
    var error = root.querySelector('#mf-error');
    var status = root.querySelector('#mf-status');
    var chart = root.querySelector('#mf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcFee(priceInput.value, rateInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = feeText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Fee calculated.';
    }

    function clearAll() {
      priceInput.value = '';
      rateInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      priceInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mf-calc').addEventListener('click', calcNow);
    root.querySelector('#mf-clear').addEventListener('click', clearAll);
    root.querySelector('#mf-example').addEventListener('click', function () {
      priceInput.value = '100';
      rateInput.value = '10';
      calcNow();
    });
    root.querySelector('#mf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'marketplace-fee-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
