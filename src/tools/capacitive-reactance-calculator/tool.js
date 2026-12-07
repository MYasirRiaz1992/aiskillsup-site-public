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

  function calcCapacitiveReactance(freqText, capacitanceText) {
    var freq = parseNum(freqText, 'Frequency in hertz');
    var capacitance = parseNum(capacitanceText, 'Capacitance in microfarads');
    var capacitanceF = capacitance * 0.000001;
    var xc = 1 / (2 * Math.PI * freq * capacitanceF);
    return { freq: freq, capacitance: capacitance, xc: xc };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Capacitive reactance results (XC equals 1 divided by 2 times pi times frequency times capacitance)');
    lines.push('Frequency: ' + outcome.freq.toFixed(2) + ' Hz');
    lines.push('Capacitance: ' + outcome.capacitance.toFixed(2) + ' microfarads');
    lines.push('Capacitive reactance: ' + outcome.xc.toFixed(2) + ' ohms');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Capacitive reactance in ohms', num: outcome.xc },
      { label: 'Frequency in hertz', num: outcome.freq }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcCapacitiveReactance: calcCapacitiveReactance, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'cr-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'cr-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'cr-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="capacitive-reactance-calculator"]');
    if (!root) { return; }
    var freqInput = root.querySelector('#cr-freq');
    var capInput = root.querySelector('#cr-cap');
    var result = root.querySelector('#cr-result');
    var error = root.querySelector('#cr-error');
    var status = root.querySelector('#cr-status');
    var chart = root.querySelector('#cr-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcCapacitiveReactance(freqInput.value, capInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Capacitive reactance worked out.';
    }

    function clearAll() {
      freqInput.value = '';
      capInput.value = '';
      freqInput.focus();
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

    root.querySelector('#cr-calc').addEventListener('click', calcNow);
    root.querySelector('#cr-clear').addEventListener('click', clearAll);
    root.querySelector('#cr-example').addEventListener('click', function () {
      freqInput.value = '50';
      capInput.value = '100';
      calcNow();
    });
    root.querySelector('#cr-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cr-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'capacitive-reactance-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
