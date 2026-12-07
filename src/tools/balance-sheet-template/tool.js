(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function checkBalanceSheet(assets, liabilities, equity) {
    var cleanAssets = Number(assets);
    var cleanLiabilities = Number(liabilities);
    var cleanEquity = Number(equity);
    if (isNaN(cleanAssets) || cleanAssets < 0) {
      throw new Error('Enter total assets of zero or more.');
    }
    if (isNaN(cleanLiabilities) || cleanLiabilities < 0) {
      throw new Error('Enter total liabilities of zero or more.');
    }
    if (isNaN(cleanEquity) || cleanEquity < 0) {
      throw new Error('Enter total equity of zero or more.');
    }
    var otherSide = cleanLiabilities + cleanEquity;
    var difference = cleanAssets - otherSide;
    var balanced = Math.abs(difference) < 0.01;
    return { assets: cleanAssets, liabilities: cleanLiabilities, equity: cleanEquity, otherSide: otherSide, difference: difference, balanced: balanced };
  }

  function balanceSheetText(outcome) {
    var lines = [];
    lines.push('Balance Sheet');
    lines.push('Total assets: ' + money(outcome.assets));
    lines.push('Total liabilities: ' + money(outcome.liabilities));
    lines.push('Total equity: ' + money(outcome.equity));
    lines.push('Liabilities plus equity: ' + money(outcome.otherSide));
    if (outcome.balanced) {
      lines.push('The balance sheet balances. Assets equal liabilities plus equity.');
    } else {
      lines.push('The balance sheet does NOT balance. The difference is ' + money(Math.abs(outcome.difference)) + '.');
      if (outcome.difference > 0) {
        lines.push('Assets are higher than liabilities plus equity by ' + money(outcome.difference) + '. Check for a missing liability or equity entry.');
      } else {
        lines.push('Liabilities plus equity are higher than assets by ' + money(Math.abs(outcome.difference)) + '. Check for a missing asset entry.');
      }
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { checkBalanceSheet: checkBalanceSheet, balanceSheetText: balanceSheetText, money: money };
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
    var rows = [
      { label: 'Assets', num: outcome.assets },
      { label: 'Liabilities', num: outcome.liabilities },
      { label: 'Equity', num: outcome.equity },
      { label: 'Liabilities plus equity', num: outcome.otherSide }
    ];
    var maxAmount = outcome.assets;
    if (outcome.otherSide > maxAmount) { maxAmount = outcome.otherSide; }
    if (maxAmount <= 0) { maxAmount = 1; }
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
      row.setAttribute('class', 'bs-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bs-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bs-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = money(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="balance-sheet-template"]');
    if (!root) { return; }
    var assets = root.querySelector('#bs-assets');
    var liabilities = root.querySelector('#bs-liabilities');
    var equity = root.querySelector('#bs-equity');
    var result = root.querySelector('#bs-result');
    var error = root.querySelector('#bs-error');
    var status = root.querySelector('#bs-status');
    var chart = root.querySelector('#bs-chart');
    if (!assets || !liabilities || !equity || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = checkBalanceSheet(assets.value, liabilities.value, equity.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = balanceSheetText(outcome);
      renderChart(chart, outcome);
      status.textContent = outcome.balanced ? 'The balance sheet balances.' : 'The balance sheet does not balance. See the difference in the result.';
    }

    function clearAll() {
      assets.value = '';
      liabilities.value = '';
      equity.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      assets.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bs-calc').addEventListener('click', calcNow);
    root.querySelector('#bs-clear').addEventListener('click', clearAll);
    root.querySelector('#bs-example').addEventListener('click', function () {
      assets.value = '50000';
      liabilities.value = '20000';
      equity.value = '30000';
      calcNow();
    });
    root.querySelector('#bs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'balance-sheet-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
