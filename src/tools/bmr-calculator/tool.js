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

  function calcBMR(weightText, heightText, ageText, sexText) {
    var weight = parseNum(weightText, 'Weight in kg');
    var height = parseNum(heightText, 'Height in cm');
    var age = parseNum(ageText, 'Age in years');
    if (sexText === undefined || sexText === null || String(sexText).trim() === '') {
      throw new Error('Sex is empty. Pick male or female.');
    }
    var sex = String(sexText).trim().toLowerCase();
    var bmr;
    if (sex === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else if (sex === 'female') {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    } else {
      throw new Error('Unknown sex. Pick male or female.');
    }
    return { weight: weight, height: height, age: age, sex: sex, bmr: bmr };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Basal metabolic rate (Mifflin-St Jeor)');
    lines.push('Weight: ' + outcome.weight + ' kg');
    lines.push('Height: ' + outcome.height + ' cm');
    lines.push('Age: ' + outcome.age + ' years');
    lines.push('Sex: ' + outcome.sex);
    lines.push('BMR: ' + outcome.bmr.toFixed(2) + ' calories per day');
    lines.push('BMR is the calories the body uses at rest. Total daily needs are higher because of activity.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'BMR calories per day', num: outcome.bmr },
      { label: 'Weight in kg', num: outcome.weight }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcBMR: calcBMR, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'bm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="bmr-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#bm-weight');
    var heightInput = root.querySelector('#bm-height');
    var ageInput = root.querySelector('#bm-age');
    var sexInput = root.querySelector('#bm-sex');
    var result = root.querySelector('#bm-result');
    var error = root.querySelector('#bm-error');
    var status = root.querySelector('#bm-status');
    var chart = root.querySelector('#bm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcBMR(weightInput.value, heightInput.value, ageInput.value, sexInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'BMR calculated.';
    }

    function clearAll() {
      weightInput.value = '';
      heightInput.value = '';
      ageInput.value = '';
      sexInput.value = 'male';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      weightInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bm-calc').addEventListener('click', calcNow);
    root.querySelector('#bm-clear').addEventListener('click', clearAll);
    root.querySelector('#bm-example').addEventListener('click', function () {
      weightInput.value = '70';
      heightInput.value = '175';
      ageInput.value = '30';
      sexInput.value = 'male';
      calcNow();
    });
    root.querySelector('#bm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bmr-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
