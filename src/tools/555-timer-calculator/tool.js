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

  function calc555Timer(r1Text, r2Text, cText) {
    var r1 = parseNum(r1Text, 'First resistor in ohms');
    var r2 = parseNum(r2Text, 'Second resistor in ohms');
    var cUf = parseNum(cText, 'Capacitor in microfarads');
    var cFarads = cUf / 1000000;
    var freq = 1.44 / ((r1 + 2 * r2) * cFarads);
    var duty = (r1 + r2) / (r1 + 2 * r2) * 100;
    var period = 1 / freq;
    return { r1: r1, r2: r2, cUf: cUf, cFarads: cFarads, freq: freq, duty: duty, period: period };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('555 timer results (f equals 1.44 divided by R1 plus 2 times R2 times C)');
    lines.push('First resistor: ' + outcome.r1.toFixed(2) + ' ohms');
    lines.push('Second resistor: ' + outcome.r2.toFixed(2) + ' ohms');
    lines.push('Capacitor: ' + outcome.cUf.toFixed(2) + ' microfarads');
    lines.push('Frequency: ' + outcome.freq.toFixed(2) + ' Hz');
    lines.push('Duty cycle: ' + outcome.duty.toFixed(2) + ' percent');
    lines.push('Period: ' + outcome.period.toFixed(3) + ' seconds');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Frequency in hertz', num: outcome.freq },
      { label: 'Duty cycle in percent', num: outcome.duty }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calc555Timer: calc555Timer, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'tm-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num.toFixed(2);
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tm-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tm-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="555-timer-calculator"]');
    if (!root) { return; }
    var r1Input = root.querySelector('#tm-r1');
    var r2Input = root.querySelector('#tm-r2');
    var cInput = root.querySelector('#tm-c');
    var result = root.querySelector('#tm-result');
    var error = root.querySelector('#tm-error');
    var status = root.querySelector('#tm-status');
    var chart = root.querySelector('#tm-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calc555Timer(r1Input.value, r2Input.value, cInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = '555 timer worked out.';
    }

    function clearAll() {
      r1Input.value = '';
      r2Input.value = '';
      cInput.value = '';
      r1Input.focus();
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

    root.querySelector('#tm-calc').addEventListener('click', calcNow);
    root.querySelector('#tm-clear').addEventListener('click', clearAll);
    root.querySelector('#tm-example').addEventListener('click', function () {
      r1Input.value = '1000';
      r2Input.value = '10000';
      cInput.value = '10';
      calcNow();
    });
    root.querySelector('#tm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', '555-timer-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
