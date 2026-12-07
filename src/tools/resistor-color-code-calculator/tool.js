(function () {
  'use strict';

  var DIGITS = { black: 0, brown: 1, red: 2, orange: 3, yellow: 4, green: 5, blue: 6, violet: 7, grey: 8, white: 9 };
  var MULTIPLIERS = { black: 1, brown: 10, red: 100, orange: 1000, yellow: 10000, green: 100000, blue: 1000000, violet: 10000000, gold: 0.1, silver: 0.01 };
  var TOLERANCES = { brown: 1, red: 2, green: 0.5, blue: 0.25, violet: 0.1, grey: 0.05, gold: 5, silver: 10 };

  function cleanColour(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Pick a colour.');
    }
    var text = String(raw).trim().toLowerCase();
    if (text === '') {
      throw new Error(label + ' is empty. Pick a colour.');
    }
    return text;
  }

  function formatOhms(ohms) {
    if (ohms >= 1000000 && ohms % 1000000 === 0) {
      return (ohms / 1000000) + ' M ohm';
    }
    if (ohms >= 1000 && ohms % 1000 === 0) {
      return (ohms / 1000) + ' k ohm';
    }
    return ohms + ' ohms';
  }

  function calcResistorColorCode(band1, band2, multiplier, tolerance) {
    var first = cleanColour(band1, 'First band');
    var second = cleanColour(band2, 'Second band');
    var mult = cleanColour(multiplier, 'Multiplier band');
    var tol = cleanColour(tolerance, 'Tolerance band');
    if (DIGITS[first] === undefined) {
      throw new Error('"' + first + '" is not a digit colour. Pick a colour from black to white.');
    }
    if (DIGITS[second] === undefined) {
      throw new Error('"' + second + '" is not a digit colour. Pick a colour from black to white.');
    }
    if (MULTIPLIERS[mult] === undefined) {
      throw new Error('"' + mult + '" is not a multiplier colour. Pick a colour from black, brown, red, orange, yellow, green, blue, violet, gold or silver.');
    }
    if (TOLERANCES[tol] === undefined) {
      throw new Error('"' + tol + '" is not a tolerance colour. Pick brown, red, green, blue, violet, grey, gold or silver.');
    }
    var ohms = (DIGITS[first] * 10 + DIGITS[second]) * MULTIPLIERS[mult];
    var tolerancePct = TOLERANCES[tol];
    return {
      bands: [first, second, mult, tol],
      ohms: ohms,
      text: formatOhms(ohms) + ', tolerance ' + tolerancePct + '%',
      tolerancePct: tolerancePct
    };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Resistor colour code result');
    lines.push('Bands: ' + outcome.bands.join(', '));
    lines.push('Resistance: ' + formatOhms(outcome.ohms) + ' (' + outcome.ohms + ' ohms)');
    lines.push('Tolerance: ' + outcome.tolerancePct + '%');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Resistance in ohms', num: outcome.ohms },
      { label: 'Tolerance in percent', num: outcome.tolerancePct }
    ];
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcResistorColorCode: calcResistorColorCode, resultText: resultText, chartRows: chartRows };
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
      row.setAttribute('class', 'rc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="resistor-color-code-calculator"]');
    if (!root) { return; }
    var band1Input = root.querySelector('#rc-band1');
    var band2Input = root.querySelector('#rc-band2');
    var multInput = root.querySelector('#rc-multiplier');
    var tolInput = root.querySelector('#rc-tolerance');
    var result = root.querySelector('#rc-result');
    var error = root.querySelector('#rc-error');
    var status = root.querySelector('#rc-status');
    var chart = root.querySelector('#rc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcResistorColorCode(band1Input.value, band2Input.value, multInput.value, tolInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Resistance worked out.';
    }

    function clearAll() {
      band1Input.value = '';
      band2Input.value = '';
      multInput.value = '';
      tolInput.value = '';
      band1Input.focus();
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

    root.querySelector('#rc-calc').addEventListener('click', calcNow);
    root.querySelector('#rc-clear').addEventListener('click', clearAll);
    root.querySelector('#rc-example').addEventListener('click', function () {
      band1Input.value = 'brown';
      band2Input.value = 'black';
      multInput.value = 'red';
      tolInput.value = 'gold';
      calcNow();
    });
    root.querySelector('#rc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'resistor-color-code-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
