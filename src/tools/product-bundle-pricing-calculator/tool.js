(function () {
  'use strict';

  function parseNum(raw, label, allowZero) {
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
      throw new Error(label + ' cannot be negative. Type zero or more.');
    }
    if (!allowZero && num === 0) {
      throw new Error(label + ' must be more than zero.');
    }
    return num;
  }

  function parseDiscount(raw) {
    var num = parseNum(raw, 'Bundle discount', true);
    if (num > 100) {
      throw new Error('Bundle discount cannot be more than 100 percent.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcBundle(priceARaw, priceBRaw, discountRaw) {
    var priceA = parseNum(priceARaw, 'Item A price', true);
    var priceB = parseNum(priceBRaw, 'Item B price', true);
    var discount = parseDiscount(discountRaw);
    var total = roundTwo(priceA + priceB);
    var saving = roundTwo(total * discount / 100);
    var bundle = roundTwo(total - saving);
    return { priceA: priceA, priceB: priceB, discount: discount, total: total, saving: saving, bundle: bundle };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Product bundle pricing');
    lines.push('Item A price: ' + outcome.priceA);
    lines.push('Item B price: ' + outcome.priceB);
    lines.push('Total before discount: ' + outcome.total);
    lines.push('Bundle discount: ' + outcome.discount + '%');
    lines.push('Saving: ' + outcome.saving);
    lines.push('Bundle price: ' + outcome.bundle);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Total before discount', num: outcome.total },
      { label: 'Bundle price', num: outcome.bundle },
      { label: 'Saving', num: outcome.saving }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBundle: calcBundle, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseDiscount: parseDiscount };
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
      row.setAttribute('class', 'bp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="product-bundle-pricing-calculator"]');
    if (!root) { return; }
    var priceAInput = root.querySelector('#bp-item-a');
    var priceBInput = root.querySelector('#bp-item-b');
    var discountInput = root.querySelector('#bp-discount');
    var result = root.querySelector('#bp-result');
    var error = root.querySelector('#bp-error');
    var status = root.querySelector('#bp-status');
    var chart = root.querySelector('#bp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBundle(priceAInput.value, priceBInput.value, discountInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Bundle price calculated.';
    }

    function clearAll() {
      priceAInput.value = '';
      priceBInput.value = '';
      discountInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      priceAInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bp-calc').addEventListener('click', calcNow);
    root.querySelector('#bp-clear').addEventListener('click', clearAll);
    root.querySelector('#bp-example').addEventListener('click', function () {
      priceAInput.value = '30';
      priceBInput.value = '20';
      discountInput.value = '10';
      calcNow();
    });
    root.querySelector('#bp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'product-bundle-pricing-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
