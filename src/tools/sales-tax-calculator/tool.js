(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function checkNum(num, label) {
    if (typeof num !== 'number' || isNaN(num) || !isFinite(num) || num < 0) {
      throw new Error(label + ' must be a number that is 0 or more.');
    }
  }

  function calcSalesTax(price, ratePct) {
    checkNum(price, 'Price');
    checkNum(ratePct, 'Tax rate');
    var tax = round2(price * ratePct / 100);
    var total = round2(price + tax);
    return { price: round2(price), ratePct: round2(ratePct), tax: tax, total: total };
  }

  function salesTaxText(price, ratePct) {
    var out = calcSalesTax(price, ratePct);
    var lines = [];
    lines.push('Price before tax: $' + out.price.toFixed(2));
    lines.push('Tax rate: ' + out.ratePct + '%');
    lines.push('Tax amount: $' + out.tax.toFixed(2));
    lines.push('Total to pay: $' + out.total.toFixed(2));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcSalesTax: calcSalesTax, salesTaxText: salesTaxText, round2: round2 };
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
    var top = outcome.total > 0 ? outcome.total : 1;
    var rows = [
      { label: 'Price before tax', num: outcome.price, max: top },
      { label: 'Tax amount', num: outcome.tax, max: top },
      { label: 'Total to pay', num: outcome.total, max: top }
    ];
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
      row.setAttribute('class', 'st-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': $' + rows[i].num.toFixed(2);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'st-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'st-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = '$' + rows[i].num.toFixed(2);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="sales-tax-calculator"]');
    if (!root) { return; }
    var price = root.querySelector('#st-price');
    var rate = root.querySelector('#st-rate');
    var result = root.querySelector('#st-result');
    var error = root.querySelector('#st-error');
    var status = root.querySelector('#st-status');
    var chart = root.querySelector('#st-chart');
    if (!price || !rate || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcSalesTax(parseFloat(price.value), parseFloat(rate.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = salesTaxText(parseFloat(price.value), parseFloat(rate.value));
      renderChart(chart, out);
      status.textContent = 'Done. The total to pay is $' + out.total.toFixed(2) + '.';
    }

    function clearAll() {
      price.value = '';
      rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      price.focus();
    }

    price.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    rate.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#st-calc').addEventListener('click', calcNow);
    root.querySelector('#st-clear').addEventListener('click', clearAll);
    root.querySelector('#st-example').addEventListener('click', function () {
      price.value = '100';
      rate.value = '8';
      calcNow();
    });
    root.querySelector('#st-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#st-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'sales-tax-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
