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

  function calcThreePhasePower(voltage, current, pf) {
    var voltNum = parseNum(voltage, 'Line voltage in volts');
    var currNum = parseNum(current, 'Line current in amps');
    var pfNum = parsePf(pf, 'Power factor');
    var power = Math.sqrt(3) * voltNum * currNum * pfNum;
    return { voltage: voltNum, current: currNum, pf: pfNum, power: power };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Three phase power results');
    lines.push('Line voltage: ' + outcome.voltage.toFixed(2) + ' V');
    lines.push('Line current: ' + outcome.current.toFixed(2) + ' A');
    lines.push('Power factor: ' + outcome.pf.toFixed(2));
    lines.push('Power: ' + outcome.power.toFixed(2) + ' W');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Power in watts', num: outcome.power },
      { label: 'Line voltage in volts', num: outcome.voltage }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcThreePhasePower: calcThreePhasePower, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parsePf: parsePf };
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
      row.setAttribute('class', 'tp-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tp-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tp-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="three-phase-power-calculator"]');
    if (!root) { return; }
    var voltageInput = root.querySelector('#tp-voltage');
    var currentInput = root.querySelector('#tp-current');
    var pfInput = root.querySelector('#tp-pf');
    var result = root.querySelector('#tp-result');
    var error = root.querySelector('#tp-error');
    var status = root.querySelector('#tp-status');
    var chart = root.querySelector('#tp-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcThreePhasePower(voltageInput.value, currentInput.value, pfInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Three phase power worked out.';
    }

    function clearAll() {
      voltageInput.value = '';
      currentInput.value = '';
      pfInput.value = '';
      voltageInput.focus();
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

    root.querySelector('#tp-calc').addEventListener('click', calcNow);
    root.querySelector('#tp-clear').addEventListener('click', clearAll);
    root.querySelector('#tp-example').addEventListener('click', function () {
      voltageInput.value = '400';
      currentInput.value = '10';
      pfInput.value = '0.8';
      calcNow();
    });
    root.querySelector('#tp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'three-phase-power-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
