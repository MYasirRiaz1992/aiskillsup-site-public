(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function calcFluid(weightText) {
    var weight = parseNum(weightText, 'Weight in kg');
    var firstPart = 4 * Math.min(weight, 10);
    var secondPart = 2 * Math.min(Math.max(weight - 10, 0), 10);
    var thirdPart = 1 * Math.max(weight - 20, 0);
    var ratePerHour = firstPart + secondPart + thirdPart;
    var perDay = ratePerHour * 24;
    return { weight: weight, ratePerHour: ratePerHour, perDay: perDay };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Fluid maintenance (Holliday-Segar 4-2-1 rule)');
    lines.push('Weight: ' + outcome.weight + ' kg');
    lines.push('Fluid rate: ' + outcome.ratePerHour + ' mL per hour');
    lines.push('Fluid per day: ' + outcome.perDay + ' mL per day');
    lines.push('The rate uses 4 mL per kg per hour for the first 10 kg, 2 mL per kg per hour for the next 10 kg, and 1 mL per kg per hour above 20 kg.');
    lines.push('The rate must be checked by a doctor or nurse before use.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'mL per hour', num: outcome.ratePerHour },
      { label: 'mL per day', num: outcome.perDay }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcFluid: calcFluid, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'fm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'fm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'fm-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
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
    var root = document.querySelector('[data-tool-shell="fluid-maintenance-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#fm-weight');
    var result = root.querySelector('#fm-result');
    var error = root.querySelector('#fm-error');
    var status = root.querySelector('#fm-status');
    var chart = root.querySelector('#fm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcFluid(weightInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Fluid rate calculated.';
    }

    function clearAll() {
      weightInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      weightInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#fm-calc').addEventListener('click', calcNow);
    root.querySelector('#fm-clear').addEventListener('click', clearAll);
    root.querySelector('#fm-example').addEventListener('click', function () {
      weightInput.value = '20';
      calcNow();
    });
    root.querySelector('#fm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#fm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'fluid-maintenance-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
