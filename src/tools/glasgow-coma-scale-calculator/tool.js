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

  function parseScore(raw, label, top) {
    var num = parseNum(raw, label);
    if (Math.floor(num) !== num) {
      throw new Error(label + ' must be a whole number.');
    }
    if (num < 1 || num > top) {
      throw new Error(label + ' must be from 1 to ' + top + '.');
    }
    return num;
  }

  function calcGCS(eyeText, verbalText, motorText) {
    var eye = parseScore(eyeText, 'Eye response', 4);
    var verbal = parseScore(verbalText, 'Verbal response', 5);
    var motor = parseScore(motorText, 'Motor response', 6);
    var total = eye + verbal + motor;
    var level;
    if (total >= 13) { level = 'Mild'; }
    else if (total >= 9) { level = 'Moderate'; }
    else { level = 'Severe'; }
    return { eye: eye, verbal: verbal, motor: motor, total: total, level: level };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Glasgow Coma Scale');
    lines.push('Eye response: ' + outcome.eye + ' out of 4');
    lines.push('Verbal response: ' + outcome.verbal + ' out of 5');
    lines.push('Motor response: ' + outcome.motor + ' out of 6');
    lines.push('GCS score: ' + outcome.total + ' out of 15 (' + outcome.level + ')');
    lines.push('The score is a guide for trained health workers and does not make a diagnosis or treatment decision by itself. It is for general information and education only, is not medical advice, and does not replace a doctor or other health professional.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Eye response', num: outcome.eye },
      { label: 'Verbal response', num: outcome.verbal },
      { label: 'Motor response', num: outcome.motor },
      { label: 'Total GCS score', num: outcome.total }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcGCS: calcGCS, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'gc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="glasgow-coma-scale-calculator"]');
    if (!root) { return; }
    var eyeInput = root.querySelector('#gc-eye');
    var verbalInput = root.querySelector('#gc-verbal');
    var motorInput = root.querySelector('#gc-motor');
    var result = root.querySelector('#gc-result');
    var error = root.querySelector('#gc-error');
    var status = root.querySelector('#gc-status');
    var chart = root.querySelector('#gc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcGCS(eyeInput.value, verbalInput.value, motorInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'GCS score calculated.';
    }

    function clearAll() {
      eyeInput.value = '4';
      verbalInput.value = '5';
      motorInput.value = '6';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      eyeInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gc-calc').addEventListener('click', calcNow);
    root.querySelector('#gc-clear').addEventListener('click', clearAll);
    root.querySelector('#gc-example').addEventListener('click', function () {
      eyeInput.value = '4';
      verbalInput.value = '5';
      motorInput.value = '6';
      calcNow();
    });
    root.querySelector('#gc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'glasgow-coma-scale-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
