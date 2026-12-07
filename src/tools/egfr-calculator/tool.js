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

  function stageFor(egfrNum) {
    if (egfrNum >= 90) { return 'Stage 1'; }
    if (egfrNum >= 60) { return 'Stage 2'; }
    if (egfrNum >= 45) { return 'Stage 3a'; }
    if (egfrNum >= 30) { return 'Stage 3b'; }
    if (egfrNum >= 15) { return 'Stage 4'; }
    return 'Stage 5';
  }

  function calcEGFR(creatinineText, ageText, sexText) {
    var creatinine = parseNum(creatinineText, 'Serum creatinine in mg per dL');
    var age = parseNum(ageText, 'Age in years');
    if (sexText === undefined || sexText === null || String(sexText).trim() === '') {
      throw new Error('Sex is empty. Pick male or female.');
    }
    var sex = String(sexText).trim().toLowerCase();
    var kappa;
    var alpha;
    var factor = 1;
    if (sex === 'male') {
      kappa = 0.9;
      alpha = -0.302;
    } else if (sex === 'female') {
      kappa = 0.7;
      alpha = -0.241;
      factor = 1.012;
    } else {
      throw new Error('Unknown sex. Pick male or female.');
    }
    var ratio = creatinine / kappa;
    var lowPart = Math.min(ratio, 1);
    var highPart = Math.max(ratio, 1);
    var egfr = 142 * Math.pow(lowPart, alpha) * Math.pow(highPart, -1.2) * Math.pow(0.9938, age) * factor;
    return { creatinine: creatinine, age: age, sex: sex, egfr: egfr, stage: stageFor(egfr) };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('eGFR (CKD-EPI 2021)');
    lines.push('Serum creatinine: ' + outcome.creatinine + ' mg per dL');
    lines.push('Age: ' + outcome.age + ' years');
    lines.push('Sex: ' + outcome.sex);
    lines.push('eGFR: ' + outcome.egfr.toFixed(1) + ' mL per min per 1.73 square metres');
    lines.push('Kidney function stage: ' + outcome.stage);
    lines.push('This tool uses the CKD-EPI 2021 race-free equation. It is for general information and education only, is not medical advice, and does not replace a doctor or other health professional.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'eGFR mL per min per 1.73 square metres', num: outcome.egfr },
      { label: 'Serum creatinine in mg per dL', num: outcome.creatinine }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcEGFR: calcEGFR, resultText: resultText, chartRows: chartRows, parseNum: parseNum, stageFor: stageFor };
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
      row.setAttribute('class', 'eg-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'eg-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'eg-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="egfr-calculator"]');
    if (!root) { return; }
    var creatinineInput = root.querySelector('#eg-creatinine');
    var ageInput = root.querySelector('#eg-age');
    var sexInput = root.querySelector('#eg-sex');
    var result = root.querySelector('#eg-result');
    var error = root.querySelector('#eg-error');
    var status = root.querySelector('#eg-status');
    var chart = root.querySelector('#eg-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcEGFR(creatinineInput.value, ageInput.value, sexInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'eGFR calculated.';
    }

    function clearAll() {
      creatinineInput.value = '';
      ageInput.value = '';
      sexInput.value = 'male';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      creatinineInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#eg-calc').addEventListener('click', calcNow);
    root.querySelector('#eg-clear').addEventListener('click', clearAll);
    root.querySelector('#eg-example').addEventListener('click', function () {
      creatinineInput.value = '1.0';
      ageInput.value = '60';
      sexInput.value = 'male';
      calcNow();
    });
    root.querySelector('#eg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#eg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'egfr-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
