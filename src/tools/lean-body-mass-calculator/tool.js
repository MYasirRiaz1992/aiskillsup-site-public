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

  function calcLeanBodyMass(weightText, heightText, sexText) {
    var weight = parseNum(weightText, 'Weight in kg');
    var height = parseNum(heightText, 'Height in cm');
    if (sexText === undefined || sexText === null || String(sexText).trim() === '') {
      throw new Error('Sex is empty. Pick male or female.');
    }
    var sex = String(sexText).trim().toLowerCase();
    var leanMass;
    if (sex === 'male') {
      leanMass = 0.407 * weight + 0.267 * height - 19.2;
    } else if (sex === 'female') {
      leanMass = 0.252 * weight + 0.473 * height - 48.3;
    } else {
      throw new Error('Unknown sex. Pick male or female.');
    }
    var fatMass = weight - leanMass;
    return { weight: weight, height: height, sex: sex, leanMass: leanMass, fatMass: fatMass };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Lean body mass (Boer formula)');
    lines.push('Weight: ' + outcome.weight + ' kg');
    lines.push('Height: ' + outcome.height + ' cm');
    lines.push('Sex: ' + outcome.sex);
    lines.push('Lean body mass: ' + outcome.leanMass.toFixed(2) + ' kg');
    lines.push('Estimated body fat: ' + outcome.fatMass.toFixed(2) + ' kg');
    lines.push('This is an estimate for general information only and is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Lean body mass in kg', num: outcome.leanMass },
      { label: 'Estimated body fat in kg', num: outcome.fatMass }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcLeanBodyMass: calcLeanBodyMass, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'lbm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num.toFixed(2);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'lbm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'lbm-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num.toFixed(2));
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="lean-body-mass-calculator"]');
    if (!root) { return; }
    var weightInput = root.querySelector('#lbm-weight');
    var heightInput = root.querySelector('#lbm-height');
    var sexInput = root.querySelector('#lbm-sex');
    var result = root.querySelector('#lbm-result');
    var error = root.querySelector('#lbm-error');
    var status = root.querySelector('#lbm-status');
    var chart = root.querySelector('#lbm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcLeanBodyMass(weightInput.value, heightInput.value, sexInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Lean body mass calculated.';
    }

    function clearAll() {
      weightInput.value = '';
      heightInput.value = '';
      sexInput.value = 'male';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      weightInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
      if (event.key === 'Enter' && (event.ctrlKey || event.target.tagName === 'INPUT' || event.target.tagName === 'SELECT')) { calcNow(); }
    });

    root.querySelector('#lbm-calc').addEventListener('click', calcNow);
    root.querySelector('#lbm-clear').addEventListener('click', clearAll);
    root.querySelector('#lbm-example').addEventListener('click', function () {
      weightInput.value = '70';
      heightInput.value = '175';
      sexInput.value = 'male';
      calcNow();
    });
    root.querySelector('#lbm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#lbm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'lean-body-mass-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
