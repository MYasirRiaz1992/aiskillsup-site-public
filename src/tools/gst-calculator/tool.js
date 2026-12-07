(function () {
  'use strict';

  function roundNum(n) {
    return Math.round(n * 100) / 100;
  }

  function moneyText(n) {
    return roundNum(n).toFixed(2);
  }

  function calcGst(price, rate) {
    var netPrice = Number(price);
    var taxRate = Number(rate);
    if (!isFinite(netPrice) || !isFinite(taxRate)) {
      throw new Error('Type a number for price and GST rate.');
    }
    if (netPrice <= 0) {
      throw new Error('Price must be more than 0.');
    }
    if (taxRate < 0) {
      throw new Error('GST rate cannot be less than 0.');
    }
    var gstAmount = roundNum(netPrice * taxRate / 100);
    var totalAmount = roundNum(netPrice + netPrice * taxRate / 100);
    return { price: netPrice, rate: taxRate, gstAmount: gstAmount, totalAmount: totalAmount };
  }

  function gstText(price, rate) {
    var out = calcGst(price, rate);
    return 'Net price: ' + moneyText(out.price) + '. GST amount: ' + moneyText(out.gstAmount) + '. Total with GST: ' + moneyText(out.totalAmount) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcGst: calcGst, gstText: gstText, roundNum: roundNum, moneyText: moneyText };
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
      { label: 'GST amount', num: out.gstAmount, max: top },
      { label: 'Total with GST', num: out.totalAmount, max: top }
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
      row.setAttribute('class', 'gc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + moneyText(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="gst-calculator"]');
    if (!root) { return; }
    var price = root.querySelector('#gc-price');
    var rate = root.querySelector('#gc-rate');
    var result = root.querySelector('#gc-result');
    var error = root.querySelector('#gc-error');
    var status = root.querySelector('#gc-status');
    var chart = root.querySelector('#gc-chart');
    if (!price || !rate || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcGst(price.value, rate.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = gstText(price.value, rate.value);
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

    root.querySelector('#gc-calc').addEventListener('click', calcNow);
    root.querySelector('#gc-clear').addEventListener('click', clearAll);
    root.querySelector('#gc-example').addEventListener('click', function () {
      price.value = '1000';
      rate.value = '18';
      calcNow();
    });
    root.querySelector('#gc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'gst-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
