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

  function calcTDEE(weightText, heightText, ageText, sexText, activityText) {
    var weight = parseNum(weightText, 'Weight in kg');
    var height = parseNum(heightText, 'Height in cm');
    var age = parseNum(ageText, 'Age in years');
    if (sexText === undefined || sexText === null || String(sexText).trim() === '') {
      throw new Error('Sex is empty. Pick male or female.');
    }
    var sex = String(sexText).trim().toLowerCase();
    if (sex !== 'male' && sex !== 'female') {
      throw new Error('Unknown sex. Pick male or female.');
    }
    var factor = parseNum(activityText, 'Activity level');
    var bmr;
    if (sex === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    var tdee = bmr * factor;
    return { weight: weight, height: height, age: age, sex: sex, activityFactor: factor, bmr: bmr, tdee: tdee };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Total daily energy expenditure (Mifflin-St Jeor BMR times activity level)');
    lines.push('Weight: ' + outcome.weight + ' kg');
    lines.push('Height: ' + outcome.height + ' cm');
    lines.push('Age: ' + outcome.age + ' years');
    lines.push('Sex: ' + outcome.sex);
    lines.push('Activity factor: ' + outcome.activityFactor);
    lines.push('BMR: ' + outcome.bmr.toFixed(2) + ' calories per day');
    lines.push('TDEE: ' + outcome.tdee.toFixed(2) + ' calories per day');
    lines.push('TDEE is about how many calories you burn in a full day, with activity included. This is an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'TDEE calories per day', num: outcome.tdee },
      { label: 'BMR calories per day', num: outcome.bmr }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcTDEE: calcTDEE, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'td-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'td-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'td-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="tdee-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#td-weight');
    var heightInput = root.querySelector('#td-height');
    var ageInput = root.querySelector('#td-age');
    var sexInput = root.querySelector('#td-sex');
    var activityInput = root.querySelector('#td-activity');
    var result = root.querySelector('#td-result');
    var error = root.querySelector('#td-error');
    var status = root.querySelector('#td-status');
    var chart = root.querySelector('#td-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcTDEE(weightInput.value, heightInput.value, ageInput.value, sexInput.value, activityInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'TDEE calculated.';
    }

    function clearAll() {
      weightInput.value = '';
      heightInput.value = '';
      ageInput.value = '';
      sexInput.value = 'male';
      activityInput.value = '1.55';
      weightInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.key === 'Enter' || (event.key === 'Enter' && event.ctrlKey)) { calcNow(); }
      if (event.ctrlKey && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#td-calc').addEventListener('click', calcNow);
    root.querySelector('#td-clear').addEventListener('click', clearAll);
    root.querySelector('#td-example').addEventListener('click', function () {
      weightInput.value = '70';
      heightInput.value = '175';
      ageInput.value = '30';
      sexInput.value = 'male';
      activityInput.value = '1.55';
      calcNow();
    });
    root.querySelector('#td-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#td-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'tdee-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
