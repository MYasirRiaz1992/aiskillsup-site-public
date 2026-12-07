(function () {
  'use strict';

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function readNum(text, label) {
    var s = String(text || '').trim();
    if (s === '') {
      throw new Error(label + ' is missing. Type a number first.');
    }
    var n = Number(s);
    if (!isFinite(n)) {
      throw new Error(label + ' must be a number.');
    }
    return n;
  }

  function calcRental(days, dailyRate) {
    var dayCount = Number(days);
    var rate = Number(dailyRate);
    if (!isFinite(dayCount) || !isFinite(rate)) {
      throw new Error('Enter numbers for days and daily rate.');
    }
    if (dayCount < 0 || Math.floor(dayCount) !== dayCount) {
      throw new Error('Days must be a whole number of 0 or more.');
    }
    if (rate < 0) {
      throw new Error('Daily rate must be 0 or more.');
    }
    var total = round2(dayCount * rate);
    return { days: dayCount, dailyRate: round2(rate), total: total };
  }

  function calcText(days, dailyRate) {
    var outcome = calcRental(days, dailyRate);
    var lines = [];
    lines.push('Rental days: ' + outcome.days + '.');
    lines.push('Daily rate: ' + outcome.dailyRate + '.');
    lines.push('Total cost: ' + outcome.total + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcRental: calcRental, calcText: calcText };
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
      { label: 'Rental days', num: outcome.days },
      { label: 'Total cost', num: outcome.total }
    ];
    var maxNum = Math.max(rows[0].num, rows[1].num, 1);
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
      row.setAttribute('class', 'crc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'crc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'crc-chart-bar');
      pct = Math.round(rows[i].num / maxNum * 100);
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
    var root = document.querySelector('[data-tool-shell="car-rental-cost-calculator"]');
    if (!root) { return; }
    var days = root.querySelector('#crc-days');
    var dailyRate = root.querySelector('#crc-daily-rate');
    var result = root.querySelector('#crc-result');
    var error = root.querySelector('#crc-error');
    var status = root.querySelector('#crc-status');
    var chart = root.querySelector('#crc-chart');
    if (!days || !dailyRate || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        var dayCount = readNum(days.value, 'Rental days');
        var rate = readNum(dailyRate.value, 'Daily rate');
        outcome = calcRental(dayCount, rate);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = calcText(days.value, dailyRate.value);
      renderChart(chart, outcome);
      status.textContent = 'Total cost worked out.';
    }

    function clearAll() {
      days.value = '';
      dailyRate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      days.focus();
    }

    days.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#crc-calc').addEventListener('click', calcNow);
    root.querySelector('#crc-clear').addEventListener('click', clearAll);
    root.querySelector('#crc-example').addEventListener('click', function () {
      days.value = '5';
      dailyRate.value = '40';
      calcNow();
    });
    root.querySelector('#crc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#crc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'car-rental-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
