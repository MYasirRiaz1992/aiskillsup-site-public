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

  function calcIdealWeight(heightText, sexText) {
    var height = parseNum(heightText, 'Height in cm');
    if (sexText === undefined || sexText === null || String(sexText).trim() === '') {
      throw new Error('Sex is empty. Pick male or female.');
    }
    var sex = String(sexText).trim().toLowerCase();
    if (sex !== 'male' && sex !== 'female') {
      throw new Error('Unknown sex. Pick male or female.');
    }
    var inches = Math.round(height / 2.54);
    var idealKg;
    if (sex === 'male') {
      idealKg = 50 + 2.3 * (inches - 60);
    } else {
      idealKg = 45.5 + 2.3 * (inches - 60);
    }
    if (idealKg <= 0) {
      throw new Error('Height is too low for this formula. Type a taller height.');
    }
    return { height: height, sex: sex, inches: inches, idealKg: idealKg };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Ideal body weight (Devine formula)');
    lines.push('Height: ' + outcome.height + ' cm, which is ' + outcome.inches + ' inches');
    lines.push('Sex: ' + outcome.sex);
    lines.push('Ideal weight: ' + outcome.idealKg.toFixed(1) + ' kg');
    lines.push('Ideal weight is a rough guide, not a target everyone must reach. This tool gives an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Ideal weight in kg', num: outcome.idealKg },
      { label: 'Height in inches', num: outcome.inches }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcIdealWeight: calcIdealWeight, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'iw-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'iw-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'iw-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="ideal-weight-calculator"]');
    if (!root) { return; }
    var heightInput = root.querySelector('#iw-height');
    var sexInput = root.querySelector('#iw-sex');
    var result = root.querySelector('#iw-result');
    var error = root.querySelector('#iw-error');
    var status = root.querySelector('#iw-status');
    var chart = root.querySelector('#iw-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcIdealWeight(heightInput.value, sexInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Ideal weight calculated.';
    }

    function clearAll() {
      heightInput.value = '';
      sexInput.value = 'male';
      heightInput.focus();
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

    root.querySelector('#iw-calc').addEventListener('click', calcNow);
    root.querySelector('#iw-clear').addEventListener('click', clearAll);
    root.querySelector('#iw-example').addEventListener('click', function () {
      heightInput.value = '175';
      sexInput.value = 'male';
      calcNow();
    });
    root.querySelector('#iw-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#iw-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ideal-weight-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
