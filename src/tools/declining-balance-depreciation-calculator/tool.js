(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function calcDepreciation(cost, rate, years) {
    var cleanCost = Number(cost);
    var cleanRate = Number(rate);
    var cleanYears = Number(years);
    if (isNaN(cleanCost) || cleanCost <= 0) {
      throw new Error('Enter an asset cost above zero.');
    }
    if (isNaN(cleanRate) || cleanRate <= 0 || cleanRate >= 100) {
      throw new Error('Enter a rate between 0 and 100 percent.');
    }
    if (isNaN(cleanYears) || cleanYears < 1 || cleanYears > 30 || Math.floor(cleanYears) !== cleanYears) {
      throw new Error('Enter a whole number of years from 1 to 30.');
    }
    var schedule = [];
    var bookAmount = cleanCost;
    var year;
    var dep;
    for (year = 1; year <= cleanYears; year++) {
      dep = bookAmount * cleanRate / 100;
      bookAmount = bookAmount - dep;
      schedule.push({ year: year, depreciation: dep, bookAmount: bookAmount });
    }
    return { cost: cleanCost, rate: cleanRate, years: cleanYears, schedule: schedule };
  }

  function depreciationText(outcome) {
    var lines = [];
    lines.push('Asset cost: ' + money(outcome.cost) + '. Rate: ' + outcome.rate + '% per year.');
    var i;
    var row;
    for (i = 0; i < outcome.schedule.length; i++) {
      row = outcome.schedule[i];
      lines.push('Year ' + row.year + ': depreciation ' + money(row.depreciation) + ', book value ' + money(row.bookAmount) + '.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcDepreciation: calcDepreciation, depreciationText: depreciationText, money: money };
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
    var maxAmount = outcome.cost;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < outcome.schedule.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'db-chart-row');
      label = document.createElement('span');
      label.textContent = 'Year ' + outcome.schedule[i].year + ' depreciation: ' + money(outcome.schedule[i].depreciation);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'db-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'db-chart-bar');
      pct = Math.round(outcome.schedule[i].depreciation / maxAmount * 100);
      if (pct < 4 && outcome.schedule[i].depreciation > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = money(outcome.schedule[i].depreciation);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="declining-balance-depreciation-calculator"]');
    if (!root) { return; }
    var cost = root.querySelector('#db-cost');
    var rate = root.querySelector('#db-rate');
    var years = root.querySelector('#db-years');
    var result = root.querySelector('#db-result');
    var error = root.querySelector('#db-error');
    var status = root.querySelector('#db-status');
    var chart = root.querySelector('#db-chart');
    if (!cost || !rate || !years || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcDepreciation(cost.value, rate.value, years.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = depreciationText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Depreciation calculated.';
    }

    function clearAll() {
      cost.value = '';
      rate.value = '';
      years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      cost.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#db-calc').addEventListener('click', calcNow);
    root.querySelector('#db-clear').addEventListener('click', clearAll);
    root.querySelector('#db-example').addEventListener('click', function () {
      cost.value = '10000';
      rate.value = '20';
      years.value = '5';
      calcNow();
    });
    root.querySelector('#db-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#db-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'declining-balance-depreciation-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
