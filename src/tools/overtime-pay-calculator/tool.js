(function () {
  'use strict';

  function readNumber(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (isNaN(num) || num < 0) {
      throw new Error('Enter a valid number of 0 or more for ' + label + '.');
    }
    return num;
  }

  function calcOvertimePay(rate, hours, multiplier) {
    if (rate < 0 || hours < 0 || multiplier <= 0) {
      throw new Error('Rate and hours must be 0 or more, and the multiplier must be more than 0.');
    }
    return rate * hours * multiplier;
  }

  function calcRegularPay(rate, regularHours) {
    if (rate < 0 || regularHours < 0) {
      throw new Error('Rate and regular hours must be 0 or more.');
    }
    return rate * regularHours;
  }

  function calcTotalPay(regularPay, overtimePay) {
    return regularPay + overtimePay;
  }

  function money(amount) {
    return amount.toFixed(2);
  }

  function overtimeText(rate, hours, multiplier, regularHours) {
    var overtimePay = calcOvertimePay(rate, hours, multiplier);
    var regularPay = calcRegularPay(rate, regularHours);
    var totalPay = calcTotalPay(regularPay, overtimePay);
    var lines = [];
    lines.push('Overtime pay: ' + money(overtimePay) + ' (rate ' + money(rate) + ' x ' + hours + ' hours x ' + multiplier + ' times).');
    if (regularHours > 0) {
      lines.push('Regular pay: ' + money(regularPay) + ' (rate ' + money(rate) + ' x ' + regularHours + ' hours).');
      lines.push('Total pay: ' + money(totalPay) + '.');
    } else {
      lines.push('Total pay is the same as overtime pay here, because no regular hours were entered.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { readNumber: readNumber, calcOvertimePay: calcOvertimePay, calcRegularPay: calcRegularPay, calcTotalPay: calcTotalPay, money: money, overtimeText: overtimeText };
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

  function renderChart(chartEl, regularPay, overtimePay, totalPay) {
    var rows = [
      { label: 'Regular pay', num: regularPay, max: totalPay },
      { label: 'Overtime pay', num: overtimePay, max: totalPay },
      { label: 'Total pay', num: totalPay, max: totalPay }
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
      row.setAttribute('class', 'op-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'op-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'op-chart-bar');
      pct = rows[i].max > 0 ? Math.round(rows[i].num / rows[i].max * 100) : 0;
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
    var root = document.querySelector('[data-tool-shell="overtime-pay-calculator"]');
    if (!root) { return; }
    var rate = root.querySelector('#op-rate');
    var hours = root.querySelector('#op-hours');
    var multiplier = root.querySelector('#op-multiplier');
    var regularHours = root.querySelector('#op-regular-hours');
    var result = root.querySelector('#op-result');
    var error = root.querySelector('#op-error');
    var status = root.querySelector('#op-status');
    var chart = root.querySelector('#op-chart');
    if (!rate || !hours || !multiplier || !regularHours || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var rateNum;
      var hoursNum;
      var multNum;
      var regHoursNum;
      var overtimePay;
      var regularPay;
      var totalPay;
      try {
        rateNum = readNumber(rate.value, 'hourly pay rate');
        hoursNum = readNumber(hours.value, 'overtime hours');
        multNum = parseFloat(multiplier.value);
        regHoursNum = regularHours.value.trim() === '' ? 0 : readNumber(regularHours.value, 'regular hours');
        overtimePay = calcOvertimePay(rateNum, hoursNum, multNum);
        regularPay = calcRegularPay(rateNum, regHoursNum);
        totalPay = calcTotalPay(regularPay, overtimePay);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = overtimeText(rateNum, hoursNum, multNum, regHoursNum);
      renderChart(chart, regularPay, overtimePay, totalPay);
      status.textContent = 'Overtime pay worked out.';
    }

    function clearAll() {
      rate.value = '';
      hours.value = '';
      multiplier.value = '1.5';
      regularHours.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      rate.focus();
    }

    rate.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#op-calculate').addEventListener('click', calcNow);
    root.querySelector('#op-clear').addEventListener('click', clearAll);
    root.querySelector('#op-example').addEventListener('click', function () {
      rate.value = '20';
      hours.value = '10';
      multiplier.value = '1.5';
      regularHours.value = '40';
      calcNow();
    });
    root.querySelector('#op-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#op-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'overtime-pay-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
