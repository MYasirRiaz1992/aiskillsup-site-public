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

  function markup(costText, priceText) {
    var cost = parseNumber(costText, 'Cost');
    var price = parseNumber(priceText, 'Selling price');
    if (cost <= 0) {
      throw new Error('Cost must be above zero to work out a markup.');
    }
    var profit = price - cost;
    var markupPct = profit / cost * 100;
    return { cost: cost, price: price, profit: profit, markupPct: markupPct };
  }

  function markupText(outcome) {
    var lines = [];
    lines.push('Markup');
    lines.push('Cost: ' + money(outcome.cost));
    lines.push('Selling price: ' + money(outcome.price));
    lines.push('Profit: ' + money(outcome.profit));
    lines.push('Markup: ' + outcome.markupPct.toFixed(2) + '%');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { markup: markup, markupText: markupText, money: money };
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
      { label: 'Cost', num: outcome.cost },
      { label: 'Profit', num: outcome.profit },
      { label: 'Selling price', num: outcome.price }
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
      row.setAttribute('class', 'mu-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mu-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mu-chart-bar');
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
    var cost = root.querySelector('#mu-cost');
    var price = root.querySelector('#mu-price');
    var result = root.querySelector('#mu-result');
    var error = root.querySelector('#mu-error');
    var status = root.querySelector('#mu-status');
    var chart = root.querySelector('#mu-chart');
    if (!result || !error || !status || !chart || !cost || !price) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = markup(cost.value, price.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = markupText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Markup found.';
    }

    function clearAll() {
      cost.value = '';
      price.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      cost.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mu-calc').addEventListener('click', calcNow);
    root.querySelector('#mu-clear').addEventListener('click', clearAll);
    root.querySelector('#mu-example').addEventListener('click', function () {
      cost.value = '80';
      price.value = '100';
      calcNow();
    });
    root.querySelector('#mu-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mu-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'markup-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
