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

  function calcClearance(ageText, weightText, creatinineText, sexText) {
    var age = parseNum(ageText, 'Age in years');
    var weight = parseNum(weightText, 'Weight in kg');
    var creatinine = parseNum(creatinineText, 'Serum creatinine in mg per dL');
    if (sexText === undefined || sexText === null || String(sexText).trim() === '') {
      throw new Error('Sex is empty. Pick male or female.');
    }
    var sex = String(sexText).trim().toLowerCase();
    if (age >= 140) {
      throw new Error('Age must be below 140 for this formula. Type a lower age.');
    }
    var clearance = (140 - age) * weight / (72 * creatinine);
    if (sex === 'female') {
      clearance = clearance * 0.85;
    } else if (sex !== 'male') {
      throw new Error('Unknown sex. Pick male or female.');
    }
    return { age: age, weight: weight, creatinine: creatinine, sex: sex, clearance: clearance };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Creatinine clearance (Cockcroft-Gault)');
    lines.push('Age: ' + outcome.age + ' years');
    lines.push('Weight: ' + outcome.weight + ' kg');
    lines.push('Serum creatinine: ' + outcome.creatinine + ' mg per dL');
    lines.push('Sex: ' + outcome.sex);
    lines.push('Creatinine clearance: ' + outcome.clearance.toFixed(2) + ' mL per min');
    lines.push('This result is an estimate only. Talk to a doctor or other health professional about what it means for you.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Creatinine clearance in mL per min', num: outcome.clearance },
      { label: 'Weight in kg', num: outcome.weight }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcClearance: calcClearance, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'cc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="creatinine-clearance-calculator"]');
    if (!root) { return; }
    var ageInput = root.querySelector('#cc-age');
    var weightInput = root.querySelector('#cc-weight');
    var creatinineInput = root.querySelector('#cc-creatinine');
    var sexInput = root.querySelector('#cc-sex');
    var result = root.querySelector('#cc-result');
    var error = root.querySelector('#cc-error');
    var status = root.querySelector('#cc-status');
    var chart = root.querySelector('#cc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcClearance(ageInput.value, weightInput.value, creatinineInput.value, sexInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Clearance calculated.';
    }

    function clearAll() {
      ageInput.value = '';
      weightInput.value = '';
      creatinineInput.value = '';
      sexInput.value = 'male';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      ageInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cc-calc').addEventListener('click', calcNow);
    root.querySelector('#cc-clear').addEventListener('click', clearAll);
    root.querySelector('#cc-example').addEventListener('click', function () {
      ageInput.value = '60';
      weightInput.value = '70';
      creatinineInput.value = '1.0';
      sexInput.value = 'male';
      calcNow();
    });
    root.querySelector('#cc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'creatinine-clearance-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
