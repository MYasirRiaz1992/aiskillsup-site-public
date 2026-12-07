(function () {
  'use strict';

  function roundNum(n) {
    return Math.round(n * 100) / 100;
  }

  function moneyText(n) {
    return roundNum(n).toFixed(2);
  }

  function calcVat(price, rate) {
    var netPrice = Number(price);
    var taxRate = Number(rate);
    if (!isFinite(netPrice) || !isFinite(taxRate)) {
      throw new Error('Type a number for price and VAT rate.');
    }
    if (netPrice <= 0) {
      throw new Error('Price must be more than 0.');
    }
    if (taxRate < 0) {
      throw new Error('VAT rate cannot be less than 0.');
    }
    var vatAmount = roundNum(netPrice * taxRate / 100);
    var totalAmount = roundNum(netPrice + netPrice * taxRate / 100);
    return { price: netPrice, rate: taxRate, vatAmount: vatAmount, totalAmount: totalAmount };
  }

  function vatText(price, rate) {
    var out = calcVat(price, rate);
    return 'Net price: ' + moneyText(out.price) + '. VAT amount: ' + moneyText(out.vatAmount) + '. Total with VAT: ' + moneyText(out.totalAmount) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcVat: calcVat, vatText: vatText, roundNum: roundNum, moneyText: moneyText };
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

  function renderChart(chartEl, out) {
    var top = out.totalAmount > 0 ? out.totalAmount : 1;
    var rows = [
      { label: 'Net price', num: out.price, max: top },
      { label: 'VAT amount', num: out.vatAmount, max: top },
      { label: 'Total with VAT', num: out.totalAmount, max: top }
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
      row.setAttribute('class', 'vc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + moneyText(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'vc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'vc-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = moneyText(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="vat-calculator"]');
    if (!root) { return; }
    var price = root.querySelector('#vc-price');
    var rate = root.querySelector('#vc-rate');
    var result = root.querySelector('#vc-result');
    var error = root.querySelector('#vc-error');
    var status = root.querySelector('#vc-status');
    var chart = root.querySelector('#vc-chart');
    if (!price || !rate || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcVat(price.value, rate.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = vatText(price.value, rate.value);
      renderChart(chart, out);
      status.textContent = 'Done. See the result and the chart.';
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

    root.querySelector('#vc-calc').addEventListener('click', calcNow);
    root.querySelector('#vc-clear').addEventListener('click', clearAll);
    root.querySelector('#vc-example').addEventListener('click', function () {
      price.value = '1000';
      rate.value = '20';
      calcNow();
    });
    root.querySelector('#vc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#vc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'vat-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
