(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseAmount(raw, label) {
    if (raw === null || raw === undefined || String(raw).trim() === '') {
      throw new Error(label + ' is empty. Type a number of zero or more.');
    }
    var amount = Number(raw);
    if (isNaN(amount) || amount < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return amount;
  }

  function calcWorkingCapital(assets, liabilities) {
    var assetAmount = parseAmount(assets, 'Current assets');
    var liabilityAmount = parseAmount(liabilities, 'Current liabilities');
    var workingCapital = assetAmount - liabilityAmount;
    return { assets: assetAmount, liabilities: liabilityAmount, workingCapital: workingCapital };
  }

  function workingCapitalText(outcome) {
    var lines = [];
    lines.push('Working Capital Calculator');
    lines.push('Current assets: ' + money(outcome.assets));
    lines.push('Current liabilities: ' + money(outcome.liabilities));
    lines.push('Working capital: ' + money(outcome.workingCapital));
    if (outcome.workingCapital > 0) {
      lines.push('Working capital is positive. The business has ' + money(outcome.workingCapital) + ' left after paying its short term bills.');
    } else if (outcome.workingCapital < 0) {
      lines.push('Working capital is negative. Short term bills are more than short term assets by ' + money(Math.abs(outcome.workingCapital)) + '.');
    } else {
      lines.push('Working capital is zero. Current assets exactly cover current liabilities.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseAmount: parseAmount, calcWorkingCapital: calcWorkingCapital, workingCapitalText: workingCapitalText, money: money };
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
      { label: 'Current assets', num: outcome.assets },
      { label: 'Current liabilities', num: outcome.liabilities }
    ];
    var maxAmount = outcome.assets;
    if (outcome.liabilities > maxAmount) { maxAmount = outcome.liabilities; }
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
      row.setAttribute('class', 'wc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'wc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'wc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="working-capital-calculator"]');
    if (!root) { return; }
    var wc_assets = root.querySelector('#wc-assets');
    var wc_liabilities = root.querySelector('#wc-liabilities');
    var result = root.querySelector('#wc-result');
    var error = root.querySelector('#wc-error');
    var status = root.querySelector('#wc-status');
    var chart = root.querySelector('#wc-chart');
    if (!wc_assets || !wc_liabilities || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcWorkingCapital(wc_assets.value, wc_liabilities.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = workingCapitalText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Working capital is ' + money(outcome.workingCapital) + '.';
    }

    function clearAll() {
      wc_assets.value = '';
      wc_liabilities.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      wc_assets.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#wc-calc').addEventListener('click', calcNow);
    root.querySelector('#wc-clear').addEventListener('click', clearAll);
    root.querySelector('#wc-example').addEventListener('click', function () {
      wc_assets.value = '10000';
      wc_liabilities.value = '5000';
      calcNow();
    });
    root.querySelector('#wc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'working-capital-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
