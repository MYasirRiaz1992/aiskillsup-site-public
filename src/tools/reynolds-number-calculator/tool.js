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

  function parseNumZero(raw, label) {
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
    if (num < 0) {
      throw new Error(label + ' must be 0 or above. Type a number 0 or above.');
    }
    return num;
  }

  function parseAnyNum(raw, label) {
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

  function parseOptional(raw, label) {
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

  function calcReynolds(densityText, velocityText, diameterText, viscosityText) {
    var density = parseNum(densityText, 'Density in kilograms per cubic metre');
    var velocity = parseNum(velocityText, 'Velocity in metres per second');
    var diameter = parseNum(diameterText, 'Pipe diameter in metres');
    var viscosity = parseNum(viscosityText, 'Viscosity in pascal seconds');
    var re = density * velocity * diameter / viscosity;
    var regime = re < 2300 ? 'Laminar flow' : (re < 4000 ? 'Transitional flow' : 'Turbulent flow');
    return { density: density, velocity: velocity, diameter: diameter, viscosity: viscosity, re: re, regime: regime };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('Reynolds number calculator results (Reynolds number equals density times velocity times diameter, divided by viscosity)');
    lines.push('Density: ' + outcome.density.toFixed(2) + ' kilograms per cubic metre');
    lines.push('Velocity: ' + outcome.velocity.toFixed(2) + ' metres per second');
    lines.push('Pipe diameter: ' + outcome.diameter.toFixed(2) + ' metres');
    lines.push('Viscosity: ' + outcome.viscosity.toFixed(4) + ' pascal seconds');
    lines.push('Reynolds number: ' + outcome.re.toFixed(0));
    lines.push('Flow type: ' + outcome.regime);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Reynolds number', num: Math.round(outcome.re * 100) / 100 },
      { label: 'Velocity in metres per second', num: Math.round(outcome.velocity * 100) / 100 },
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcReynolds: calcReynolds, resultText: resultText, chartRows: chartRows, parseNum: parseNum, parseNumZero: parseNumZero, parseAnyNum: parseAnyNum, parseOptional: parseOptional };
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
      row.setAttribute('class', 'rn-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'rn-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'rn-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="reynolds-number-calculator"]');
    if (!root) { return; }
    var densityInput = root.querySelector('#rn-density');
    var velocityInput = root.querySelector('#rn-velocity');
    var diameterInput = root.querySelector('#rn-diameter');
    var viscosityInput = root.querySelector('#rn-viscosity');
    var result = root.querySelector('#rn-result');
    var error = root.querySelector('#rn-error');
    var status = root.querySelector('#rn-status');
    var chart = root.querySelector('#rn-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcReynolds(densityInput.value, velocityInput.value, diameterInput.value, viscosityInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Reynolds number worked out.';
    }

    function clearAll() {
      densityInput.value = '';
      velocityInput.value = '';
      diameterInput.value = '';
      viscosityInput.value = '';
      densityInput.focus();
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

    root.querySelector('#rn-calc').addEventListener('click', calcNow);
    root.querySelector('#rn-clear').addEventListener('click', clearAll);
    root.querySelector('#rn-example').addEventListener('click', function () {
      densityInput.value = '1000';
      velocityInput.value = '2';
      diameterInput.value = '0.1';
      viscosityInput.value = '0.001';
      calcNow();
    });
    root.querySelector('#rn-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rn-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'reynolds-number-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
