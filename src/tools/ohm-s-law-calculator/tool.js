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

  function parseKnown(raw, label) {
    if (raw === undefined || raw === null) {
      return null;
    }
    var text = String(raw).trim();
    if (text === '') {
      return null;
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

  function calcOhms(voltageText, currentText, resistanceText, powerText) {
    var voltage = parseKnown(voltageText, 'Voltage in volts');
    var current = parseKnown(currentText, 'Current in amps');
    var resistance = parseKnown(resistanceText, 'Resistance in ohms');
    var power = parseKnown(powerText, 'Power in watts');
    var known = 0;
    if (voltage !== null) { known++; }
    if (current !== null) { known++; }
    if (resistance !== null) { known++; }
    if (power !== null) { known++; }
    if (known !== 2) {
      throw new Error('Type any two values. Leave the other two empty.');
    }
    if (voltage !== null && current !== null) {
      resistance = voltage / current;
      power = voltage * current;
    } else if (voltage !== null && resistance !== null) {
      current = voltage / resistance;
      power = voltage * current;
    } else if (voltage !== null && power !== null) {
      current = power / voltage;
      resistance = voltage / current;
    } else if (current !== null && resistance !== null) {
      voltage = current * resistance;
      power = voltage * current;
    } else if (current !== null && power !== null) {
      voltage = power / current;
      resistance = voltage / current;
    } else {
      current = Math.sqrt(power / resistance);
      voltage = current * resistance;
    }
    return { voltage: voltage, current: current, resistance: resistance, power: power };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Ohms law and power results (V equals I times R, P equals V times I)');
    lines.push('Voltage: ' + outcome.voltage.toFixed(2) + ' V');
    lines.push('Current: ' + outcome.current.toFixed(2) + ' A');
    lines.push('Resistance: ' + outcome.resistance.toFixed(2) + ' ohms');
    lines.push('Power: ' + outcome.power.toFixed(2) + ' W');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Voltage in volts', num: outcome.voltage },
      { label: 'Power in watts', num: outcome.power }
    ];
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcOhms: calcOhms, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseKnown: parseKnown };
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
      row.setAttribute('class', 'oh-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'oh-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'oh-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="SLUG"]');
    if (!root) { return; }
    var voltageInput = root.querySelector('#oh-voltage');
    var currentInput = root.querySelector('#oh-current');
    var resistanceInput = root.querySelector('#oh-resistance');
    var powerInput = root.querySelector('#oh-power');
    var result = root.querySelector('#oh-result');
    var error = root.querySelector('#oh-error');
    var status = root.querySelector('#oh-status');
    var chart = root.querySelector('#oh-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcOhms(voltageInput.value, currentInput.value, resistanceInput.value, powerInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Ohms law worked out.';
    }

    function clearAll() {
      voltageInput.value = '';
      currentInput.value = '';
      resistanceInput.value = '';
      powerInput.value = '';
      currentInput.focus();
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

    root.querySelector('#oh-calc').addEventListener('click', calcNow);
    root.querySelector('#oh-clear').addEventListener('click', clearAll);
    root.querySelector('#oh-example').addEventListener('click', function () {
      voltageInput.value = '';
      currentInput.value = '2';
      resistanceInput.value = '10';
      powerInput.value = '';
      calcNow();
    });
    root.querySelector('#oh-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#oh-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ohm-s-law-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
