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

function cryptoProfit(buy, sell, amount) {
  if (typeof buy !== 'number' || isNaN(buy) || !isFinite(buy) || buy <= 0) { throw new Error('Buy price must be more than zero.'); }
  if (typeof sell !== 'number' || isNaN(sell) || !isFinite(sell) || sell < 0) { throw new Error('Sell price must be zero or more.'); }
  if (typeof amount !== 'number' || isNaN(amount) || !isFinite(amount) || amount <= 0) { throw new Error('Amount of coins must be more than zero.'); }
  var cost = buy * amount;
  var proceeds = sell * amount;
  var profit = proceeds - cost;
  return { profit: profit, returnPct: profit / cost * 100, cost: cost, proceeds: proceeds };
}

function resultText(buy, sell, amount) {
  var out = cryptoProfit(buy, sell, amount);
  var word = out.profit >= 0 ? 'Profit' : 'Loss';
  return word + ' ' + formatMoney(Math.abs(out.profit)) + ', return ' + formatPlain(out.returnPct, 2) + ' percent.';
}

function toolVisual(buy, sell, amount) {
  var out;
  try { out = cryptoProfit(buy, sell, amount); } catch (e) { return null; }
  var maxValue = Math.max(out.cost, out.proceeds);
  return { text: 'Cost ' + formatMoney(out.cost) + ', proceeds ' + formatMoney(out.proceeds) + '.', bars: [
    { label: 'Cost: ' + formatMoney(out.cost), value: out.cost, width: maxValue === 0 ? 0 : out.cost / maxValue * 100 },
    { label: 'Proceeds: ' + formatMoney(out.proceeds), value: out.proceeds, width: maxValue === 0 ? 0 : out.proceeds / maxValue * 100 }
  ]};
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { cryptoProfit, resultText, toolVisual, formatMoney, formatPlain };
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
    var root = document.querySelector('[data-tool-shell="crypto-profit-calculator"]');
    if (!root) { return; }
    var el_buy = root.querySelector('#cp-buy');
    var el_sell = root.querySelector('#cp-sell');
    var el_amount = root.querySelector('#cp-amount');
    var result = root.querySelector('#cp-result');
    var error = root.querySelector('#cp-error');
    var status = root.querySelector('#cp-status');
    var visualEmpty = root.querySelector('#cp-visual-empty');
    var visualContent = root.querySelector('#cp-visual-content');
    var visualText = root.querySelector('#cp-visual-text');
    var visualBars = root.querySelector('#cp-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_buy || !el_sell || !el_amount) { return; }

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
        track.setAttribute('class', 'cp-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'cp-visual-fill');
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
      if (el_buy.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_buy.value));
      if (el_sell.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_sell.value));
      if (el_amount.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_amount.value));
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
      el_buy.value = '';
      el_sell.value = '';
      el_amount.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_buy.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_buy);
    bindKeys(el_sell);
    bindKeys(el_amount);

    root.querySelector('#cp-calculate').addEventListener('click', calculateNow);
    root.querySelector('#cp-clear').addEventListener('click', clearAll);

    root.querySelector('#cp-example').addEventListener('click', function () {
      el_buy.value = '30000';
      el_sell.value = '45000';
      el_amount.value = '1';
      calculateNow();
    });
    root.querySelector('#cp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'crypto-profit-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
