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

  function calcResonantFrequency(inductanceText, capacitanceText) {
    var inductance = parseNum(inductanceText, 'Inductance in henries');
    var capacitance = parseNum(capacitanceText, 'Capacitance in microfarads');
    var capacitanceF = capacitance * 0.000001;
    var freq = 1 / (2 * Math.PI * Math.sqrt(inductance * capacitanceF));
    return { inductance: inductance, capacitance: capacitance, freq: freq };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Resonant frequency results (f equals 1 divided by 2 times pi times the square root of L times C)');
    lines.push('Inductance: ' + outcome.inductance.toFixed(4) + ' H');
    lines.push('Capacitance: ' + outcome.capacitance.toFixed(2) + ' microfarads');
    lines.push('Resonant frequency: ' + outcome.freq.toFixed(2) + ' Hz');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Resonant frequency in hertz', num: outcome.freq },
      { label: 'Capacitance in microfarads', num: outcome.capacitance }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcResonantFrequency: calcResonantFrequency, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'rf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="resonant-frequency-calculator"]');
    if (!root) { return; }
    var indInput = root.querySelector('#rf-ind');
    var capInput = root.querySelector('#rf-cap');
    var result = root.querySelector('#rf-result');
    var error = root.querySelector('#rf-error');
    var status = root.querySelector('#rf-status');
    var chart = root.querySelector('#rf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcResonantFrequency(indInput.value, capInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Resonant frequency worked out.';
    }

    function clearAll() {
      indInput.value = '';
      capInput.value = '';
      indInput.focus();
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

    root.querySelector('#rf-calc').addEventListener('click', calcNow);
    root.querySelector('#rf-clear').addEventListener('click', clearAll);
    root.querySelector('#rf-example').addEventListener('click', function () {
      indInput.value = '0.1';
      capInput.value = '100';
      calcNow();
    });
    root.querySelector('#rf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'resonant-frequency-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
