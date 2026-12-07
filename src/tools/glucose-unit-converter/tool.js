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

  function calcGlucose(amountText, directionText) {
    var amount = parseNum(amountText, 'Glucose amount');
    if (directionText === undefined || directionText === null || String(directionText).trim() === '') {
      throw new Error('Direction is empty. Pick a conversion direction.');
    }
    var direction = String(directionText).trim().toLowerCase();
    var outAmount;
    var fromUnit;
    var toUnit;
    if (direction === 'mgdl-to-mmol') {
      outAmount = amount / 18;
      fromUnit = 'mg per dL';
      toUnit = 'mmol per L';
    } else if (direction === 'mmol-to-mgdl') {
      outAmount = amount * 18;
      fromUnit = 'mmol per L';
      toUnit = 'mg per dL';
    } else {
      throw new Error('Unknown direction. Pick a conversion direction.');
    }
    return { amount: amount, direction: direction, outAmount: outAmount, fromUnit: fromUnit, toUnit: toUnit };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Glucose unit conversion');
    lines.push('Input: ' + outcome.amount + ' ' + outcome.fromUnit);
    lines.push('Result: ' + outcome.outAmount.toFixed(1) + ' ' + outcome.toUnit);
    lines.push('One mmol per L equals 18 mg per dL.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Input in ' + outcome.fromUnit, num: outcome.amount },
      { label: 'Result in ' + outcome.toUnit, num: Math.round(outcome.outAmount * 10) / 10 }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcGlucose: calcGlucose, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'gl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'gl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'gl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="glucose-unit-converter"]');
    if (!root) { return; }
    var amountInput = root.querySelector('#gl-amount');
    var directionInput = root.querySelector('#gl-direction');
    var result = root.querySelector('#gl-result');
    var error = root.querySelector('#gl-error');
    var status = root.querySelector('#gl-status');
    var chart = root.querySelector('#gl-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcGlucose(amountInput.value, directionInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Glucose converted.';
    }

    function clearAll() {
      amountInput.value = '';
      directionInput.value = 'mgdl-to-mmol';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      amountInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#gl-calc').addEventListener('click', calcNow);
    root.querySelector('#gl-clear').addEventListener('click', clearAll);
    root.querySelector('#gl-example').addEventListener('click', function () {
      amountInput.value = '180';
      directionInput.value = 'mgdl-to-mmol';
      calcNow();
    });
    root.querySelector('#gl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'glucose-unit-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
