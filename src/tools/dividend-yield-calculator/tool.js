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

function dividendYield(dividend, price, shares) {
  if (typeof dividend !== 'number' || isNaN(dividend) || !isFinite(dividend) || dividend < 0) { throw new Error('Dividend per share must be zero or more.'); }
  if (typeof price !== 'number' || isNaN(price) || !isFinite(price) || price <= 0) { throw new Error('Share price must be more than zero.'); }
  if (typeof shares !== 'number' || isNaN(shares) || !isFinite(shares) || shares <= 0) { throw new Error('Number of shares must be more than zero.'); }
  var yieldPct = dividend / price * 100;
  var annualIncome = dividend * shares;
  var investment = price * shares;
  return { yieldPct: yieldPct, annualIncome: annualIncome, investment: investment };
}

function resultText(dividend, price, shares) {
  var out = dividendYield(dividend, price, shares);
  return 'Dividend yield ' + formatPlain(out.yieldPct, 2) + ' percent. Annual income ' + formatMoney(out.annualIncome) + ' on an investment of ' + formatMoney(out.investment) + '.';
}

function toolVisual(dividend, price, shares) {
  var out;
  try { out = dividendYield(dividend, price, shares); } catch (e) { return null; }
  var maxValue = Math.max(out.annualIncome, out.investment);
  return { text: 'Dividend yield ' + formatPlain(out.yieldPct, 2) + ' percent.', bars: [
    { label: 'Annual income: ' + formatMoney(out.annualIncome), value: out.annualIncome, width: maxValue === 0 ? 0 : out.annualIncome / maxValue * 100 },
    { label: 'Investment: ' + formatMoney(out.investment), value: out.investment, width: maxValue === 0 ? 0 : out.investment / maxValue * 100 }
  ]};
}

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dividendYield, resultText, toolVisual, formatMoney, formatPlain };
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
    var root = document.querySelector('[data-tool-shell="dividend-yield-calculator"]');
    if (!root) { return; }
    var el_dividend = root.querySelector('#div-dividend');
    var el_price = root.querySelector('#div-price');
    var el_shares = root.querySelector('#div-shares');
    var result = root.querySelector('#div-result');
    var error = root.querySelector('#div-error');
    var status = root.querySelector('#div-status');
    var visualEmpty = root.querySelector('#div-visual-empty');
    var visualContent = root.querySelector('#div-visual-content');
    var visualText = root.querySelector('#div-visual-text');
    var visualBars = root.querySelector('#div-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    if (!el_dividend || !el_price || !el_shares) { return; }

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
        track.setAttribute('class', 'div-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'div-visual-fill');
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
      if (el_dividend.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_dividend.value));
      if (el_price.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_price.value));
      if (el_shares.value.trim() === '') { error.textContent = 'Fill in all the boxes first.'; result.textContent = ''; renderVisual(null); return; }
      values.push(Number(el_shares.value));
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
      el_dividend.value = '';
      el_price.value = '';
      el_shares.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
    el_dividend.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(el_dividend);
    bindKeys(el_price);
    bindKeys(el_shares);

    root.querySelector('#div-calculate').addEventListener('click', calculateNow);
    root.querySelector('#div-clear').addEventListener('click', clearAll);

    root.querySelector('#div-example').addEventListener('click', function () {
      el_dividend.value = '2';
      el_price.value = '50';
      el_shares.value = '100';
      calculateNow();
    });
    root.querySelector('#div-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#div-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'dividend-yield-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
