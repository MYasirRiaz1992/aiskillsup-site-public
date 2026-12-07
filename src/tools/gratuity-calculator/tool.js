(function () {
  'use strict';

  function readNumber(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (isNaN(num) || num < 0) {
      throw new Error('Enter a valid number of 0 or more for ' + label + '.');
    }
    return num;
  }

  function calcGratuity(salary, years) {
    if (salary < 0 || years < 0) {
      throw new Error('Salary and years of service must be 0 or more.');
    }
    return salary * 15 / 26 * years;
  }

  function money(amount) {
    return amount.toFixed(2);
  }

  function gratuityText(salary, years) {
    var amount = calcGratuity(salary, years);
    var lines = [];
    lines.push('Gratuity amount: ' + money(amount) + ' (salary ' + money(salary) + ' x 15 / 26 x ' + years + ' years).');
    lines.push('This follows the Indian Payment of Gratuity Act formula. Other countries use different rules.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { readNumber: readNumber, calcGratuity: calcGratuity, money: money, gratuityText: gratuityText };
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

  function renderChart(chartEl, salary, years, amount) {
    var top = amount > 0 ? amount : 1;
    var rows = [
      { label: 'Monthly salary', num: salary, max: top },
      { label: 'Years of service', num: years, max: top },
      { label: 'Gratuity amount', num: amount, max: top }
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
      row.setAttribute('class', 'gr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gr-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="gratuity-calculator"]');
    if (!root) { return; }
    var salary = root.querySelector('#gr-salary');
    var years = root.querySelector('#gr-years');
    var result = root.querySelector('#gr-result');
    var error = root.querySelector('#gr-error');
    var status = root.querySelector('#gr-status');
    var chart = root.querySelector('#gr-chart');
    if (!salary || !years || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var salaryNum;
      var yearsNum;
      var amount;
      try {
        salaryNum = readNumber(salary.value, 'monthly salary');
        yearsNum = readNumber(years.value, 'years of service');
        amount = calcGratuity(salaryNum, yearsNum);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = gratuityText(salaryNum, yearsNum);
      renderChart(chart, salaryNum, yearsNum, amount);
      status.textContent = 'Gratuity worked out.';
    }

    function clearAll() {
      salary.value = '';
      years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      salary.focus();
    }

    salary.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gr-calculate').addEventListener('click', calcNow);
    root.querySelector('#gr-clear').addEventListener('click', clearAll);
    root.querySelector('#gr-example').addEventListener('click', function () {
      salary.value = '30000';
      years.value = '5';
      calcNow();
    });
    root.querySelector('#gr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'gratuity-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
