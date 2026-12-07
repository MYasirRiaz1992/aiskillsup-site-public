(function () {
  'use strict';

  var GAS_TO_CELSIUS = { 1: 140, 2: 150, 3: 160, 4: 180, 5: 190, 6: 200, 7: 220, 8: 230, 9: 240 };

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
    return num;
  }

  function gasMarkFor(celsius) {
    var best = 1;
    var bestDiff = 1000;
    var g;
    var diff;
    for (g = 1; g <= 9; g++) {
      diff = Math.abs(celsius - GAS_TO_CELSIUS[g]);
      if (diff < bestDiff) { bestDiff = diff; best = g; }
    }
    return best;
  }

  function calcOvenTemp(tempText, fromText) {
    if (fromText === undefined || fromText === null || String(fromText).trim() === '') {
      throw new Error('Unit is empty. Pick Celsius, Fahrenheit or gas mark.');
    }
    var fromUnit = String(fromText).trim().toLowerCase();
    if (fromUnit !== 'celsius' && fromUnit !== 'fahrenheit' && fromUnit !== 'gas') {
      throw new Error('Unknown unit. Pick Celsius, Fahrenheit or gas mark.');
    }
    var temp = parseNum(tempText, 'Temperature');
    var celsius;
    var fahrenheit;
    var gasMark;
    if (fromUnit === 'celsius') {
      celsius = temp;
      fahrenheit = temp * 9 / 5 + 32;
      gasMark = gasMarkFor(celsius);
    } else if (fromUnit === 'fahrenheit') {
      fahrenheit = temp;
      celsius = (temp - 32) * 5 / 9;
      gasMark = gasMarkFor(celsius);
    } else {
      if (temp % 1 !== 0) {
        throw new Error('Gas mark must be a whole number.');
      }
      if (temp < 1 || temp > 9) {
        throw new Error('Gas mark must be from 1 to 9.');
      }
      gasMark = temp;
      celsius = GAS_TO_CELSIUS[temp];
      fahrenheit = celsius * 9 / 5 + 32;
    }
    return { celsius: celsius, fahrenheit: fahrenheit, gasMark: gasMark, fromUnit: fromUnit, inputTemp: temp };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Oven temperature');
    lines.push('Celsius: ' + outcome.celsius.toFixed(0) + ' degrees C');
    lines.push('Fahrenheit: ' + outcome.fahrenheit.toFixed(0) + ' degrees F');
    lines.push('Gas mark: ' + outcome.gasMark);
    lines.push('Gas mark is the nearest mark for the temperature, because oven gas marks jump in steps.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Celsius', num: Math.round(outcome.celsius) },
      { label: 'Fahrenheit', num: Math.round(outcome.fahrenheit) },
      { label: 'Gas mark', num: outcome.gasMark }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcOvenTemp: calcOvenTemp, resultText: resultText, chartRows: chartRows, parseNum: parseNum, gasMarkFor: gasMarkFor };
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
      row.setAttribute('class', 'ot-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ot-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ot-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="oven-temperature-converter"]');
    if (!root) { return; }
    var tempInput = root.querySelector('#ot-temp');
    var fromInput = root.querySelector('#ot-from');
    var result = root.querySelector('#ot-result');
    var error = root.querySelector('#ot-error');
    var status = root.querySelector('#ot-status');
    var chart = root.querySelector('#ot-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcOvenTemp(tempInput.value, fromInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Temperature converted.';
    }

    function clearAll() {
      tempInput.value = '';
      fromInput.value = 'celsius';
      tempInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.ctrlKey && event.key === 'Enter') { calcNow(); }
      if (event.metaKey && event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#ot-calc').addEventListener('click', calcNow);
    root.querySelector('#ot-clear').addEventListener('click', clearAll);
    root.querySelector('#ot-example').addEventListener('click', function () {
      tempInput.value = '180';
      fromInput.value = 'celsius';
      calcNow();
    });
    root.querySelector('#ot-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ot-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'oven-temperature-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
