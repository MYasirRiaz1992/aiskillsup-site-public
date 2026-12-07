(function () {
  'use strict';

  function isValidNumber(value) {
    return typeof value === 'number' && isFinite(value);
  }

  function formatAmount(value) {
    return Number(value).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  function formatPercent(value) {
    return Number(value).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 1 });
  }

  function calculateProfitMargin(revenue, cost) {
    if (!isValidNumber(revenue) || !isValidNumber(cost)) { return null; }
    if (revenue <= 0 || revenue > 1000000000000) { return null; }
    if (cost < 0 || cost > 1000000000000) { return null; }
    var profit = revenue - cost;
    var margin = (profit / revenue) * 100;
    var markup = null;
    if (cost > 0) {
      markup = (profit / cost) * 100;
    }
    return { revenue: revenue, cost: cost, profit: profit, margin: margin, markup: markup };
  }

  function profitMarginVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.margin)) { return null; }
    var barPercent = data.margin;
    if (barPercent < 0) { barPercent = 0; }
    if (barPercent > 100) { barPercent = 100; }
    return {
      marginPercent: barPercent,
      marginLabel: 'Profit margin: ' + formatPercent(data.margin) + ' percent',
      text: 'Revenue ' + formatAmount(data.revenue) + ', cost ' + formatAmount(data.cost) + ', profit ' + formatAmount(data.profit) + ', margin ' + formatPercent(data.margin) + ' percent'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateProfitMargin: calculateProfitMargin, profitMarginVisual: profitMarginVisual, formatAmount: formatAmount, formatPercent: formatPercent };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="profit-margin-calculator"]');
    if (!root) { return; }
    var revenueInput = root.querySelector('#pm-revenue');
    var costInput = root.querySelector('#pm-cost');
    var result = root.querySelector('#pm-result');
    var error = root.querySelector('#pm-error');
    var status = root.querySelector('#pm-status');
    var visualEmpty = root.querySelector('#pm-visual-empty');
    var visualContent = root.querySelector('#pm-visual-content');
    var visualText = root.querySelector('#pm-visual-text');
    var marginFill = root.querySelector('#pm-visual-margin-fill');
    var marginLabel = root.querySelector('#pm-visual-margin-label');
    if (!revenueInput || !costInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !marginFill || !marginLabel) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      marginFill.style.width = data.marginPercent + '%';
      marginLabel.textContent = data.marginLabel;
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var data = calculateProfitMargin(Number(revenueInput.value), Number(costInput.value));
      if (!data) {
        error.textContent = 'Enter a revenue above 0 and a cost of 0 or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text = 'Profit: ' + formatAmount(data.profit) + '. Margin: ' + formatPercent(data.margin) + ' percent.';
      if (data.markup === null) {
        text += ' Markup is not defined when the cost is 0.';
      } else {
        text += ' Markup: ' + formatPercent(data.markup) + ' percent.';
      }
      result.textContent = text;
      renderVisual(profitMarginVisual(data));
    }
    root.querySelector('#pm-calculate').addEventListener('click', calculate);

    function clearAll() {
      revenueInput.value = '';
      costInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      revenueInput.focus();
    }
    root.querySelector('#pm-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    revenueInput.addEventListener('keydown', onKey);
    costInput.addEventListener('keydown', onKey);

    root.querySelector('#pm-example').addEventListener('click', function () {
      revenueInput.value = '100';
      costInput.value = '60';
      calculate();
    });
    root.querySelector('#pm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#pm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'profit-margin-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
