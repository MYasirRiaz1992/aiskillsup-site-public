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

  function calcIncomeTax(income, ratePct) {
    checkNum(income, 'Income');
    checkNum(ratePct, 'Tax rate');
    var tax = round2(income * ratePct / 100);
    var takeHome = round2(income - tax);
    return { income: round2(income), ratePct: round2(ratePct), tax: tax, takeHome: takeHome };
  }

  function incomeTaxText(income, ratePct) {
    var out = calcIncomeTax(income, ratePct);
    var lines = [];
    lines.push('Income: $' + out.income.toFixed(2));
    lines.push('Tax rate: ' + out.ratePct + '%');
    lines.push('Tax to pay: $' + out.tax.toFixed(2));
    lines.push('Take home pay: $' + out.takeHome.toFixed(2));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcIncomeTax: calcIncomeTax, incomeTaxText: incomeTaxText, round2: round2 };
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
    var top = outcome.income > 0 ? outcome.income : 1;
    var rows = [
      { label: 'Income', num: outcome.income, max: top },
      { label: 'Tax to pay', num: outcome.tax, max: top },
      { label: 'Take home pay', num: outcome.takeHome, max: top }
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
      row.setAttribute('class', 'it-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': $' + rows[i].num.toFixed(2);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'it-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'it-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="income-tax-calculator"]');
    if (!root) { return; }
    var income = root.querySelector('#it-income');
    var rate = root.querySelector('#it-rate');
    var result = root.querySelector('#it-result');
    var error = root.querySelector('#it-error');
    var status = root.querySelector('#it-status');
    var chart = root.querySelector('#it-chart');
    if (!income || !rate || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var out;
      try {
        out = calcIncomeTax(parseFloat(income.value), parseFloat(rate.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = incomeTaxText(parseFloat(income.value), parseFloat(rate.value));
      renderChart(chart, out);
      status.textContent = 'Done. Your take home pay is $' + out.takeHome.toFixed(2) + '.';
    }

    function clearAll() {
      income.value = '';
      rate.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      income.focus();
    }

    income.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
    rate.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#it-calc').addEventListener('click', calcNow);
    root.querySelector('#it-clear').addEventListener('click', clearAll);
    root.querySelector('#it-example').addEventListener('click', function () {
      income.value = '50000';
      rate.value = '10';
      calcNow();
    });
    root.querySelector('#it-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#it-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'income-tax-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
