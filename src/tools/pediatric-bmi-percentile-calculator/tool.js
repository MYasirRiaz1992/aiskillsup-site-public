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

  var TABLE = {
    male: {
      2: [14.0, 16.4, 18.0, 19.3],
      5: [13.8, 15.3, 17.0, 18.5],
      10: [14.2, 16.6, 19.4, 22.0],
      15: [16.6, 20.2, 24.0, 27.0]
    },
    female: {
      2: [13.7, 16.2, 18.0, 19.5],
      5: [13.5, 15.2, 17.0, 18.7],
      10: [14.0, 16.8, 19.6, 22.4],
      15: [16.4, 20.2, 24.2, 27.6]
    }
  };

  var AGES = [2, 5, 10, 15];

  function bandsForAge(sex, age) {
    var clamped = age;
    if (clamped < 2) { clamped = 2; }
    if (clamped > 15) { clamped = 15; }
    var lower = AGES[0];
    var upper = AGES[AGES.length - 1];
    var i;
    for (i = 0; i < AGES.length - 1; i++) {
      if (clamped >= AGES[i] && clamped <= AGES[i + 1]) {
        lower = AGES[i];
        upper = AGES[i + 1];
        break;
      }
    }
    var lowRow = TABLE[sex][lower];
    var highRow = TABLE[sex][upper];
    var span = upper - lower;
    var frac = span === 0 ? 0 : (clamped - lower) / span;
    var bands = [];
    for (i = 0; i < 4; i++) {
      bands.push(lowRow[i] + (highRow[i] - lowRow[i]) * frac);
    }
    return bands;
  }

  function percentileFromBmi(bmi, bands) {
    var p5 = bands[0];
    var p50 = bands[1];
    var p85 = bands[2];
    var p95 = bands[3];
    var pct;
    if (bmi <= p5) {
      pct = bmi / p5 * 5;
    } else if (bmi <= p50) {
      pct = 5 + (bmi - p5) / (p50 - p5) * 45;
    } else if (bmi <= p85) {
      pct = 50 + (bmi - p50) / (p85 - p50) * 35;
    } else if (bmi <= p95) {
      pct = 85 + (bmi - p85) / (p95 - p85) * 10;
    } else {
      pct = 95 + Math.min((bmi - p95) / (p95 - p85) * 5, 4);
    }
    if (pct < 1) { pct = 1; }
    if (pct > 99) { pct = 99; }
    return pct;
  }

  function calcPediatricBMI(weightText, heightText, ageText, sexText) {
    var weight = parseNum(weightText, 'Weight in kg');
    var height = parseNum(heightText, 'Height in cm');
    var age = parseNum(ageText, 'Age in years');
    if (age < 2 || age > 20) {
      throw new Error('Age in years must be between 2 and 20.');
    }
    if (sexText === undefined || sexText === null || String(sexText).trim() === '') {
      throw new Error('Sex is empty. Pick male or female.');
    }
    var sex = String(sexText).trim().toLowerCase();
    if (sex !== 'male' && sex !== 'female') {
      throw new Error('Unknown sex. Pick male or female.');
    }
    var heightM = height / 100;
    var bmi = weight / (heightM * heightM);
    var bands = bandsForAge(sex, age);
    var percentile = percentileFromBmi(bmi, bands);
    var group;
    if (percentile < 5) {
      group = 'Underweight';
    } else if (percentile < 85) {
      group = 'Healthy weight';
    } else if (percentile < 95) {
      group = 'Overweight';
    } else {
      group = 'Obesity';
    }
    return { weight: weight, height: height, age: age, sex: sex, bmi: bmi, percentile: percentile, group: group };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Pediatric BMI percentile');
    lines.push('Weight: ' + outcome.weight + ' kg');
    lines.push('Height: ' + outcome.height + ' cm');
    lines.push('Age: ' + outcome.age + ' years');
    lines.push('Sex: ' + outcome.sex);
    lines.push('BMI: ' + outcome.bmi.toFixed(2));
    lines.push('BMI percentile: about the ' + Math.round(outcome.percentile) + 'th percentile');
    lines.push('Weight group: ' + outcome.group);
    lines.push('This tool uses a simplified table, not the full CDC chart, and growth should be checked with a doctor.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'BMI', num: outcome.bmi },
      { label: 'BMI percentile', num: outcome.percentile }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcPediatricBMI: calcPediatricBMI, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'pb-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pb-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pb-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="pediatric-bmi-percentile-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#pb-weight');
    var heightInput = root.querySelector('#pb-height');
    var ageInput = root.querySelector('#pb-age');
    var sexInput = root.querySelector('#pb-sex');
    var result = root.querySelector('#pb-result');
    var error = root.querySelector('#pb-error');
    var status = root.querySelector('#pb-status');
    var chart = root.querySelector('#pb-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcPediatricBMI(weightInput.value, heightInput.value, ageInput.value, sexInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'BMI percentile calculated.';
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

    root.querySelector('#pb-calc').addEventListener('click', calcNow);
    root.querySelector('#pb-clear').addEventListener('click', clearAll);
    root.querySelector('#pb-example').addEventListener('click', function () {
      weightInput.value = '35';
      heightInput.value = '140';
      ageInput.value = '10';
      sexInput.value = 'male';
      calcNow();
    });
    root.querySelector('#pb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pediatric-bmi-percentile-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
