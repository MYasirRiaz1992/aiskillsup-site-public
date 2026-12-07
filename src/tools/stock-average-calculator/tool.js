(function () {
  'use strict';

function formatMoney(value) {
  var rounded = Math.round(value * 100) / 100;
  var parts = rounded.toFixed(2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

function formatPlain(value, decimals) {
  var factor = Math.pow(10, decimals);
  var rounded = Math.round(value * factor) / factor;
  var parts = rounded.toFixed(decimals).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

function checkNumber(value, message) {
  if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) { throw new Error(message); }
}

function stockAverage(shares1, price1, shares2, price2) {
  if (typeof shares1 !== 'number' || isNaN(shares1) || !isFinite(shares1) || shares1 <= 0) { throw new Error('First lot shares must be more than zero.'); }
  if (typeof price1 !== 'number' || isNaN(price1) || !isFinite(price1) || price1 < 0) { throw new Error('First lot price must be zero or more.'); }
  if (typeof shares2 !== 'number' || isNaN(shares2) || !isFinite(shares2) || shares2 <= 0) { throw new Error('Second lot shares must be more than zero.'); }
  if (typeof price2 !== 'number' || isNaN(price2) || !isFinite(price2) || price2 < 0) { throw new Error('Second lot price must be zero or more.'); }
  var totalShares = shares1 + shares2;
  var totalCost = shares1 * price1 + shares2 * price2;
  return { average: totalCost / totalShares, totalShares: totalShares, totalCost: totalCost };
}

function resultText(shares1, price1, shares2, price2) {
  var out = stockAverage(shares1, price1, shares2, price2);
  return 'Average price ' + formatMoney(out.average) + '. Total cost ' + formatMoney(out.totalCost) + ' for ' + formatPlain(out.totalShares, 0) + ' shares.';
}

function toolVisual(shares1, price1, shares2, price2) {
  var out;
  try { out = stockAverage(shares1, price1, shares2, price2); } catch (e) { return null; }
  var cost1 = shares1 * price1;
  var cost2 = shares2 * price2;
  var maxValue = Math.max(cost1, cost2);
  return { text: 'Average price ' + formatMoney(out.average) + '.', bars: [
    { label: 'First lot cost: ' + formatMoney(cost1), value: cost1, width: maxValue === 0 ? 0 : cost1 / maxValue * 100 },
    { label: 'Second lot cost: ' + formatMoney(cost2), value: cost2, width: maxValue === 0 ? 0 : cost2 / maxValue * 100 }
  ]};
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { stockAverage, resultText, toolVisual, formatMoney, formatPlain };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function parseList(text) {
    var parts = text.split(',');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var item = parts[i].trim();
      if (item === '') { continue; }
      var num = Number(item);
      if (isNaN(num) || !isFinite(num)) { throw new Error('Cash flows must be numbers separated by commas.'); }
      out.push(num);
    }
    if (out.length === 0) { throw new Error('Enter at least one cash flow.'); }
    return out;
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="stock-average-calculator"]');
    if (!root) { return; }
    var el_shares1 = root.querySelector('#sa-shares1');
    var el_price1 = root.querySelector('#sa-price1');
    var el_shares2 = root.querySelector('#sa-shares2');
    var el_price2 = root.querySelector('#sa-price2');
    var result = root.querySelector('#sa-result');
    var error = root.querySelector('#sa-error');
    var status = root.querySelector('#sa-status');
    var visualEmpty = root.querySelector('#sa-visual-empty');
    var visualContent = root.querySelector('#sa-visual-content');
    var visualText = root.querySelector('#sa-visual-text');
    var visualBars = root.querySelector('#sa-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_shares1 || !el_price1 || !el_shares2 || !el_price2) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'sa-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'sa-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var values = [];
      if (el_shares1.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_shares1.value));
      if (el_price1.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_price1.value));
      if (el_shares2.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_shares2.value));
      if (el_price2.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_price2.value));
      var text;
      var visualData;
      try {
        text = resultText.apply(null, values);
        visualData = toolVisual.apply(null, values);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(visualData);
    }

    function clearAll() {
      el_shares1.value = '';
      el_price1.value = '';
      el_shares2.value = '';
      el_price2.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_shares1.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_shares1);
    bindKeys(el_price1);
    bindKeys(el_shares2);
    bindKeys(el_price2);

    root.querySelector('#sa-calculate').addEventListener('click', calculateNow);
    root.querySelector('#sa-clear').addEventListener('click', clearAll);

    root.querySelector('#sa-example').addEventListener('click', function () {
      el_shares1.value = '100';
      el_price1.value = '50';
      el_shares2.value = '100';
      el_price2.value = '70';
      calculateNow();
    });
    root.querySelector('#sa-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sa-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'stock-average-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
