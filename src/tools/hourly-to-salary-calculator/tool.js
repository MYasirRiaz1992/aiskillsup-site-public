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

  function calcHourlyToSalary(hourlyRate, hoursPerWeek, weeksPerYear) {
    checkNum(hourlyRate, 'Pay per hour');
    checkNum(hoursPerWeek, 'Hours each week');
    checkNum(weeksPerYear, 'Weeks each year');
    if (weeksPerYear === 0) {
      throw new Error('Weeks each year must be more than 0.');
    }
    var weekly = round2(hourlyRate * hoursPerWeek);
    var annual = round2(hourlyRate * hoursPerWeek * weeksPerYear);
    var monthly = round2(annual / 12);
    return {
      hourlyRate: round2(hourlyRate),
      hoursPerWeek: hoursPerWeek,
      weeksPerYear: weeksPerYear,
      weekly: weekly,
      monthly: monthly,
      annual: annual
    };
  }

  function hourlyToSalaryText(hourlyRate, hoursPerWeek, weeksPerYear) {
    var out = calcHourlyToSalary(hourlyRate, hoursPerWeek, weeksPerYear);
    var lines = [];
    lines.push('Pay per hour: $' + out.hourlyRate.toFixed(2));
    lines.push('Hours each week: ' + out.hoursPerWeek);
    lines.push('Weekly pay: $' + out.weekly.toFixed(2));
    lines.push('Monthly pay: $' + out.monthly.toFixed(2));
    lines.push('Annual pay: $' + out.annual.toFixed(2));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcHourlyToSalary: calcHourlyToSalary, hourlyToSalaryText: hourlyToSalaryText, round2: round2 };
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
      { label: 'Weekly pay', num: outcome.weekly, max: top },
      { label: 'Monthly pay', num: outcome.monthly, max: top },
      { label: 'Annual pay', num: outcome.annual, max: top }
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
      row.setAttribute('class', 'hs-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': $' + rows[i].num.toFixed(2);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'hs-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'hs-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="hourly-to-salary-calculator"]');
    if (!root) { return; }
    var rate = root.querySelector('#hs-rate');
    var hours = root.querySelector('#hs-hours');
    var weeks = root.querySelector('#hs-weeks');
    var result = root.querySelector('#hs-result');
    var error = root.querySelector('#hs-error');
    var status = root.querySelector('#hs-status');
    var chart = root.querySelector('#hs-chart');
    if (!rate || !hours || !weeks || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      var weeksNum = weeks.value === '' ? 52 : parseFloat(weeks.value);
      try {
        out = calcHourlyToSalary(parseFloat(rate.value), parseFloat(hours.value), weeksNum);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = hourlyToSalaryText(parseFloat(rate.value), parseFloat(hours.value), weeksNum);
      renderChart(chart, out);
      status.textContent = 'Done. Your annual pay is $' + out.annual.toFixed(2) + '.';
    }

    function clearAll() {
      rate.value = '';
      hours.value = '';
      weeks.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      rate.focus();
    }

    rate.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    hours.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    weeks.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#hs-calc').addEventListener('click', calcNow);
    root.querySelector('#hs-clear').addEventListener('click', clearAll);
    root.querySelector('#hs-example').addEventListener('click', function () {
      rate.value = '25';
      hours.value = '40';
      weeks.value = '52';
      calcNow();
    });
    root.querySelector('#hs-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#hs-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'hourly-to-salary-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
