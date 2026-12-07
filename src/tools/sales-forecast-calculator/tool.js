(function () {
  'use strict';

  function parseNum(raw, label, allowZero) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num < 0) {
      throw new Error(label + ' cannot be negative. Type zero or more.');
    }
    if (!allowZero && num === 0) {
      throw new Error(label + ' must be more than zero.');
    }
    return num;
  }

  function parseGrowth(raw) {
    if (raw === undefined || raw === null) {
      throw new Error('Growth rate is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error('Growth rate is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error('Growth rate is not a number. Type a number.');
    }
    if (num < -100) {
      throw new Error('Growth rate cannot be below minus 100 percent.');
    }
    return num;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function calcForecast(currentRaw, growthRaw) {
    var current = parseNum(currentRaw, 'Current sales', true);
    var growth = parseGrowth(growthRaw);
    var forecast = roundTwo(current * (1 + growth / 100));
    return { current: current, growth: growth, forecast: forecast };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Sales forecast');
    lines.push('Current sales: ' + outcome.current + ' units');
    lines.push('Growth rate: ' + outcome.growth + '%');
    lines.push('Forecast sales: ' + outcome.forecast + ' units');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Current sales', num: outcome.current },
      { label: 'Forecast sales', num: outcome.forecast }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcForecast: calcForecast, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseGrowth: parseGrowth };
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
      row.setAttribute('class', 'sf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="sales-forecast-calculator"]');
    if (!root) { return; }
    var currentInput = root.querySelector('#sf-current');
    var growthInput = root.querySelector('#sf-growth');
    var result = root.querySelector('#sf-result');
    var error = root.querySelector('#sf-error');
    var status = root.querySelector('#sf-status');
    var chart = root.querySelector('#sf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcForecast(currentInput.value, growthInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Sales forecast calculated.';
    }

    function clearAll() {
      currentInput.value = '';
      growthInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      currentInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sf-calc').addEventListener('click', calcNow);
    root.querySelector('#sf-clear').addEventListener('click', clearAll);
    root.querySelector('#sf-example').addEventListener('click', function () {
      currentInput.value = '100';
      growthInput.value = '10';
      calcNow();
    });
    root.querySelector('#sf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'sales-forecast-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
