(function () {
  'use strict';

  function roundNum(n) {
    return Math.round(n * 100) / 100;
  }

  function moneyText(n) {
    return roundNum(n).toFixed(2);
  }

  function calcReverseVat(total, rate) {
    var totalPrice = Number(total);
    var taxRate = Number(rate);
    if (!isFinite(totalPrice) || !isFinite(taxRate)) {
      throw new Error('Type a number for total price and VAT rate.');
    }
    if (totalPrice <= 0) {
      throw new Error('Total price must be more than 0.');
    }
    if (taxRate < 0) {
      throw new Error('VAT rate cannot be less than 0.');
    }
    var netAmount = roundNum(totalPrice / (1 + taxRate / 100));
    var vatAmount = roundNum(totalPrice - totalPrice / (1 + taxRate / 100));
    return { total: totalPrice, rate: taxRate, netAmount: netAmount, vatAmount: vatAmount };
  }

  function reverseVatText(total, rate) {
    var out = calcReverseVat(total, rate);
    return 'Net price before VAT: ' + moneyText(out.netAmount) + '. VAT amount: ' + moneyText(out.vatAmount) + '. Total with VAT: ' + moneyText(out.total) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcReverseVat: calcReverseVat, reverseVatText: reverseVatText, roundNum: roundNum, moneyText: moneyText };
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
    var top = out.total > 0 ? out.total : 1;
    var rows = [
      { label: 'Net price', num: out.netAmount, max: top },
      { label: 'VAT amount', num: out.vatAmount, max: top },
      { label: 'Total with VAT', num: out.total, max: top }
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
      row.setAttribute('class', 'rv-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + moneyText(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rv-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rv-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="reverse-vat-calculator"]');
    if (!root) { return; }
    var total = root.querySelector('#rv-total');
    var rate = root.querySelector('#rv-rate');
    var result = root.querySelector('#rv-result');
    var error = root.querySelector('#rv-error');
    var status = root.querySelector('#rv-status');
    var chart = root.querySelector('#rv-chart');
    if (!total || !rate || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcReverseVat(total.value, rate.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = reverseVatText(total.value, rate.value);
      renderChart(chart, out);
      status.textContent = 'Done. See the result and the chart.';
    }

    function clearAll() {
      total.value = '';
      rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      total.focus();
    }

    total.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    rate.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rv-calc').addEventListener('click', calcNow);
    root.querySelector('#rv-clear').addEventListener('click', clearAll);
    root.querySelector('#rv-example').addEventListener('click', function () {
      total.value = '1200';
      rate.value = '20';
      calcNow();
    });
    root.querySelector('#rv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'reverse-vat-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
