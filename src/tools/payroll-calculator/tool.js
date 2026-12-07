(function () {
  'use strict';

  function readNumber(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (isNaN(num) || num < 0) {
      throw new Error('Enter a valid number of 0 or more for ' + label + '.');
    }
    return num;
  }

  function calcTotalDeductions(tax, other) {
    if (tax < 0 || other < 0) {
      throw new Error('Tax and other deductions must be 0 or more.');
    }
    return tax + other;
  }

  function calcNetPay(gross, tax, other) {
    if (gross < 0 || tax < 0 || other < 0) {
      throw new Error('Gross pay, tax and other deductions must be 0 or more.');
    }
    return gross - tax - other;
  }

  function money(amount) {
    return amount.toFixed(2);
  }

  function payrollText(gross, tax, other) {
    var deductions = calcTotalDeductions(tax, other);
    var net = calcNetPay(gross, tax, other);
    var lines = [];
    lines.push('Gross pay: ' + money(gross) + '.');
    lines.push('Total deductions: ' + money(deductions) + ' (tax ' + money(tax) + ' plus other deductions ' + money(other) + ').');
    lines.push('Net pay: ' + money(net) + '.');
    if (net < 0) {
      lines.push('Your deductions are more than your gross pay, so check the numbers you entered.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { readNumber: readNumber, calcTotalDeductions: calcTotalDeductions, calcNetPay: calcNetPay, money: money, payrollText: payrollText };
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

  function renderChart(chartEl, gross, tax, other, net) {
    var top = gross > 0 ? gross : 1;
    var rows = [
      { label: 'Gross pay', num: gross, max: top },
      { label: 'Tax', num: tax, max: top },
      { label: 'Other deductions', num: other, max: top },
      { label: 'Net pay', num: net, max: top }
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
      row.setAttribute('class', 'pr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pr-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      if (pct < 0) { pct = 0; }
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
    var root = document.querySelector('[data-tool-shell="payroll-calculator"]');
    if (!root) { return; }
    var gross = root.querySelector('#pr-gross');
    var tax = root.querySelector('#pr-tax');
    var other = root.querySelector('#pr-other');
    var result = root.querySelector('#pr-result');
    var error = root.querySelector('#pr-error');
    var status = root.querySelector('#pr-status');
    var chart = root.querySelector('#pr-chart');
    if (!gross || !tax || !other || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var grossNum;
      var taxNum;
      var otherNum;
      var netAmount;
      try {
        grossNum = readNumber(gross.value, 'gross pay');
        taxNum = readNumber(tax.value, 'tax');
        otherNum = readNumber(other.value, 'other deductions');
        netAmount = calcNetPay(grossNum, taxNum, otherNum);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = payrollText(grossNum, taxNum, otherNum);
      renderChart(chart, grossNum, taxNum, otherNum, netAmount);
      status.textContent = 'Net pay worked out.';
    }

    function clearAll() {
      gross.value = '';
      tax.value = '';
      other.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      gross.focus();
    }

    gross.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pr-calculate').addEventListener('click', calcNow);
    root.querySelector('#pr-clear').addEventListener('click', clearAll);
    root.querySelector('#pr-example').addEventListener('click', function () {
      gross.value = '5000';
      tax.value = '400';
      other.value = '100';
      calcNow();
    });
    root.querySelector('#pr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'payroll-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
