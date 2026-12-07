(function () {
  'use strict';

  function parseNonNegative(raw, label) {
    var text = raw === undefined || raw === null ? '' : String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' must not be negative. Type 0 or more.');
    }
    return num;
  }

  function parseText(raw, label) {
    var text = raw === undefined || raw === null ? '' : String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type some text.');
    }
    return text;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function buildPriceTag(nameText, priceText, oldText) {
    var name = parseText(nameText, 'Product name');
    var price = parseNonNegative(priceText, 'Price');
    var oldPrice = parseNonNegative(oldText, 'Old price');
    var saving = roundTwo(oldPrice - price);
    var percent = 0;
    if (oldPrice > 0) {
      percent = roundTwo(saving / oldPrice * 100);
    }
    return { name: name, price: price, oldPrice: oldPrice, saving: saving, percent: percent };
  }

  function tagText(outcome) {
    var lines = [];
    lines.push('Price tag');
    lines.push('Product: ' + outcome.name);
    lines.push('Price: ' + outcome.price);
    lines.push('Old price: ' + outcome.oldPrice);
    lines.push('You save: ' + outcome.saving + ' (' + outcome.percent + '% off)');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Price', num: outcome.price },
      { label: 'Old price', num: outcome.oldPrice },
      { label: 'Saving', num: outcome.saving }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildPriceTag: buildPriceTag, tagText: tagText, chartRows: chartRows };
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
      row.setAttribute('class', 'pt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="price-tag-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#pt-name');
    var priceInput = root.querySelector('#pt-price');
    var oldInput = root.querySelector('#pt-old');
    var result = root.querySelector('#pt-result');
    var error = root.querySelector('#pt-error');
    var status = root.querySelector('#pt-status');
    var chart = root.querySelector('#pt-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildPriceTag(nameInput.value, priceInput.value, oldInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = tagText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Price tag made.';
    }

    function clearAll() {
      nameInput.value = '';
      priceInput.value = '';
      oldInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      nameInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pt-calc').addEventListener('click', calcNow);
    root.querySelector('#pt-clear').addEventListener('click', clearAll);
    root.querySelector('#pt-example').addEventListener('click', function () {
      nameInput.value = 'Notebook';
      priceInput.value = '8';
      oldInput.value = '10';
      calcNow();
    });
    root.querySelector('#pt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'price-tag-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
