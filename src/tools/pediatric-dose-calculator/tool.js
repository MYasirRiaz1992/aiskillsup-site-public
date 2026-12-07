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

  function calcDose(weightText, dosePerKgText) {
    var weight = parseNum(weightText, 'Child body weight in kg');
    var dosePerKg = parseNum(dosePerKgText, 'Dose per kg in mg');
    var dose = weight * dosePerKg;
    return { weight: weight, dosePerKg: dosePerKg, dose: dose };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Pediatric dose');
    lines.push('Child body weight: ' + outcome.weight + ' kg');
    lines.push('Dose per kg: ' + outcome.dosePerKg + ' mg per kg');
    lines.push('Dose: ' + outcome.dose.toFixed(2) + ' mg');
    lines.push('Children need extra care with doses. The dose must be checked by a doctor or pharmacist before use. This tool does not check for allergies, other medicines, or the full condition of the child.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Dose in mg', num: outcome.dose },
      { label: 'Child body weight in kg', num: outcome.weight }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcDose: calcDose, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'pd-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pd-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pd-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="pediatric-dose-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#pd-weight');
    var dosePerKgInput = root.querySelector('#pd-dose-per-kg');
    var result = root.querySelector('#pd-result');
    var error = root.querySelector('#pd-error');
    var status = root.querySelector('#pd-status');
    var chart = root.querySelector('#pd-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcDose(weightInput.value, dosePerKgInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Dose calculated.';
    }

    function clearAll() {
      weightInput.value = '';
      dosePerKgInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      weightInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pd-calc').addEventListener('click', calcNow);
    root.querySelector('#pd-clear').addEventListener('click', clearAll);
    root.querySelector('#pd-example').addEventListener('click', function () {
      weightInput.value = '20';
      dosePerKgInput.value = '10';
      calcNow();
    });
    root.querySelector('#pd-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pd-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pediatric-dose-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
