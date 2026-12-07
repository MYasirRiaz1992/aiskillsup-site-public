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

  function flagPoints(flag) {
    return flag ? 1 : 0;
  }

  function calcCHA2DS2VASc(ageText, heartFailure, hypertension, diabetes, stroke, vascular, female) {
    var age = parseNum(ageText, 'Age in years');
    if (age > 120) {
      throw new Error('Age in years must be 120 or less.');
    }
    var agePoints = 0;
    if (age >= 75) {
      agePoints = 2;
    } else if (age >= 65) {
      agePoints = 1;
    }
    var heartPoints = flagPoints(heartFailure);
    var hypertensionPoints = flagPoints(hypertension);
    var diabetesPoints = flagPoints(diabetes);
    var strokePoints = stroke ? 2 : 0;
    var vascularPoints = flagPoints(vascular);
    var femalePoints = flagPoints(female);
    var total = agePoints + heartPoints + hypertensionPoints + diabetesPoints + strokePoints + vascularPoints + femalePoints;
    var meaning;
    if (total === 0) {
      meaning = 'A score of 0 means a low stroke risk. Talk to a doctor about what to do next.';
    } else if (total === 1) {
      meaning = 'A score of 1 means a middle stroke risk. Talk to a doctor about what to do next.';
    } else {
      meaning = 'A score of 2 or more means a higher stroke risk. Talk to a doctor about what to do next.';
    }
    return { age: age, agePoints: agePoints, heartPoints: heartPoints, hypertensionPoints: hypertensionPoints, diabetesPoints: diabetesPoints, strokePoints: strokePoints, vascularPoints: vascularPoints, femalePoints: femalePoints, total: total, meaning: meaning };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('CHA2DS2-VASc score');
    lines.push('Age: ' + outcome.age + ' years (' + outcome.agePoints + ' points)');
    lines.push('Heart failure: ' + outcome.heartPoints + ' point');
    lines.push('Hypertension: ' + outcome.hypertensionPoints + ' point');
    lines.push('Diabetes: ' + outcome.diabetesPoints + ' point');
    lines.push('Stroke or TIA: ' + outcome.strokePoints + ' points');
    lines.push('Vascular disease: ' + outcome.vascularPoints + ' point');
    lines.push('Female sex: ' + outcome.femalePoints + ' point');
    lines.push('Total CHA2DS2-VASc score: ' + outcome.total + ' out of 9');
    lines.push(outcome.meaning);
    lines.push('This score is a guide for doctors and does not make a treatment decision by itself.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Age points', num: outcome.agePoints },
      { label: 'Heart failure', num: outcome.heartPoints },
      { label: 'Hypertension', num: outcome.hypertensionPoints },
      { label: 'Diabetes', num: outcome.diabetesPoints },
      { label: 'Stroke or TIA', num: outcome.strokePoints },
      { label: 'Vascular disease', num: outcome.vascularPoints },
      { label: 'Female sex', num: outcome.femalePoints }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCHA2DS2VASc: calcCHA2DS2VASc, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'cv-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cv-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cv-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="cha2ds2-vasc-calculator"]');
    if (!root) { return; }
    var ageInput = root.querySelector('#cv-age');
    var heartInput = root.querySelector('#cv-heart');
    var hypertensionInput = root.querySelector('#cv-hypertension');
    var diabetesInput = root.querySelector('#cv-diabetes');
    var strokeInput = root.querySelector('#cv-stroke');
    var vascularInput = root.querySelector('#cv-vascular');
    var femaleInput = root.querySelector('#cv-female');
    var result = root.querySelector('#cv-result');
    var error = root.querySelector('#cv-error');
    var status = root.querySelector('#cv-status');
    var chart = root.querySelector('#cv-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCHA2DS2VASc(ageInput.value, heartInput.checked, hypertensionInput.checked, diabetesInput.checked, strokeInput.checked, vascularInput.checked, femaleInput.checked);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'CHA2DS2-VASc score calculated.';
    }

    function clearAll() {
      ageInput.value = '';
      heartInput.checked = false;
      hypertensionInput.checked = false;
      diabetesInput.checked = false;
      strokeInput.checked = false;
      vascularInput.checked = false;
      femaleInput.checked = false;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      ageInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#cv-calc').addEventListener('click', calcNow);
    root.querySelector('#cv-clear').addEventListener('click', clearAll);
    root.querySelector('#cv-example').addEventListener('click', function () {
      ageInput.value = '75';
      heartInput.checked = false;
      hypertensionInput.checked = true;
      diabetesInput.checked = true;
      strokeInput.checked = false;
      vascularInput.checked = false;
      femaleInput.checked = false;
      calcNow();
    });
    root.querySelector('#cv-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cv-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cha2ds2-vasc-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
