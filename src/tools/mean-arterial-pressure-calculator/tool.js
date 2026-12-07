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

  function calcMAP(systolicText, diastolicText) {
    var systolic = parseNum(systolicText, 'Systolic blood pressure in mmHg');
    var diastolic = parseNum(diastolicText, 'Diastolic blood pressure in mmHg');
    if (diastolic > systolic) {
      throw new Error('Diastolic pressure must not be above systolic pressure.');
    }
    var map = diastolic + (systolic - diastolic) / 3;
    return { systolic: systolic, diastolic: diastolic, map: map };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Mean arterial pressure');
    lines.push('Systolic: ' + outcome.systolic + ' mmHg');
    lines.push('Diastolic: ' + outcome.diastolic + ' mmHg');
    lines.push('MAP: ' + outcome.map.toFixed(2) + ' mmHg');
    lines.push('MAP is the average pressure in the arteries during one heartbeat cycle. It is for general information and education only, is not medical advice, and does not replace a doctor or other health professional.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'MAP in mmHg', num: outcome.map },
      { label: 'Systolic in mmHg', num: outcome.systolic },
      { label: 'Diastolic in mmHg', num: outcome.diastolic }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcMAP: calcMAP, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'mp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="mean-arterial-pressure-calculator"]');
    if (!root) { return; }
    var systolicInput = root.querySelector('#mp-systolic');
    var diastolicInput = root.querySelector('#mp-diastolic');
    var result = root.querySelector('#mp-result');
    var error = root.querySelector('#mp-error');
    var status = root.querySelector('#mp-status');
    var chart = root.querySelector('#mp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcMAP(systolicInput.value, diastolicInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'MAP calculated.';
    }

    function clearAll() {
      systolicInput.value = '';
      diastolicInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      systolicInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mp-calc').addEventListener('click', calcNow);
    root.querySelector('#mp-clear').addEventListener('click', clearAll);
    root.querySelector('#mp-example').addEventListener('click', function () {
      systolicInput.value = '120';
      diastolicInput.value = '80';
      calcNow();
    });
    root.querySelector('#mp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'mean-arterial-pressure-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
