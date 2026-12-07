(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function checkNum(num, label) {
    if (typeof num !== 'number' || isNaN(num) || !isFinite(num) || num < 0) {
      throw new Error(label + ' must be a number that is 0 or more.');
    }
  }

  function convertSalary(amount, period) {
    checkNum(amount, 'Pay amount');
    var annual;
    if (period === 'monthly') {
      annual = amount * 12;
    } else if (period === 'annual') {
      annual = amount;
    } else if (period === 'weekly') {
      annual = amount * 52;
    } else if (period === 'daily') {
      annual = amount * 260;
    } else {
      throw new Error('Pick a pay period: monthly, annual, weekly or daily.');
    }
    annual = round2(annual);
    return {
      annual: annual,
      monthly: round2(annual / 12),
      weekly: round2(annual / 52),
      daily: round2(annual / 260)
    };
  }

  function salaryText(amount, period) {
    var out = convertSalary(amount, period);
    var lines = [];
    lines.push('Annual pay: $' + out.annual.toFixed(2));
    lines.push('Monthly pay: $' + out.monthly.toFixed(2));
    lines.push('Weekly pay: $' + out.weekly.toFixed(2));
    lines.push('Daily pay: $' + out.daily.toFixed(2));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertSalary: convertSalary, salaryText: salaryText, round2: round2 };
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
    var top = outcome.annual > 0 ? outcome.annual : 1;
    var rows = [
      { label: 'Annual pay', num: outcome.annual, max: top },
      { label: 'Monthly pay', num: outcome.monthly, max: top },
      { label: 'Weekly pay', num: outcome.weekly, max: top }
    ];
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
      row.setAttribute('class', 'sc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': $' + rows[i].num.toFixed(2);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sc-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = '$' + rows[i].num.toFixed(2);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="salary-calculator"]');
    if (!root) { return; }
    var amount = root.querySelector('#sc-amount');
    var period = root.querySelector('#sc-period');
    var result = root.querySelector('#sc-result');
    var error = root.querySelector('#sc-error');
    var status = root.querySelector('#sc-status');
    var chart = root.querySelector('#sc-chart');
    if (!amount || !period || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = convertSalary(parseFloat(amount.value), period.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = salaryText(parseFloat(amount.value), period.value);
      renderChart(chart, out);
      status.textContent = 'Done. Your annual pay is $' + out.annual.toFixed(2) + '.';
    }

    function clearAll() {
      amount.value = '';
      period.value = 'monthly';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      amount.focus();
    }

    amount.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    period.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sc-calc').addEventListener('click', calcNow);
    root.querySelector('#sc-clear').addEventListener('click', clearAll);
    root.querySelector('#sc-example').addEventListener('click', function () {
      amount.value = '5000';
      period.value = 'monthly';
      calcNow();
    });
    root.querySelector('#sc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'salary-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
