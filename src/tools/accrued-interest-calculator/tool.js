(function () {
  'use strict';

  function money(n) {
    return '$' + Number(n).toFixed(2);
  }

  function parseNumber(text, label) {
    var raw = String(text || '').trim();
    if (raw === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(raw);
    if (isNaN(num) || num < 0) {
      throw new Error(label + ' must be a number of zero or more.');
    }
    return num;
  }

  function accruedInterest(principalText, rateText, monthsText) {
    var principal = parseNumber(principalText, 'Principal');
    var rate = parseNumber(rateText, 'Annual rate');
    var months = parseNumber(monthsText, 'Months');
    var years = months / 12;
    var interest = principal * rate / 100 * years;
    var total = principal + interest;
    return { principal: principal, rate: rate, months: months, interest: interest, total: total };
  }

  function accruedInterestText(outcome) {
    var lines = [];
    lines.push('Accrued Interest');
    lines.push('Principal: ' + money(outcome.principal));
    lines.push('Annual rate: ' + outcome.rate + '%');
    lines.push('Months: ' + outcome.months);
    lines.push('Accrued interest: ' + money(outcome.interest));
    lines.push('Total: ' + money(outcome.total));
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { accruedInterest: accruedInterest, accruedInterestText: accruedInterestText, money: money };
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
      { label: 'Principal', num: outcome.principal },
      { label: 'Accrued interest', num: outcome.interest },
      { label: 'Total', num: outcome.total }
    ];
    var maxAmount = 0;
    var i;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'aic-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'aic-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'aic-chart-bar');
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
    var root = document.querySelector('[data-tool-shell= + slug + ]');
    if (!root) { return; }
    var principal = root.querySelector('#aic-principal');
    var rate = root.querySelector('#aic-rate');
    var months = root.querySelector('#aic-months');
    var result = root.querySelector('#aic-result');
    var error = root.querySelector('#aic-error');
    var status = root.querySelector('#aic-status');
    var chart = root.querySelector('#aic-chart');
    if (!result || !error || !status || !chart || !principal || !rate || !months) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = accruedInterest(principal.value, rate.value, months.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = accruedInterestText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Accrued interest found.';
    }

    function clearAll() {
      principal.value = '';
      rate.value = '';
      months.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      principal.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#aic-calc').addEventListener('click', calcNow);
    root.querySelector('#aic-clear').addEventListener('click', clearAll);
    root.querySelector('#aic-example').addEventListener('click', function () {
      principal.value = '10000';
      rate.value = '5';
      months.value = '6';
      calcNow();
    });
    root.querySelector('#aic-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#aic-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'accrued-interest-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
