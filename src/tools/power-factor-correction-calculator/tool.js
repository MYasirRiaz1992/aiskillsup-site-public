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

  function parsePf(raw, label) {
    var num = parseNum(raw, label);
    if (num > 1) {
      throw new Error(label + ' must be from 0 to 1. Type a number from 0 to 1.');
    }
    return num;
  }

  function calcPfc(realPower, pfFrom, pfTo) {
    var pNum = parseNum(realPower, 'Real power in watts');
    var fromNum = parsePf(pfFrom, 'Power factor now');
    var toNum = parsePf(pfTo, 'Power factor to reach');
    if (toNum <= fromNum) {
      throw new Error('Power factor to reach must be higher than the power factor now.');
    }
    var varAmount = pNum * (Math.tan(Math.acos(fromNum)) - Math.tan(Math.acos(toNum)));
    var kvar = varAmount / 1000;
    return { realPower: pNum, pfFrom: fromNum, pfTo: toNum, varAmount: varAmount, kvar: kvar };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Power factor correction results');
    lines.push('Real power: ' + outcome.realPower.toFixed(2) + ' W');
    lines.push('Power factor now: ' + outcome.pfFrom.toFixed(2));
    lines.push('Power factor to reach: ' + outcome.pfTo.toFixed(2));
    lines.push('Reactive power to correct: ' + outcome.varAmount.toFixed(2) + ' VAR');
    lines.push('Reactive power to correct: ' + outcome.kvar.toFixed(2) + ' kVAR');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Reactive power in VAR', num: outcome.varAmount },
      { label: 'Reactive power in kVAR', num: outcome.kvar }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcPfc: calcPfc, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parsePf: parsePf };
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
      row.setAttribute('class', 'pf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="power-factor-correction-calculator"]');
    if (!root) { return; }
    var powerInput = root.querySelector('#pf-real-power');
    var fromInput = root.querySelector('#pf-from');
    var toInput = root.querySelector('#pf-to');
    var result = root.querySelector('#pf-result');
    var error = root.querySelector('#pf-error');
    var status = root.querySelector('#pf-status');
    var chart = root.querySelector('#pf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcPfc(powerInput.value, fromInput.value, toInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Power factor correction worked out.';
    }

    function clearAll() {
      powerInput.value = '';
      fromInput.value = '';
      toInput.value = '';
      powerInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { calcNow(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#pf-calc').addEventListener('click', calcNow);
    root.querySelector('#pf-clear').addEventListener('click', clearAll);
    root.querySelector('#pf-example').addEventListener('click', function () {
      powerInput.value = '5000';
      fromInput.value = '0.7';
      toInput.value = '0.95';
      calcNow();
    });
    root.querySelector('#pf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'power-factor-correction-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
