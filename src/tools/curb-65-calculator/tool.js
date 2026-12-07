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

  function parseConfusion(raw) {
    if (raw === undefined || raw === null) { return false; }
    var text = String(raw).trim().toLowerCase();
    return text === 'yes' || text === 'true' || text === '1' || text === 'on';
  }

  function calcCURB65(confusionText, ureaText, rrText, sysText, diaText, ageText) {
    var confusion = parseConfusion(confusionText);
    var urea = parseNum(ureaText, 'Urea in mmol per L');
    var rr = parseNum(rrText, 'Respiratory rate per minute');
    var sys = parseNum(sysText, 'Systolic blood pressure');
    var dia = parseNum(diaText, 'Diastolic blood pressure');
    var age = parseNum(ageText, 'Age in years');
    var points = 0;
    var hits = [];
    if (confusion) { points += 1; hits.push('Confusion'); }
    if (urea > 7) { points += 1; hits.push('Urea over 7 mmol per L'); }
    if (rr >= 30) { points += 1; hits.push('Respiratory rate 30 or more per minute'); }
    if (sys < 90 || dia <= 60) { points += 1; hits.push('Blood pressure under 90 systolic or 60 diastolic'); }
    if (age >= 65) { points += 1; hits.push('Age 65 or older'); }
    var group;
    if (points <= 1) { group = 'Low risk group'; }
    else if (points === 2) { group = 'Moderate risk group'; }
    else { group = 'High risk group'; }
    return { confusion: confusion, urea: urea, rr: rr, sys: sys, dia: dia, age: age, score: points, hits: hits, group: group };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('CURB-65 score for pneumonia');
    lines.push('Confusion: ' + (outcome.confusion ? 'yes' : 'no'));
    lines.push('Urea: ' + outcome.urea + ' mmol per L');
    lines.push('Respiratory rate: ' + outcome.rr + ' per minute');
    lines.push('Blood pressure: ' + outcome.sys + ' over ' + outcome.dia + ' mmHg');
    lines.push('Age: ' + outcome.age + ' years');
    lines.push('Score: ' + outcome.score + ' out of 5');
    lines.push('Group: ' + outcome.group);
    if (outcome.hits.length > 0) {
      lines.push('Criteria that apply: ' + outcome.hits.join(', '));
    } else {
      lines.push('Criteria that apply: none');
    }
    lines.push('This score is a guide for doctors and does not make a treatment decision by itself.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'CURB-65 score', num: outcome.score },
      { label: 'Total criteria', num: 5 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCURB65: calcCURB65, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'c65-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'c65-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'c65-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="curb-65-calculator"]');
    if (!root) { return; }
    var confusionInput = root.querySelector('#c65-confusion');
    var ureaInput = root.querySelector('#c65-urea');
    var rrInput = root.querySelector('#c65-rr');
    var sysInput = root.querySelector('#c65-sys');
    var diaInput = root.querySelector('#c65-dia');
    var ageInput = root.querySelector('#c65-age');
    var result = root.querySelector('#c65-result');
    var error = root.querySelector('#c65-error');
    var status = root.querySelector('#c65-status');
    var chart = root.querySelector('#c65-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCURB65(confusionInput.checked ? 'yes' : 'no', ureaInput.value, rrInput.value, sysInput.value, diaInput.value, ageInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'CURB-65 score calculated.';
    }

    function clearAll() {
      confusionInput.checked = false;
      ureaInput.value = '';
      rrInput.value = '';
      sysInput.value = '';
      diaInput.value = '';
      ageInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      ureaInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#c65-calc').addEventListener('click', calcNow);
    root.querySelector('#c65-clear').addEventListener('click', clearAll);
    root.querySelector('#c65-example').addEventListener('click', function () {
      confusionInput.checked = true;
      ureaInput.value = '8';
      rrInput.value = '20';
      sysInput.value = '120';
      diaInput.value = '80';
      ageInput.value = '70';
      calcNow();
    });
    root.querySelector('#c65-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#c65-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'curb-65-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
