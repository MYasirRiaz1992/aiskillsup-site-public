(function () {
  'use strict';

  var SIZES = {
    amazon: {
      name: 'Amazon',
      recommendedWidth: 2000,
      recommendedHeight: 2000,
      minimumText: 'Minimum 500 pixels on the longest side',
      note: 'Zoom needs 1000 or more pixels on the longest side'
    },
    ebay: {
      name: 'eBay',
      recommendedWidth: 1600,
      recommendedHeight: 1600,
      minimumText: 'Minimum 500 pixels on the longest side',
      note: 'Recommended size is about 1600 by 1600 pixels'
    },
    etsy: {
      name: 'Etsy',
      recommendedWidth: 2000,
      recommendedHeight: 2000,
      minimumText: 'First photo minimum 635 by 635 pixels',
      note: 'Recommended size is 2000 by 2000 pixels'
    },
    shopify: {
      name: 'Shopify',
      recommendedWidth: 2048,
      recommendedHeight: 2048,
      minimumText: 'Maximum 5000 by 5000 pixels',
      note: 'Recommended size is 2048 by 2048 pixels'
    }
  };

  function getSize(marketplace) {
    if (marketplace === undefined || marketplace === null) {
      throw new Error('Marketplace is empty. Pick a marketplace.');
    }
    var key = String(marketplace).trim().toLowerCase();
    if (key === '') {
      throw new Error('Marketplace is empty. Pick a marketplace.');
    }
    var found = SIZES[key];
    if (!found) {
      throw new Error('Unknown marketplace. Pick Amazon, eBay, Etsy or Shopify.');
    }
    return found;
  }

  function sizeText(outcome) {
    var lines = [];
    lines.push('Product photo sizes for ' + outcome.name);
    lines.push('Recommended: ' + outcome.recommendedWidth + ' by ' + outcome.recommendedHeight + ' pixels');
    lines.push(outcome.minimumText);
    lines.push(outcome.note);
    lines.push('These are the published recommendations at the time of writing.');
    lines.push('One square 2000 by 2000 pixel photo covers all four recommendations.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Recommended width in pixels', num: outcome.recommendedWidth },
      { label: 'Recommended height in pixels', num: outcome.recommendedHeight }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getSize: getSize, sizeText: sizeText, chartRows: chartRows };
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
      row.setAttribute('class', 'pp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="product-photo-size-guide"]');
    if (!root) { return; }
    var marketplaceInput = root.querySelector('#pp-marketplace');
    var result = root.querySelector('#pp-result');
    var error = root.querySelector('#pp-error');
    var status = root.querySelector('#pp-status');
    var chart = root.querySelector('#pp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = getSize(marketplaceInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = sizeText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Sizes shown.';
    }

    function clearAll() {
      marketplaceInput.value = 'amazon';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      marketplaceInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pp-calc').addEventListener('click', calcNow);
    root.querySelector('#pp-clear').addEventListener('click', clearAll);
    root.querySelector('#pp-example').addEventListener('click', function () {
      marketplaceInput.value = 'amazon';
      calcNow();
    });
    root.querySelector('#pp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'product-photo-size-guide-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
