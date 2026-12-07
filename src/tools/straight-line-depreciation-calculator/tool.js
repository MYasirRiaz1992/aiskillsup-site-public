(function () {
  'use strict';

  function readNumber(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (isNaN(num) || num < 0) {
      throw new Error('Enter a valid number of 0 or more for ' + label + '.');
    }
    return num;
  }

  function calcAnnualDepreciation(cost, salvage, life) {
    if (cost < 0 || salvage < 0 || life <= 0) {
      throw new Error('Cost and salvage must be 0 or more, and useful life must be more than 0.');
    }
    if (salvage > cost) {
      throw new Error('Salvage value cannot be more than the cost.');
    }
    return (cost - salvage) / life;
  }

  function calcBookAmount(cost, annual, yearsPassed) {
    if (cost < 0 || annual < 0 || yearsPassed < 0) {
      throw new Error('Cost, yearly depreciation and years passed must be 0 or more.');
    }
    return cost - annual * yearsPassed;
  }

  function money(amount) {
    return amount.toFixed(2);
  }

  function depreciationText(cost, salvage, life, yearsPassed) {
    var annual = calcAnnualDepreciation(cost, salvage, life);
    var bookAmount = calcBookAmount(cost, annual, yearsPassed);
    var lines = [];
    lines.push('Yearly depreciation: ' + money(annual) + ' (cost ' + money(cost) + ' minus salvage ' + money(salvage) + ', divided by ' + life + ' years).');
    lines.push('Total depreciation over ' + life + ' years: ' + money(annual * life) + '.');
    if (yearsPassed > 0) {
      lines.push('Book value after ' + yearsPassed + ' years: ' + money(bookAmount) + '.');
    } else {
      lines.push('Enter years passed to see the book value after that time.');
    }
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { readNumber: readNumber, calcAnnualDepreciation: calcAnnualDepreciation, calcBookAmount: calcBookAmount, money: money, depreciationText: depreciationText };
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

  function renderChart(chartEl, cost, salvage, annual, bookAmount) {
    var top = cost > 0 ? cost : 1;
    var rows = [
      { label: 'Cost', num: cost, max: top },
      { label: 'Salvage value', num: salvage, max: top },
      { label: 'Yearly depreciation', num: annual, max: top },
      { label: 'Book value', num: bookAmount, max: top }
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
      row.setAttribute('class', 'sd-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + money(rows[i].num);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'sd-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'sd-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="straight-line-depreciation-calculator"]');
    if (!root) { return; }
    var cost = root.querySelector('#sd-cost');
    var salvage = root.querySelector('#sd-salvage');
    var life = root.querySelector('#sd-life');
    var years = root.querySelector('#sd-years');
    var result = root.querySelector('#sd-result');
    var error = root.querySelector('#sd-error');
    var status = root.querySelector('#sd-status');
    var chart = root.querySelector('#sd-chart');
    if (!cost || !salvage || !life || !years || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var costNum;
      var salvageNum;
      var lifeNum;
      var yearsNum;
      var annual;
      var bookAmount;
      try {
        costNum = readNumber(cost.value, 'cost');
        salvageNum = readNumber(salvage.value, 'salvage value');
        lifeNum = readNumber(life.value, 'useful life');
        yearsNum = years.value.trim() === '' ? 0 : readNumber(years.value, 'years passed');
        annual = calcAnnualDepreciation(costNum, salvageNum, lifeNum);
        bookAmount = calcBookAmount(costNum, annual, yearsNum);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = depreciationText(costNum, salvageNum, lifeNum, yearsNum);
      renderChart(chart, costNum, salvageNum, annual, bookAmount);
      status.textContent = 'Depreciation worked out.';
    }

    function clearAll() {
      cost.value = '';
      salvage.value = '';
      life.value = '';
      years.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      cost.focus();
    }

    cost.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#sd-calculate').addEventListener('click', calcNow);
    root.querySelector('#sd-clear').addEventListener('click', clearAll);
    root.querySelector('#sd-example').addEventListener('click', function () {
      cost.value = '10000';
      salvage.value = '1000';
      life.value = '5';
      years.value = '2';
      calcNow();
    });
    root.querySelector('#sd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'straight-line-depreciation-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
