(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function readAmount(raw, label) {
    var text = String(raw || '').trim();
    if (text === '') {
      throw new Error('Type ' + label + '.');
    }
    var amount = Number(text);
    if (isNaN(amount)) {
      throw new Error(label + ' must be a number.');
    }
    if (amount < 0) {
      throw new Error(label + ' must be zero or more.');
    }
    return amount;
  }

  function calcCurrentRatio(assetsRaw, liabilitiesRaw) {
    var assets = readAmount(assetsRaw, 'current assets');
    var liabilities = readAmount(liabilitiesRaw, 'current liabilities');
    if (liabilities === 0) {
      throw new Error('Current liabilities must be more than zero.');
    }
    var ratio = assets / liabilities;
    return { currentAssets: assets, currentLiabilities: liabilities, ratio: ratio };
  }

  function currentRatioText(outcome) {
    var lines = [];
    lines.push('Current Ratio');
    lines.push('Current assets: ' + money(outcome.currentAssets));
    lines.push('Current liabilities: ' + money(outcome.currentLiabilities));
    lines.push('Current ratio: ' + outcome.ratio.toFixed(2));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCurrentRatio: calcCurrentRatio, currentRatioText: currentRatioText, money: money };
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
      { label: 'Current assets', num: outcome.currentAssets },
      { label: 'Current liabilities', num: outcome.currentLiabilities }
    ];
    var maxAmount = outcome.currentAssets;
    if (outcome.currentLiabilities > maxAmount) { maxAmount = outcome.currentLiabilities; }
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
      row.setAttribute('class', 'cr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="current-ratio-calculator"]');
    if (!root) { return; }
    var assetsInput = root.querySelector('#cr-assets');
    var liabilitiesInput = root.querySelector('#cr-liabilities');
    var result = root.querySelector('#cr-result');
    var error = root.querySelector('#cr-error');
    var status = root.querySelector('#cr-status');
    var chart = root.querySelector('#cr-chart');
    if (!assetsInput || !liabilitiesInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCurrentRatio(assetsInput.value, liabilitiesInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = currentRatioText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Current ratio is ' + outcome.ratio.toFixed(2) + '.';
    }

    function clearAll() {
      assetsInput.value = '';
      liabilitiesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      assetsInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cr-calc').addEventListener('click', calcNow);
    root.querySelector('#cr-clear').addEventListener('click', clearAll);
    root.querySelector('#cr-example').addEventListener('click', function () {
      assetsInput.value = '10000';
      liabilitiesInput.value = '5000';
      calcNow();
    });
    root.querySelector('#cr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'current-ratio-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
