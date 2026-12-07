(function () {
  'use strict';

  function firstThreeLetters(raw, label) {
    var text = '';
    if (raw !== undefined && raw !== null) {
      text = String(raw).trim();
    }
    if (text === '') {
      throw new Error(label + ' is empty. Type a ' + label.toLowerCase() + '.');
    }
    var letters = text.replace(/[^A-Za-z]/g, '');
    if (letters.length < 3) {
      throw new Error(label + ' needs at least 3 letters. Type a longer ' + label.toLowerCase() + '.');
    }
    return letters.slice(0, 3).toUpperCase();
  }

  function firstWordLetters(raw, label) {
    var text = '';
    if (raw !== undefined && raw !== null) {
      text = String(raw).trim();
    }
    if (text === '') {
      throw new Error(label + ' is empty. Type a ' + label.toLowerCase() + '.');
    }
    var firstWord = text.split(/\s+/)[0];
    var letters = firstWord.replace(/[^A-Za-z]/g, '');
    if (letters.length < 3) {
      throw new Error('The first word of ' + label.toLowerCase() + ' needs at least 3 letters. Type a longer product name.');
    }
    return letters.slice(0, 3).toUpperCase();
  }

  function makeSku(categoryText, productText, variantText) {
    var categoryPart = firstThreeLetters(categoryText, 'Category');
    var productPart = firstWordLetters(productText, 'Product name');
    var variantPart = firstThreeLetters(variantText, 'Variant');
    var sku = categoryPart + '-' + productPart + '-' + variantPart;
    var categoryLen = 0;
    var productLen = 0;
    var variantLen = 0;
    if (categoryText !== undefined && categoryText !== null) { categoryLen = String(categoryText).trim().length; }
    if (productText !== undefined && productText !== null) { productLen = String(productText).trim().length; }
    if (variantText !== undefined && variantText !== null) { variantLen = String(variantText).trim().length; }
    return {
      sku: sku,
      categoryPart: categoryPart,
      productPart: productPart,
      variantPart: variantPart,
      categoryLen: categoryLen,
      productLen: productLen,
      variantLen: variantLen
    };
  }

  function skuText(outcome) {
    var lines = [];
    lines.push('SKU');
    lines.push('Category part: ' + outcome.categoryPart);
    lines.push('Product part: ' + outcome.productPart);
    lines.push('Variant part: ' + outcome.variantPart);
    lines.push('SKU: ' + outcome.sku);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Category length', num: outcome.categoryLen },
      { label: 'Product name length', num: outcome.productLen },
      { label: 'Variant length', num: outcome.variantLen }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { makeSku: makeSku, skuText: skuText, chartRows: chartRows };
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
      row.setAttribute('class', 'sk-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sk-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sk-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="sku-generator"]');
    if (!root) { return; }
    var categoryInput = root.querySelector('#sk-category');
    var productInput = root.querySelector('#sk-product');
    var variantInput = root.querySelector('#sk-variant');
    var result = root.querySelector('#sk-result');
    var error = root.querySelector('#sk-error');
    var status = root.querySelector('#sk-status');
    var chart = root.querySelector('#sk-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = makeSku(categoryInput.value, productInput.value, variantInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = skuText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'SKU generated.';
    }

    function clearAll() {
      categoryInput.value = '';
      productInput.value = '';
      variantInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      categoryInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sk-calc').addEventListener('click', calcNow);
    root.querySelector('#sk-clear').addEventListener('click', clearAll);
    root.querySelector('#sk-example').addEventListener('click', function () {
      categoryInput.value = 'SHOES';
      productInput.value = 'Running Shoes';
      variantInput.value = 'Blue 42';
      calcNow();
    });
    root.querySelector('#sk-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sk-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'sku-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
