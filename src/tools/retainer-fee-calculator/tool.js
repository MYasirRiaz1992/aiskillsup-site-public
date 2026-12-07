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

  function calcRetainer(hoursText, rateText) {
    var hoursAmount = readNumber(hoursText, 'Hours per month');
    var rateAmount = readNumber(rateText, 'Hourly rate');
    var feeAmount = hoursAmount * rateAmount;
    return { hoursAmount: hoursAmount, rateAmount: rateAmount, feeAmount: feeAmount };
  }

  function retainerText(outcome) {
    var lines = [];
    lines.push('Monthly retainer fee');
    lines.push('Hours per month: ' + String(outcome.hoursAmount));
    lines.push('Hourly rate: ' + money(outcome.rateAmount));
    lines.push('Monthly retainer fee: ' + money(outcome.feeAmount));
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Hourly rate', num: outcome.rateAmount },
      { label: 'Monthly retainer fee', num: outcome.feeAmount }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcRetainer: calcRetainer, retainerText: retainerText, chartRows: chartRows, money: money };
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
      row.setAttribute('class', 'rf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="retainer-fee-calculator"]');
    if (!root) { return; }
    var hours = root.querySelector('#rf-hours');
    var rate = root.querySelector('#rf-rate');
    var result = root.querySelector('#rf-result');
    var error = root.querySelector('#rf-error');
    var status = root.querySelector('#rf-status');
    var chart = root.querySelector('#rf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcRetainer(hours.value, rate.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = retainerText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Retainer fee calculated.';
    }

    function clearAll() {
      hours.value = '';
      rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      hours.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#rf-calc').addEventListener('click', calcNow);
    root.querySelector('#rf-clear').addEventListener('click', clearAll);
    root.querySelector('#rf-example').addEventListener('click', function () {
      hours.value = '20';
      rate.value = '50';
      calcNow();
    });
    root.querySelector('#rf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'retainer-fee-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
