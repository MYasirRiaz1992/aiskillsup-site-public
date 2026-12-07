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
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function calcSmokingSavings(packsText, priceText, daysText) {
    var packs = parseNum(packsText, 'Packs per day');
    var price = parseNum(priceText, 'Price per pack');
    var days = parseNum(daysText, 'Days smoke free');
    var daily = packs * price;
    var monthly = daily * 30;
    var yearly = daily * 365;
    var total = daily * days;
    var fiveYear = daily * 365 * 5;
    return { packs: packs, price: price, days: days, daily: daily, monthly: monthly, yearly: yearly, total: total, fiveYear: fiveYear };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Smoking savings');
    lines.push('Packs per day: ' + outcome.packs);
    lines.push('Price per pack: ' + outcome.price);
    lines.push('Days smoke free: ' + outcome.days);
    lines.push('Saved per day: ' + outcome.daily.toFixed(2));
    lines.push('Saved per month (30 days): ' + outcome.monthly.toFixed(2));
    lines.push('Saved in one year: ' + outcome.yearly.toFixed(2));
    lines.push('Saved in ' + outcome.days + ' days: ' + outcome.total.toFixed(2));
    lines.push('Saved in five years: ' + outcome.fiveYear.toFixed(2));
    lines.push('The saving is packs per day times price per pack times days. Small daily amounts add up fast over months and years.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Saved in this period', num: outcome.total },
      { label: 'Saved in one year', num: outcome.yearly },
      { label: 'Saved in five years', num: outcome.fiveYear }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcSmokingSavings: calcSmokingSavings, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'sm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="smoking-savings-calculator"]');
    if (!root) { return; }
    var packsInput = root.querySelector('#sm-packs');
    var priceInput = root.querySelector('#sm-price');
    var daysInput = root.querySelector('#sm-days');
    var result = root.querySelector('#sm-result');
    var error = root.querySelector('#sm-error');
    var status = root.querySelector('#sm-status');
    var chart = root.querySelector('#sm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcSmokingSavings(packsInput.value, priceInput.value, daysInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Savings calculated.';
    }

    function clearAll() {
      packsInput.value = '';
      priceInput.value = '';
      daysInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      packsInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sm-calc').addEventListener('click', calcNow);
    root.querySelector('#sm-clear').addEventListener('click', clearAll);
    root.querySelector('#sm-example').addEventListener('click', function () {
      packsInput.value = '1';
      priceInput.value = '5';
      daysInput.value = '365';
      calcNow();
    });
    root.querySelector('#sm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'smoking-savings-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
