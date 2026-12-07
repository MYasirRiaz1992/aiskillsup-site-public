(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function readNumber(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type a number of zero or more.');
    }
    var num = Number(raw);
    if (isNaN(num) || num < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return num;
  }

  function calcHourlyRate(incomeText, hoursText) {
    var incomeAmount = readNumber(incomeText, 'Annual income');
    var hoursAmount = readNumber(hoursText, 'Billable hours');
    if (hoursAmount <= 0) {
      throw new Error('Billable hours must be more than zero.');
    }
    var hourlyRate = incomeAmount / hoursAmount;
    return { incomeAmount: incomeAmount, hoursAmount: hoursAmount, hourlyRate: hourlyRate };
  }

  function hourlyRateText(outcome) {
    var lines = [];
    lines.push('Freelance hourly rate');
    lines.push('Annual income: ' + money(outcome.incomeAmount));
    lines.push('Billable hours: ' + String(outcome.hoursAmount));
    lines.push('Hourly rate: ' + money(outcome.hourlyRate) + ' per hour');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Annual income', num: outcome.incomeAmount },
      { label: 'Hourly rate', num: outcome.hourlyRate }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcHourlyRate: calcHourlyRate, hourlyRateText: hourlyRateText, chartRows: chartRows, money: money };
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
      row.setAttribute('class', 'fh-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fh-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fh-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="freelance-hourly-rate-calculator"]');
    if (!root) { return; }
    var income = root.querySelector('#fh-income');
    var hours = root.querySelector('#fh-hours');
    var result = root.querySelector('#fh-result');
    var error = root.querySelector('#fh-error');
    var status = root.querySelector('#fh-status');
    var chart = root.querySelector('#fh-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcHourlyRate(income.value, hours.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = hourlyRateText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Hourly rate calculated.';
    }

    function clearAll() {
      income.value = '';
      hours.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      income.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fh-calc').addEventListener('click', calcNow);
    root.querySelector('#fh-clear').addEventListener('click', clearAll);
    root.querySelector('#fh-example').addEventListener('click', function () {
      income.value = '60000';
      hours.value = '1000';
      calcNow();
    });
    root.querySelector('#fh-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fh-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'freelance-hourly-rate-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
